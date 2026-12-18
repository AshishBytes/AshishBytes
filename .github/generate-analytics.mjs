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
    continue;
  } else {
    break;
  }
}

const publicRepos = user.repositories.totalCount;
const totalStars = user.repositories.nodes.reduce((sum, r) => sum + r.stargazerCount, 0);
const langMap = new Map();
for (const repo of user.repositories.nodes) {
  for (const edge of repo.languages.edges) {
    const prev = langMap.get(edge.node.name) || { size: 0 };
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
  const bg = isDark ? '#111425' : '#FFFFFF';
  const subBg = isDark ? '#161B2E' : '#F8F9FC';
  const border = isDark ? '#242B3D' : '#E2E6F0';
  const primary = isDark ? '#E6EDF3' : '#111425';
  const secondary = isDark ? '#94A3B8' : '#475569';
  const muted = isDark ? '#64748B' : '#64748B';
  const accent = isDark ? '#38BDF8' : '#204ED6';
  const trackBg = isDark ? '#1E2538' : '#E2E8F0';
  const neutralBar = isDark ? '#475569' : '#94A3B8';

  const W = 840;
  const H = 224;

  const rows = [
    { label: 'Current streak', val: `${currentStreak} days (longest ${longestStreak}d)` },
    { label: 'Public repositories', val: `${publicRepos} (${totalStars} stars)` },
    { label: 'Commits / PRs (1y)', val: `${user.contributionsCollection.totalCommitContributions} / ${user.contributionsCollection.totalPullRequestContributions}` },
  ];

  const maxRatio = Math.max(0.01, topLangs[0]?.ratio || 1);
  const barMaxW = 192;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="AshishBytes GitHub overview and top languages">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="12" fill="${bg}" stroke="${border}"/>

  <!-- Left column: overview summary -->
  <text x="24" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="600" fill="${primary}">GitHub overview</text>
  <text x="24" y="50" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${muted}">@${USERNAME} · public repositories</text>

  <rect x="24" y="64" width="368" height="56" rx="8" fill="${subBg}" stroke="${border}"/>
  <text x="38" y="84" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12" font-weight="500" fill="${secondary}">Contributions (12 months)</text>
  <text x="38" y="108" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="22" font-weight="600" fill="${accent}">${calendar.totalContributions}</text>
  <text x="378" y="106" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${muted}">${total31} in last 31d</text>

  ${rows
    .map((r, i) => {
      const y = 142 + i * 24;
      return `<text x="24" y="${y}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12.5" fill="${secondary}">${escapeXml(r.label)}</text>
  <text x="392" y="${y}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" fill="${primary}">${escapeXml(r.val)}</text>`;
    })
    .join('\n  ')}

  <!-- Vertical divider -->
  <line x1="420" y1="24" x2="420" y2="${H - 24}" stroke="${border}" stroke-width="1"/>

  <!-- Right column: ranked language list -->
  <text x="448" y="32" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="600" fill="${primary}">Top languages</text>
  <text x="816" y="32" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${muted}">by repo bytes</text>

  ${topLangs
    .map((l, i) => {
      const y = 64 + i * 26;
      const w = Math.max(4, (l.ratio / maxRatio) * barMaxW).toFixed(1);
      const fill = i === 0 ? accent : neutralBar;
      return `<text x="448" y="${y}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="12.5" font-weight="${i === 0 ? '600' : '400'}" fill="${primary}">${escapeXml(l.name)}</text>
  <rect x="560" y="${y - 8}" width="${barMaxW}" height="6" rx="3" fill="${trackBg}"/>
  <rect x="560" y="${y - 8}" width="${w}" height="6" rx="3" fill="${fill}"/>
  <text x="816" y="${y}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11.5" fill="${secondary}">${l.pct}%</text>`;
    })
    .join('\n  ')}
</svg>
`;
}

function buildActivitySvg(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#111425' : '#FFFFFF';
  const border = isDark ? '#242B3D' : '#E2E6F0';
  const primary = isDark ? '#E6EDF3' : '#111425';
  const muted = '#64748B';
  const grid = isDark ? '#1C2236' : '#F1F5F9';
  const line = isDark ? '#38BDF8' : '#204ED6';

  const W = 840;
  const H = 224;
  const padL = 48;
  const padR = 24;
  const padT = 52;
  const padB = 34;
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
        `<circle cx="${p.x}" cy="${p.y}" r="2.5" fill="${line}" stroke="${bg}" stroke-width="1.5"><title>${escapeXml(p.date)}: ${p.count}</title></circle>`,
    )
    .join('\n    ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="AshishBytes 31-day GitHub contribution activity">
  <defs>
    <linearGradient id="ag-area-${mode}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${line}" stop-opacity="${isDark ? '0.18' : '0.12'}"/>
      <stop offset="100%" stop-color="${line}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="12" fill="${bg}" stroke="${border}"/>
  <text x="24" y="30" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="600" fill="${primary}">Contribution activity (last 31 days)</text>
  <text x="${W - 24}" y="30" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${muted}">${total31} contributions</text>
  ${yTicks
    .map(
      (t) =>
        `<line x1="${padL}" y1="${t.y}" x2="${W - padR}" y2="${t.y}" stroke="${grid}" stroke-width="1"/>
  <text x="${padL - 10}" y="${Number(t.y) + 4}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" fill="${muted}">${t.val}</text>`,
    )
    .join('\n  ')}
  <path d="${areaPath}" fill="url(#ag-area-${mode})"/>
  <path d="${linePath}" fill="none" stroke="${line}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
  ${dots}
  ${xLabelIndices
    .map((idx) => {
      const p = pts[idx];
      const label = p.date.slice(5);
      return `<text x="${p.x}" y="${H - 12}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" fill="${muted}">${escapeXml(label)}</text>`;
    })
    .join('\n  ')}
</svg>
`;
}

function buildGridSnakeSvg(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#111425' : '#FFFFFF';
  const border = isDark ? '#242B3D' : '#E2E6F0';
  const emptyCell = isDark ? '#1A2033' : '#EBEDF0';
  const levels = isDark
    ? ['#1A2033', '#0E4429', '#006D32', '#26A641', '#39D353']
    : ['#EBEDF0', '#9BE9A8', '#40C463', '#30A14E', '#216E39'];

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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="GitHub contribution grid">
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${bg}" stroke="${border}"/>
  ${rects.join('\n  ')}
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
