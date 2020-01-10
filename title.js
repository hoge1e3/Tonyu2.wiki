const FS=require("./SoyFS");
const cur=FS.get(process.cwd());

const dictF=cur.rel("dict.txt");
const j2e={};
for (let l of dictF.lines()) {
	[ja,en]=l.split(/\t/);
    if (ja && en && !en.match(/œ/) ) j2e[ja]=en;
}
const j2eByLen=[];
for (let ja in j2e) {
    j2eByLen.push({ja,en:j2e[ja]});
}
j2eByLen.sort((a,b)=>b.ja.length-a.ja.length);


files=cur.listFiles().filter(f=>f.endsWith(".md"));
for (let f of files){
const title=f.truncExt();
    console.log(title+"\ten_"+translate( title ));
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
 //   if (pre===str) return "";
    return str;
}
