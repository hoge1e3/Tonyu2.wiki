const FS=require("./SoyFS");
const cur=FS.get(process.cwd());

const j2e={};
for (let line of cur.rel("dict.txt").lines()) {
    [ja,en,freq]=line.split(/\t/);
    if (ja==="ja") continue;
    if (en) j2e[ja]=en.replace(/●/,"");
    // console.log(line); 
}
const j2eByLen=[];
for (let ja in j2e) {
    j2eByLen.push({ja,en:j2e[ja]});
}
j2eByLen.sort((a,b)=>b.ja.length-a.ja.length);
//console.log(j2eByLen);

for (let line of cur.rel("dict.txt").lines()) {
    [ja,en,freq]=line.split(/\t/);
    if (ja==="ja" || (en && !en.match(/●/)) ) console.log(line);
    else console.log(ja+"\t"+translate(ja)+"\t"+freq);
}


function translate(str) {
    const pre=str;
    for (let e of j2eByLen) {
         let idx=str.indexOf(e.ja);
         if (idx>=0) {
         	str=str.substring(0,idx)+" "+e.en+" "+str.substring(idx+e.ja.length);
         }
    }
    str=str.replace(/ +/g," ").replace(/^ +/,"").replace(/ +$/,"");
    if (pre===str) return "";
    return "●"+str;
}
function ismb(str) {
    for (let i=0;i<str.length;i++) {
        if (str.charCodeAt(i)>=128)return true;
    }
    return false;
}
