const script=(classname,content)=>```<script language='text/tonyu' type='text/tonyu' data-filename='${classname}.tonyu'>
${content}
</script>
```;

const tmpl=(scripts)=>```<!DOCTYPE html>
<html><head>
<meta http-equiv="Content-type" content="text/html; charset=utf-8"/>
${scripts.join("\n")}$
<script>WebSite_runType='singleHTML';WebSite_editable=true;</script>
<script src="https://edit.tonyu.jp/js/lib/jquery-1.10.1.js" type="text/javascript"></script>
<script src="https://edit.tonyu.jp/js/g2/runScript_concat.min.js" type="text/javascript"></script>
</head>
<body><div id='splash' style='position:relative; height: 100%;'>
Loading...    <div class='progress'></div>
</div></body></html>```;
/*global require,process*/
const FS=require("./SoyFS");
const cur=FS.get(process.cwd());

const noexe="<!-- noexe -->";
const noautogen="<!-- noautogen -->";
const partOf=/[（\(]一部[\)）]/;
const files=cur.listFiles().filter(f=>f.endsWith(".md"));
for (let f of files) procFile(f);

function procFile(f) {
	const codeEnd=/^((:?~~~)|(:?```))/;
    const codeStart=/^((:?~~~)|(:?```))([a-z0-9A-Z]+)?/;
    const fnReg=/^[\w\d]+/;
    let m,pre, files={}, fileExistence={}, filename,code;
    for (let line of f.lines()) {
    	if (!code) {
            m=codeStart.exec(line);
            if (m) {
                code=[];
                m=fnReg.exec(pre);
                if (m && !pre.match(partOf)) {
                    filename=m[0];
                } else {
                	//filename=pre;
                    // filename="Main";
                    filename="unknown";
                }
            } else {

            }
        } else {
            m=codeEnd.exec(line);
            if (m) {
            	if (filename!=="unknown") {
            	    if (fileExistence[filename]) out();
					fileExistence[filename]=1;
            	    files[filename]=code.join("\n");
            	}
            	code=null;
            } else {
                code.push(line);
            }
        }
        pre=line;
    }
    let notempty;
    for (let k in fileExistence) notempty=true||k;
    if (notempty) out();
    function out() {
		/*for (let k in files) {
			files[k].replace(/map\.load[^"]*"([a-zA-Z0-9]+\.json)/g, (_,name)=>{
				console.log("Warning: map file ", name);
			});
		}*/
    	console.log(f.name(), files);
    	fileExistence={};
    }
}
