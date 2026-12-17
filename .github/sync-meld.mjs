import {readFileSync,writeFileSync} from 'node:fs'
const path='README.md'
const source=readFileSync(path,'utf8')
const start='<!-- meld:start -->',end='<!-- meld:end -->'
if(source.split(start).length!==2||source.split(end).length!==2||source.indexOf(start)>source.indexOf(end))throw Error('Check Meld boundaries')
let block
if(process.argv.includes('--local'))block=readFileSync('../Meld/profile.md','utf8')
else{
 const response=await fetch('https://raw.githubusercontent.com/AshishBytes/Meld/main/profile.md',{signal:AbortSignal.timeout(15000)})
 if(!response.ok)throw Error('Missing profile feed')
 block=await response.text()
}
if(!block.trim()||block.length>30000||/[<>]/.test(block)||!block.trim().split('\n').every(line=>/^- \[(Meld[A-Za-z0-9]+)\]\(https:\/\/github\.com\/AshishBytes\/\1\) /.test(line)))throw Error('Invalid feed')
writeFileSync(path,source.slice(0,source.indexOf(start)+start.length)+'\n\n'+block.trim()+'\n\n'+source.slice(source.indexOf(end)))
