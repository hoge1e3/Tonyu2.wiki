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

