import {readFile,writeFile,mkdir} from 'node:fs/promises';
function generate(c,portrait,d){
 const contributions=[["System Design Mastery #175","Kept the right leader after a network split.","200 seeded regression cases passed.","https://github.com/mannietech15/system-design-mastery/pull/175"],["Prefill #53","Kept finished tasks out of bulk rescheduling.","Checked in Chromium at two screen widths.","https://github.com/sahil0x01/prefill/pull/53"],["OpenBridge #41","Listed models only from the selected provider.","Regression tested with two local catalogs.","https://github.com/d-kavinraja/openbridge/pull/41"]];
 const mergedSearch="https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Acyber-suraj+-user%3Acyber-suraj&type=pullrequests";
 const proof=d?.upstream??c.upstream;
 if(!Number.isSafeInteger(proof?.merged)||proof.merged<0||!/^\d{4}-\d{2}-\d{2}$/.test(proof.checked))throw Error("Invalid upstream proof snapshot");
 const verifiedDate=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(proof.checked+"T00:00:00Z"));
 const proofLabel=proof.merged+" merged upstream PRs";
 const files={};const esc=x=>String(x).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[a]));
 const fonts={S:"01110 10001 10000 01110 00001 10001 01110",U:"10001 10001 10001 10001 10001 10001 01110",R:"11110 10001 10001 11110 10100 10010 10001",A:"01110 10001 10001 11111 10001 10001 10001",J:"00111 00010 00010 00010 00010 10010 01100"};
 const styles='<style>text{font-family:ui-monospace,SFMono-Regular,Consolas,Liberation Mono,monospace}.p{animation:pop 12s ease-out infinite;animation-delay:var(--d);transform-box:fill-box;transform-origin:center}@keyframes pop{0%,100%{opacity:.25;transform:scale(.7)}9%,93%{opacity:1;transform:scale(1)}}@media(prefers-reduced-motion:reduce){.p{animation:none}}</style>';
 const manifests={};
 const wrap=(s,m)=>s.split(" ").reduce((a,w)=>{if(!a.length||a.at(-1).length+w.length+1>m)a.push(w);else a[a.length-1]+=" "+w;return a},[]);
 const fmt=new Intl.NumberFormat("en-IN");
 for(const [theme,col] of Object.entries({dark:["#160c0e","#42232a","#fff0e9","#d6aeb2","#ff626b","#29161b","#6b1c26","#a62634","#df3c4a","#ff6972"],light:["#fbf2eb","#e6c8c2","#281319","#714c50","#a51430","#f0e0db","#f2b4b0","#d76070","#b92a48","#941631"]})){
  const [bg,border,fg,mut,accent,...heat]=col,rect=(x,y,w,h,f,r=4,attr="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${attr}/>`,sq=(x,y,z,f,i=-1)=>rect(x,y,z,z,f,z<10?1:3,i<0?"":`class="p" style="--d:${((i%24)*.029).toFixed(2)}s"`), tx=(s,x,y,sz=24,f=fg,w=500,a="start")=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${f}" text-anchor="${a}">${esc(s)}</text>`,lab=(s,x=39,y=53)=>tx(s,x,y,23,accent,750),heading=(w,s)=>lab(s)+rect(39,70,w-78,1,border,0),save=(n,w,h,title,body)=>{files["profile/cards/"+n+"-"+theme+".svg"]=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img"><title>${esc(title)}</title>${styles}${rect(1,1,w-2,h-2,bg,24,`stroke="${border}" stroke-width="2"`)}${body}</svg>`;manifests[n]=title};
  let p="";
  for(let i=0;i<portrait.length;i++)if(portrait[i]>=0)p+=sq(40+(i%40)*7.8,38+Math.floor(i/40)*7.8,6.6,heat[theme==="dark"?portrait[i]:4-portrait[i]],i%3===0?i:-1);
  for(let y=0;y<7;y++)for(let x=0;x<29;x++){const on=fonts["SURAJ"[Math.floor(x/6)]].split(" ")[y][x%6]==="1";p+=sq(420+x*25,86+y*25,20,on?heat[4]:heat[(x*7+y*3)%13===0?1:0],on?x*2+y:-1);}
  save("header",1280,402,c.name+" | "+c.role,p+lab("PROFILE / @"+c.login.toUpperCase(),420,59)+tx(c.name,420,302,29)+tx(c.role,420,333,20,mut)+lab(c.location,420,366));
  const logs=c.log.map(([k,m],i)=>{let hash=2166136261;for (const ch of m)hash=Math.imul(hash^ch.charCodeAt(0),16777619);return rect(51,102+i*55,3,55,border,1)+sq(44,104+i*55,17,heat[i?2:4],i*6)+tx((hash>>>0).toString(16).padStart(8,"0").slice(0,7),83,121+i*55,23,accent)+tx((i?"":"(HEAD → main)  ")+m,216,121+i*55,23)+tx(k,1230,121+i*55,16,mut,650,"end");}).join("");
  save("about",1280,345,"About: "+c.log.map(x=>x[1]).join("; "),heading(1280,"01 / GIT LOG")+logs);
  save("stack",1280,344,"Stack: "+c.stack.join(", "),heading(1280,"02 / TECH STACK")+c.stack.map((n,i)=>{let x=39+(i%8)*151,y=101+Math.floor(i/8)*116;return rect(x,y,142,99,heat[0],11)+sq(x+58,y+15,26,heat[2+i%3],i*2)+tx(n,x+71,y+72,17,fg,700,"middle")}).join(""));
  let st="",lang="",cal="";const pending=(w)=>tx("Waiting for first GitHub sync",39,129,w===630?22:26,mut);
  if(d?.stats){const ns=d.stats,max=Math.max(1,...ns);for(let i=0;i<5;i++){const x=75+i*117,n=ns[i],z=n?Math.max(1,Math.floor(11*Math.log1p(n)/Math.log1p(max))):0;for(let j=0;j<11;j++)st+=sq(x-11,306-j*18,15,j<z?heat[3+j%2]:heat[0],j<z?i*3+j:-1);st+=tx(fmt.format(n),x,104,24,fg,800,"middle")+tx(["Commits","PRs","Issues","Stars","Repos"][i],x,350,16,mut,650,"middle");}}
  const ls=Object.entries(d?.languages??{}).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]),sum=ls.reduce((a,b)=>a+b[1],0);
  if(sum){const sel=ls.slice(0,4);if(ls.length>4)sel.push(["Other",ls.slice(4).reduce((a,b)=>a+b[1],0)]);const q=sel.map((a,i)=>({v:a[1]*100/sum,i})),nums=q.map(a=>Math.floor(a.v));for(const a of [...q].sort((a,b)=>b.v%1-a.v%1).slice(0,100-nums.reduce((a,b)=>a+b,0)))nums[a.i]++;const lcols=theme==="dark"?["#ff6972","#e35496","#a884ff","#66d9be","#ffc379"]:["#9e1938","#a92c66","#6c45bd","#087969","#a05c12"];const fill=[];sel.forEach(([n],i)=>{fill.push(...Array(nums[i]).fill(lcols[i]));lang+=sq(315,101+45*i,14,lcols[i],3*i)+tx(wrap(n,21)[0],340,115+45*i,19)+tx(nums[i]+"%",590,115+45*i,19,mut,650,"end")});fill.forEach((f,i)=>{lang+=sq(39+i%10*24,101+Math.floor(i/10)*24,18,f,i)});}
  if(d?.weeks?.length){let best=[],run=[],all=d.weeks.flat(),total=0;for(const day of all){total+=day.contributionCount;run=day.contributionCount?[...run,day.date]:[];if(run.length>best.length)best=run;}if(!all.at(-1)?.contributionCount){for(let i=all.length-2;i>=0&&all[i].contributionCount;i--)run.push(all[i].date);}const mx=Math.max(1,...all.map(a=>a.contributionCount));d.weeks.forEach((week,i)=>week.forEach(a=>{let j=best.indexOf(a.date),y=new Date(a.date+"T12:00:00Z").getUTCDay();cal+=sq(39+i*17.1,115+y*21,13,heat[j>=0?4:Math.ceil(3*Math.sqrt(a.contributionCount/mx))],j)}));cal+=tx(fmt.format(total),995,139,38)+tx("CONTRIBUTIONS",995,163,16,mut)+tx(run.length+"d / "+best.length+"d",995,213,34)+tx("CURRENT / BEST",995,238,16,mut);}
  save("stats",630,390,"Public GitHub stats"+(d?.stats?": "+d.stats.join(", "):" pending first sync"),heading(630,"03 / GITHUB STATS")+(st||pending(630))+tx("Contributions: trailing year • Stars/repos: public originals",38,375,14,mut));
  save("languages",630,390,"Public GitHub language mix",heading(630,"04 / LANGUAGE MIX")+(lang||pending(630))+tx("By bytes • Public original repositories",38,375,15,mut));
  save("streak",1280,308,"One year of GitHub contributions and longest streak",heading(1280,"05 / CONTRIBUTION STREAK")+(cal||pending(1280))+tx("Daily squares highlight the longest run of active days.",39,282,18,mut));
  save("projects",1280,96,"Featured projects",lab("06 / SELECTED PROJECTS")+tx("Independent builds, team prototypes and upstream work.",455,53,20,mut));
  c.projects.forEach(([n,,desc,tag],i)=>save("project-"+(i+1),630,207,n+": "+desc,lab(tag,38,48)+tx(n,38,96,34,fg,750)+wrap(desc,47).map((l,j)=>tx(l,38,133+28*j,19,mut)).join("")+sq(580,36,17,heat[4],i*5)));
  c.links.forEach(([n],i)=>save("link-"+(i+1),304,78,n,sq(23,28,20,heat[4],i*4)+tx(n,61,50,25,fg,700)));
  const proofDots=Array.from({length:24},(_,i)=>sq(506+(i%8)*12,31+Math.floor(i/8)*12,8,heat[(i*7+Math.floor(i/8))%5],i)).join("");
  save("upstream-verified",640,112,"Open source: "+proof.merged+" merged upstream pull requests, verified "+verifiedDate,
    lab("OPEN SOURCE",28,30)+tx(proofLabel,28,66,Math.min(32,Math.floor(455/(proofLabel.length*.64))),fg,750)+tx("Verified · "+verifiedDate,28,94,19,mut)+proofDots);
  contributions.forEach(([title,change,check],i)=>{
    const dots=Array.from({length:6},(_,j)=>sq(558+(j%3)*14,27+Math.floor(j/3)*14,8,heat[(j+i)%5])).join("");
    const titles=wrap(title,27), changes=wrap(change,34), checks=wrap(check,40);
    const firstBody=43+titles.length*32, firstCheck=firstBody+changes.length*29+4;
    const lines=(list,y,step,size,color,weight)=>list.map((line,j)=>tx(line,28,y+j*step,size,color,weight)).join("");
    save("upstream-wrap-"+(i+1),640,firstCheck+(checks.length-1)*26+19,title+": "+change+" "+check,
      lines(titles,38,32,30,accent,750)+lines(changes,firstBody,29,26,fg,600)+lines(checks,firstCheck,26,22,mut,500)+dots);
  });
  save("footer",1280,117,"Git push complete",tx("$ git push origin main",40,55,25,fg,700)+lab("EVERYTHING UP TO DATE",40,92)+Array.from({length:29},(_,i)=>sq(530+i*24,40,18,heat[1+i%4],i)).join(""));
 }
 const show=(n,w="100%")=>`<picture><source media="(prefers-color-scheme: dark)" srcset="profile/cards/${n}-dark.svg"><img alt="${esc(manifests[n])}" src="profile/cards/${n}-light.svg" width="${w}"></picture>`;
 const row=ls=>`<p align="center">\n${ls.join("\n")}\n</p>`;
 const a=(link,content)=>`<a href="${esc(link)}">${content}</a>`;
 files["README.md"]=[show("header"),show("about"),a(mergedSearch,show("upstream-verified")),...contributions.map((entry,i)=>a(entry[3],show("upstream-wrap-"+(i+1)))),show("stack"),row([show("stats","48%"),show("languages","48%")]),show("streak"),show("projects"),...Array.from({length:2},(_,j)=>row(c.projects.slice(j*2,j*2+2).map((p,i)=>a(p[1],show("project-"+(j*2+i+1),"48%"))))),row(c.links.map((l,i)=>a(l[1],show("link-"+(i+1),"23%")))),show("footer"),"[Design inspiration](https://striped-carriage-b4a.notion.site/Github-Readme-437a8b9a2ac6804d831cdb22b9b22556)."].join("\n\n")+"\n";return files;
}
const root=new URL('../',import.meta.url), json=async (p)=>JSON.parse(await readFile(new URL(p,root),'utf-8'));
const cfg=await json('profile/config.json'), avatar=await json('profile/avatar.json');
let data=null;try {data=await json('profile/data/github.json');} catch(e){if(e.code!=='ENOENT')throw e;}
await mkdir(new URL('profile/cards/',root),{recursive:true});
for(const [file,contents] of Object.entries(generate(cfg,avatar,data)))await writeFile(new URL(file,root),contents);
