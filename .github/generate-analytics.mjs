import { mkdirSync, writeFileSync } from 'node:fs';

const USERNAME = 'AshishBytes';
const token = process.env.GITHUB_TOKEN;
if (!token) {
  throw new Error('GITHUB_TOKEN environment variable is required');
}

const query = `
query($login: String!) {
  user(login: $login) {
    repositories(first: 100, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
      totalCount
      nodes {
        stargazerCount
        languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node {
              name
              color
            }
          }
        }
      }
    }
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
}`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    'User-Agent': 'AshishBytes-Analytics-Generator',
  },
  body: JSON.stringify({ query, variables: { login: USERNAME } }),
  signal: AbortSignal.timeout(15000),
});

if (!res.ok) {
  throw new Error(`GitHub GraphQL error: ${res.status} ${res.statusText}`);
}

const json = await res.json();
if (json.errors?.length) {
  throw new Error(`GitHub GraphQL errors: ${JSON.stringify(json.errors)}`);
}

const user = json.data?.user;
const calendar = user?.contributionsCollection?.contributionCalendar;
if (!user || !calendar) {
  throw new Error('Missing user or contributionCalendar in response');
}

const allDays = calendar.weeks.flatMap((w) => w.contributionDays);
const recent = allDays.slice(-31);
const total31 = recent.reduce((acc, d) => acc + d.contributionCount, 0);
const maxCount = Math.max(1, ...recent.map((d) => d.contributionCount));

// Compute current and longest streaks from the 1-year calendar
let longestStreak = 0;
let running = 0;
for (const d of allDays) {
  if (d.contributionCount > 0) {
    running += 1;
    if (running > longestStreak) longestStreak = running;
  } else {
    running = 0;
  }
}
let currentStreak = 0;
for (let i = allDays.length - 1; i >= 0; i -= 1) {
  if (allDays[i].contributionCount > 0) {
    currentStreak += 1;
  } else if (i === allDays.length - 1) {
    // Allow today to still have 0 contributions without breaking yesterday's streak
    continue;
  } else {
    break;
  }
}

