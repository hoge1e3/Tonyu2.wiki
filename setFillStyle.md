<!-- Konbaatiddo from Tonyu2 non-md document -->

[Panel](Panel)
# setFillStyleメソッド

パネルの色を設定します．


~~~JS
panel.setFillStyle(color)
~~~

*color*は，色をあらわす文字列（HTMLの色指定方法に準ずる）または[Color](Color)オブジェクトを指定します．

なお，fillStyle に代入することでも同じ動作になります．

## 例

~~~JS
panel.setFillStyle("green");
~~~

~~~JS
panel.setFillStyle("#ffeedd");
~~~

~~~JS
panel.setFillStyle("rgb(200,100,50)");
~~~
