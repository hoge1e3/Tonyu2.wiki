<!-- Konbaatiddo from Tonyu2 non-md document -->

[Panel](Panel)

# fillTextメソッド

パネルに文字列を描画します．

~~~JS
panel.fillText(text,x,y,size,align,baseline);
~~~


- `text` : 描画する文字列を指定します
- `x` `y` : 文字列を書く位置を指定します．パネルの左上が(0,0)となります．
- `size` : 描画する文字列のサイズを指定します．省略すると15になります．
- `align` : 次のいずれかを指定します．省略すると`center`になります．
  - `left` : `x`の位置が文字列の左端になるように描画します
  - `center` : `x`の位置が文字列の中央になるように描画します
  - `right` : `x`の位置が文字列の右端になるように描画します
- `baseline` : 次のいずれかを指定します．省略すると`alphabetic`になります．
  - `top` : `y`の位置が文字列の上端になるように描画します
  - `middle` : `y`の位置が文字列の中央になるように描画します
  - `alphabetic` : `y`の位置がアルファベットのベースラインの位置になるように描画します
  - `bottom` : `y`の位置が文字列の下端になるように描画します



## 例

Main
~~~JS
$panel.fillStyle="yellow";
$panel.fillText("text",50,50,30,"center");
~~~
