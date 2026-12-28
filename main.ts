const fs=require('fs'),d=fs.readdirSync('/input')[0],b=fs.readFileSync('/input/'+d);
for(let i=0;i<b.length;i++){const c=b[i];if(c>64&&c<91||c>96&&c<123)b[i]^=32;}
fs.mkdirSync('/output',{recursive:true});fs.writeFileSync('/output/'+d.slice(0,-3)+'.out',b);
