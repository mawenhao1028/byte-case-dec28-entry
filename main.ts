const fs=require('fs');
const f=fs.readdirSync('/input').filter(x=>x.endsWith('.in'))[0];
const b=fs.readFileSync('/input/'+f);
for(let i=0;i<b.length;i++){const c=b[i];if(c>64&&c<91||c>96&&c<123)b[i]^=32;}
fs.mkdirSync('/output',{recursive:true});fs.writeFileSync('/output/'+f.slice(0,-3)+'.out',b);
