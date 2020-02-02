
const script=(classname,content)=>`<script language='text/tonyu' type='text/tonyu' data-filename='${classname}.tonyu'>
${content}
</script>
`;
const options=(main,plugins={})=>`<script language='text/tonyu' type='text/tonyu' data-filename='options.json' >
{
    "compiler": {
        "namespace": "user",
        "defaultSuperClass": "kernel.Actor",
        "dependingProjects": [
            {
                "namespace": "kernel"
            }
        ],
        "diagnose": false
    },
    "run": {
        "mainClass": "${main}",
        "bootClass": "kernel.Boot",
        "globals": {
            "$defaultFPS": 60,
            "$imageSmoothingDisabled": true,
            "$soundLoadAndDecode": false
        }
    },
    "plugins": ${JSON.stringify(plugins)},
    "kernelEditable": false,
    "language": "tonyu",
    "version": 1579395489228
}</script>
`;

const tmpl=(scripts)=>`<!DOCTYPE html>
<html><head>
<meta http-equiv="Content-type" content="text/html; charset=utf-8"/>
${scripts.join("\n")}
<script>WebSite={runType:'singleHTML',useEditButton:true};</script>
<script src="https://edit.tonyu.jp/js/lib/jquery-1.10.1.js" type="text/javascript"></script>
<script src="https://edit.tonyu.jp/js/g2/runScript_concat.min.js" type="text/javascript"></script>
</head>
<body><div id='splash' style='position:relative; height: 100%;'>
Loading...    <div class='progress'></div>
</div></body></html>`;
/*global require,process*/
const FS=require("./SoyFS");
const cur=FS.get(process.cwd());

const noexe="<!-- noexe -->";
const noautogen="<!-- noautogen -->";
const partOf=/[（\(]一部[\)）]/;
const files=cur.listFiles().filter(f=>f.endsWith(".md"));
const samples=cur.rel("html/samples/");
const pluginspec= {
	box2d:{src: "Box2dWeb-2.1.a.3.min.js",detection:/BodyActor/,symbol:"Box2D" },
	timbre: {src:"timbre.js",symbol:"T" },
	gif: {src:"gif-concat.js",detection:/GIFWriter/,symbol:"GIF"},
	Mezonet: {src:"Mezonet.js", symbol: "Mezonet"},
	PicoAudio: {src:"PicoAudio.min.js", symbol:"PicoAudio"},
	// single js is required for runScript1.js
	jquery_ui: {src:"jquery-ui.js", detection:/\$InputBox/,symbol:"$.ui"}
};

for (let f of files) procFile(f);

function procFile(f) {
	//console.log(f.name(),":");
	const codeEnd=/^((:?~~~)|(:?```))/;
    const codeStart=/^((:?~~~)|(:?```))([a-z0-9A-Z]+)?/;
    const fnReg=/^[\w\d]+/;
    let m,pre, files={}, fileExistence={}, filename,code,no=1;
    for (let line of f.lines()) {
		if (line.indexOf(noexe)>=0) {
			return;
		}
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
		let mainClassName;
		const fileNames=Object.keys(files);
		if (!files.Main) {
			if (fileNames.length===1) mainClassName=fileNames[0];
			if (!mainClassName) {
				if (files.Player) mainClassName="Player";
				else if (files.Page1) mainClassName="Page1";
				else if (files.Char) mainClassName="Char";

			}
		} else {
			mainClassName="Main";
		}
		if (!mainClassName) {
			console.log(f.name(), "No Main found",fileNames);
    	}
		//console.log(f.name(), files);
		const scripts=[];
		for (let k in files) {
			scripts.push(script(k,files[k]));
		}
		const src=tmpl(scripts);
		const plugins={};
		let hasPlugin;
		for (let pname in pluginspec) {
			const plugin=pluginspec[pname];
			if (plugin.detection && plugin.detection.exec(src)) {
				plugins[pname]=1;
				hasPlugin=true;
			}
		}
		let opt="";
		if (hasPlugin || mainClassName!=="Main"){
			opt="\n"+options(mainClassName,plugins)+"\n";
		}
		samples.rel(`${f.truncExt()}_${no}.html`).text( src+opt);
		no++;
    	fileExistence={};
    }
}
