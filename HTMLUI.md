[api](api)

# HTMLUIクラス

ゲーム画面内にHTMLで作成されたインタフェースを表示します．ゲーム画面がリサイズされると自動的にリサイズします．

## コンストラクタ

~~~JS
new HTMLUI{content, left, top, width, height}
~~~
- content : HTMLを[HTML式](HTMLExpr)で作成します．
- left, top ,width, height ゲーム画面内の配置（左上の座標，幅，高さ）です．

## メソッド

- getValue(name)
  - `name`指定されたname属性をもつ要素の値(value属性)を返します．
- setValue(name, value)
  - `name`指定されたname属性をもつ要素に値`value`を設定します．
- copyToClipboard(name)
  - `name`指定されたname属性をもつ要素の値(value属性)をクリップボードにコピーします．
- hasFile(name)
  - `name`指定されたname属性をもつ要素(type="file")にファイルが設定されているかどうかを返します．
- getFile(name)
  - `name`指定されたname属性をもつ要素(type="file")からファイルを読み出します．
  - 戻り値は，`{name: "ファイル名",  dataURL:"内容のDataURL"}`を返すPromiseオブジェクトです．

** getFileの例
~~~
h=new HTMLUI{
    content: [
    "div",["input",{type:"file",name:"file",multiple:true}]
    ],left:10, top:10, width:300, height:300,
};
let c=waitFor( h.getFile("file") );
print(c.name, c.dataURL);
~~~