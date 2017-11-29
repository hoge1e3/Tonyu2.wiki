<!-- Konbaatiddo from Tonyu2 non-md document -->

[Screen](ScaledCanvas)

# convertメソッド

ある[レイヤー](座標系とレイヤー)における座標を、見た目の位置を変えずに別のレイヤーの座標に変換します。

~~~JS
$Screen.convert(obj, toLayer)
~~~

- `obj` には、次の3つのフィールドをもつオブジェクトを指定します。なお、[Actor](Actor)オブジェクトはこれら3つのフィールドをもっているので、そのまま渡すことができます
  -  `layer`: 変換元のレイヤー
  -  `x`: `layer`におけるx座標
  -  `y`: `layer`におけるy座標
- `toLayer`には、変換先のレイヤーを指定します。
- `obj.layer` および`toLayer`に指定できる値は次のいずれかです
  - `$uiLayer`
  - `$Screen`
  - `$frontLayer`
  - `$mainLayer`
  - `$backLayer`
  - TODO: これ以外のレイヤーを動的に作成した場合，それらも指定できるはず．
- 戻り値は、変換後のx,y座標を含んだオブジェクトになります。

.
