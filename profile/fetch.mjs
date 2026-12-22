import {mkdir,readFile,writeFile} from 'node:fs/promises';
const root=new URL('./',import.meta.url),{login}=JSON.parse(await readFile(new URL('config.json',root),'utf-8'));
const token=process.env.GITHUB_TOKEN;
if(!token){console.log('No GITHUB_TOKEN: no live update attempted.');process.exit(0)}
const query='query Profile($login:String!,$cursor:String){user(login:$login){contributionsCollection{totalCommitContributions totalPullRequestContributions totalIssueContributions contributionCalendar{weeks{contributionDays{date contributionCount}}}} repositories(first:50,after:$cursor,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){totalCount pageInfo{hasNextPage endCursor} nodes{stargazerCount languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}}}';
let cursor=null,user,repos=[];
for(let page=0;page<20;page++){
 const res=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({query,variables:{login,cursor}}),signal:AbortSignal.timeout(25000)});
 const p=await res.json();if(!res.ok||p.errors?.length||!p.data?.user)throw Error('The public GitHub data request did not succeed.');
 user=p.data.user;repos.push(...user.repositories.nodes);
 if(!user.repositories.pageInfo.hasNextPage){cursor=null;break}cursor=user.repositories.pageInfo.endCursor;
}
if(cursor)throw Error('Repository page cap reached.');
const c=user.contributionsCollection,languages=Object.create(null);
for(const r of repos)for(const {size,node} of r.languages.edges)languages[node.name]=(languages[node.name]??0)+size;
// Separate public upstream-only proof; never select private repositories or own PRs.
const mergedQuery=`is:pr is:merged is:public author:${login} -user:${login}`;
const mergedUrl=new URL('https://api.github.com/search/issues');
mergedUrl.search=new URLSearchParams({q:mergedQuery,per_page:'1'}).toString();
const mergedRes=await fetch(mergedUrl,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(25000)});
const mergedData=await mergedRes.json();
if(!mergedRes.ok||mergedData.incomplete_results!==false||!Number.isSafeInteger(mergedData.total_count)||mergedData.total_count<0)
 throw Error('Could not verify the public upstream merge count; keep the last public cards.');
const upstream={merged:mergedData.total_count,checked:new Date().toISOString().slice(0,10)};
const data={upstream,stats:[c.totalCommitContributions,c.totalPullRequestContributions,c.totalIssueContributions,repos.reduce((a,b)=>a+b.stargazerCount,0),user.repositories.totalCount],weeks:c.contributionCalendar.weeks.map(x=>x.contributionDays),languages};
await mkdir(new URL('data/',root),{recursive:true});await writeFile(new URL('data/github.json',root),JSON.stringify(data));
