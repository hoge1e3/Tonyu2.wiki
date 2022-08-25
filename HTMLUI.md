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
  