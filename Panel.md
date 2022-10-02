<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)
# Panelクラス

図形、文字、画像などのグラフィックスを自由に描画できる領域です．
$panelというグローバル変数に予め作成されています．自分で新しく作成することもできます。

[実例](ゲージの表示)


#  コンストラクタ

~~~JS
\new(param)
~~~

paramでパネルの横幅と縦幅を設定します．paramに何も与えずにresizeメソッドを使用してサイズを設定することもできます．

例：
~~~JS
panel=new Panel();
~~~

[パネルの座標系について](panelCoord)

# フィールド

- x,y
  - パネルの中心のx,y座標（ゲーム画面内の座標）をあらわします．
- fillStyle
  - 塗りつぶし色`f`を代入することで，[setFillStyle](setFillStyle)(`f`)と同じ効果があります
- strokeStyle
  - 線画の色を指定します．
- context
  - Canvasオブジェクトのコンテキストに直接アクセスします．（パネルはHTML5のCanvasオブジェクトで実装しています．）
- imageSmoothingEnabled
  - 描画したイメージにぼかし効果を入れる場合は `true` を指定します．規定値はグローバル変数`$imageSmoothingDisabled` の否定になります．バージョン2018-0708以降，作成されるプロジェクトでは`$imageSmoothingDisabled`の値は`true`になります（つまりデフォルトではぼかし効果は入りません）
- その他，[BaseActor](BaseActor)クラスのフィールドも利用できます．

# メソッド

- [setPanel](setPanel)
- [resize](setPanel)
- [setFillStyle](setFillStyle)
- [fillRect](fillRect)
- [fillCircle](fillCircle)
- [fillText](fillText)
- [clearRect](clearRect)
- [getPixel](getPixel)
- [drawSprite](drawSprite)
- [drawLine](Panel.drawLine)
- [copy](Panel.copy)
- [save](Panel.save)
- [load](Panel.load)
- [addPattern](Panel.addPattern)
- [convert](Panel.convert)
- [replaceColor](Panel.replaceColor)
- getImageData, putImageData
  - このパネルで使用されているCanvasオブジェクトのcontextの同名メソッドと同じ動作をします．

.

# Backlink

- [Colorクラス](Color)
- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [座標系とレイヤー](座標系とレイヤー)