// Aggregate public repo stats & languages
const publicRepos = user.repositories.totalCount;
const totalStars = user.repositories.nodes.reduce((sum, r) => sum + r.stargazerCount, 0);
const langMap = new Map();
for (const repo of user.repositories.nodes) {
  for (const edge of repo.languages.edges) {
    const prev = langMap.get(edge.node.name) || { size: 0, color: edge.node.color || '#3B82F6' };
    prev.size += edge.size;
    langMap.set(edge.node.name, prev);
  }
}
const totalLangSize = Array.from(langMap.values()).reduce((s, v) => s + v.size, 0) || 1;
const topLangs = Array.from(langMap.entries())
  .sort((a, b) => b[1].size - a[1].size)
  .slice(0, 6)
  .map(([name, info]) => ({
    name,
    color: info.color,
    pct: ((info.size / totalLangSize) * 100).toFixed(1),
    ratio: info.size / totalLangSize,
  }));

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStatsSvg(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#0B1120' : '#FFFFFF';
  const cardBg = isDark ? '#111827' : '#F8FAFC';
  const border = isDark ? '#1E293B' : '#E2E8F0';
  const titleColor = isDark ? '#F8FAFC' : '#0F172A';
  const muted = isDark ? '#94A3B8' : '#64748B';
  const accent = isDark ? '#38BDF8' : '#204ED6';
  const accent2 = isDark ? '#F97316' : '#EA580C';

  const W = 840;
  const H = 220;

  const cards = [
    { label: 'YEAR CONTRIBUTIONS', value: String(calendar.totalContributions), sub: `${total31} in last 31d` },
    { label: 'CURRENT STREAK', value: `${currentStreak}d`, sub: `Longest: ${longestStreak}d` },
    { label: 'PUBLIC REPOS', value: String(publicRepos), sub: `${totalStars} stars earned` },
    { label: 'COMMITS / PRS', value: `${user.contributionsCollection.totalCommitContributions}`, sub: `${user.contributionsCollection.totalPullRequestContributions} PRs this yr` },
  ];

  const cardW = 186;
  const gap = 16;
  const startX = 24;

  // Stacked language bar
  const barW = W - 48;
  let barCursor = 24;
  const barSegments = topLangs.map((l) => {
    const w = Math.max(4, l.ratio * barW);
    const seg = `<rect x="${barCursor.toFixed(1)}" y="158" width="${w.toFixed(1)}" height="8" fill="${escapeXml(l.color)}"/>`;
    barCursor += w;
    return seg;
  });

  const legendItems = topLangs.map((l, idx) => {
    const x = 24 + idx * 132;
    return `<circle cx="${x + 5}" cy="188" r="4.5" fill="${escapeXml(l.color)}"/>
    <text x="${x + 14}" y="192" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="11.5" fill="${titleColor}">${escapeXml(l.name)} <tspan fill="${muted}">${l.pct}%</tspan></text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="AshishBytes GitHub Overview and Top Languages">
  <defs>
    <clipPath id="bar-clip-${mode}">
      <rect x="24" y="158" width="${barW}" height="8" rx="4"/>
    </clipPath>
    <linearGradient id="top-bar-${mode}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${accent}"/>
      <stop offset="100%" stop-color="${accent2}"/>
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="12" fill="${bg}" stroke="${border}"/>
  <rect x="0" y="0" width="${W}" height="3" rx="1.5" fill="url(#top-bar-${mode})"/>
  <text x="24" y="30" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="15" font-weight="700" fill="${titleColor}">GitHub Overview &amp; Top Languages</text>
  <text x="${W - 24}" y="30" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" fill="${muted}">@${USERNAME} · public repositories</text>

  ${cards
    .map((c, i) => {
      const x = startX + i * (cardW + gap);
      return `<rect x="${x}" y="46" width="${cardW}" height="78" rx="8" fill="${cardBg}" stroke="${border}"/>
  <text x="${x + 14}" y="66" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" font-weight="600" fill="${muted}">${escapeXml(c.label)}</text>
  <text x="${x + 14}" y="94" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="22" font-weight="800" fill="${accent}">${escapeXml(c.value)}</text>
  <text x="${x + 14}" y="112" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="11" fill="${muted}">${escapeXml(c.sub)}</text>`;
    })
    .join('\n  ')}

  <text x="24" y="148" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="600" fill="${muted}">TOP LANGUAGES (PUBLIC REPOS)</text>
  <g clip-path="url(#bar-clip-${mode})">
    ${barSegments.join('\n    ')}
  </g>
  ${legendItems.join('\n  ')}
</svg>
`;
}

function buildActivitySvg(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#0B1120' : '#FFFFFF';
  const border = isDark ? '#1E293B' : '#E2E8F0';
  const titleColor = isDark ? '#F8FAFC' : '#0F172A';
  const muted = isDark ? '#94A3B8' : '#64748B';
  const grid = isDark ? '#1E293B' : '#F1F5F9';
  const line = isDark ? '#22D3EE' : '#204ED6';
  const pointFill = isDark ? '#38BDF8' : '#204ED6';
  const areaTop = isDark ? '#06B6D4' : '#3B82F6';

  const W = 840;
  const H = 240;
  const padL = 52;
  const padR = 28;
  const padT = 56;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yMax = Math.max(4, Math.ceil(maxCount / 4) * 4);
  const pts = recent.map((d, i) => {
    const x = padL + (i / Math.max(1, recent.length - 1)) * plotW;
    const y = padT + plotH - (d.contributionCount / yMax) * plotH;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), date: d.date, count: d.contributionCount };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1].x},${padT + plotH} L${pts[0].x},${padT + plotH} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const val = Math.round(yMax * t);
    const y = (padT + plotH - t * plotH).toFixed(1);
    return { val, y };
  });

  const xLabelIndices = [0, 7, 15, 23, recent.length - 1].filter((i) => i >= 0 && i < recent.length);
  const dots = pts
    .filter((p) => p.count > 0)
    .map(
      (p) =>
        `<circle cx="${p.x}" cy="${p.y}" r="3" fill="${pointFill}" stroke="${bg}" stroke-width="1.5"><title>${escapeXml(p.date)}: ${p.count} contributions</title></circle>`,
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="AshishBytes 31-day GitHub contribution activity graph">
  <defs>
    <linearGradient id="ag-area-${mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${areaTop}" stop-opacity="${isDark ? '0.32' : '0.22'}"/>
      <stop offset="100%" stop-color="${areaTop}" stop-opacity="0.01"/>
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="12" fill="${bg}" stroke="${border}"/>
  <text x="24" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="15" font-weight="700" fill="${titleColor}">Contribution Activity (Last 31 Days)</text>
  <text x="${W - 24}" y="32" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" fill="${muted}">${total31} recent  •  ${calendar.totalContributions} yr total</text>
  ${yTicks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${t.y}" x2="${W - padR}" y2="${t.y}" stroke="${grid}" stroke-width="1"/>
  <text x="${padL - 10}" y="${Number(t.y) + 4}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" fill="${muted}">${t.val}</text>`,
    )
    .join('\n  ')}
  <path d="${areaPath}" fill="url(#ag-area-${mode})"/>
  <path d="${linePath}" fill="none" stroke="${line}" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round"/>
  ${dots}
  ${xLabelIndices
    .map((idx) => {
      const p = pts[idx];
      const label = p.date.slice(5);
      return `<text x="${p.x}" y="${H - 14}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" fill="${muted}">${escapeXml(label)}</text>`;
    })
    .join('\n  ')}
</svg>
`;
}

function buildGridSnakeSvg(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#0B1120' : '#FFFFFF';
  const border = isDark ? '#1E293B' : '#E2E8F0';
  const emptyCell = isDark ? '#161B22' : '#EBEDF0';
  const levels = isDark
    ? ['#161B22', '#0E4429', '#006D32', '#26A641', '#39D353']
    : ['#EBEDF0', '#9BE9A8', '#40C463', '#30A14E', '#216E39'];
  const snakeColor = isDark ? '#22D3EE' : '#204ED6';

  const weeks = calendar.weeks.slice(-52);
  const cell = 11;
  const gap = 3;
  const step = cell + gap;
  const padX = 18;
  const padY = 18;
  const W = padX * 2 + weeks.length * step - gap;
  const H = padY * 2 + 7 * step - gap;

  const rects = [];
  for (let w = 0; w < weeks.length; w++) {
    const days = weeks[w].contributionDays;
    for (let d = 0; d < days.length; d++) {
      const c = days[d].contributionCount;
      const lvl = c === 0 ? 0 : c <= 2 ? 1 : c <= 5 ? 2 : c <= 9 ? 3 : 4;
      const x = padX + w * step;
      const y = padY + d * step;
      rects.push(
        `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2.5" fill="${lvl === 0 ? emptyCell : levels[lvl]}"/>`,
      );
    }
  }

  const endX = padX + (weeks.length - 1) * step + 5;
  const midY = padY + 3 * step + 5;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="GitHub contribution grid">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${bg}" stroke="${border}"/>
  ${rects.join('\n  ')}
  <circle cy="${midY}" r="4.5" fill="${snakeColor}">
    <animate attributeName="cx" values="${padX + 5};${endX};${padX + 5}" dur="12s" repeatCount="indefinite"/>
  </circle>
</svg>
`;
}

mkdirSync('assets', { recursive: true });
writeFileSync('assets/stats-dark.svg', buildStatsSvg('dark'), 'utf8');
writeFileSync('assets/stats-light.svg', buildStatsSvg('light'), 'utf8');
writeFileSync('assets/activity-graph-dark.svg', buildActivitySvg('dark'), 'utf8');
writeFileSync('assets/activity-graph-light.svg', buildActivitySvg('light'), 'utf8');

if (process.argv.includes('--init-snake')) {
  writeFileSync('assets/snake-dark.svg', buildGridSnakeSvg('dark'), 'utf8');
  writeFileSync('assets/snake-light.svg', buildGridSnakeSvg('light'), 'utf8');
}

console.log(`Generated analytics SVGs (${total31} contributions in last 31 days, ${calendar.totalContributions} total, streak ${currentStreak}d/${longestStreak}d).`);
