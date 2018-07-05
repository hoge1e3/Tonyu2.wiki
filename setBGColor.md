<!-- Konbaatiddo from Tonyu2 non-md document -->

[ScaledCanvas](ScaledCanvas)

# $Screen.setBGColor メソッド

画面の背景色を変更します．

## 書式

~~~JS
$Screen.setBGColor(c)
~~~

- *c* は，画面の背景色をあらわす文字列（HTMLの色指定方法に準ずる）または[Color](Color)オブジェクトを指定します．
- 半透明の色を指定した場合，前フレームのキャラクタが完全には消えないため，残像効果が得られます．
  - clearBG が`true`の場合は残像は残らず，この画面の後ろが半透明になるように背景が描かれます

## 例

~~~JS
$Screen.setBGColor("black");
~~~

~~~JS
$Screen.setBGColor("#ffeedd");
~~~

~~~JS
$Screen.setBGColor("rgb(200,100,50)");
~~~

~~~JS
$Screen.setBGColor(new Color(200,100,50));
~~~
