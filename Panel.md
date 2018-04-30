<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)
# Panelクラス

図形、文字数、画像などのグラフィックスを自由に描画できるオブジェクトです．
$panelがスクリーン幅に合わせて初期化されています．自分で新しく作成することもできます。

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
  - 値`f`を代入することで，[setFillStyle](setFillStyle)(`f`)と同じ効果があります
- context
  - Canvasオブジェクトのコンテキストに直接アクセスします．（パネルはHTML5のCanvasオブジェクトで実装しています．）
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
- [copy](Panel.copy)
- [save](Panel.save)
- [load](Panel.load)
- [addPattern](Panel.addPattern)
- [convert](Panel.convert)
- getImageData, putImageData
  - このパネルで使用されているCanvasオブジェクトのcontextの同名メソッドと同じ動作をします．

.
