<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Mapクラス

マップの表示クラスです．マップチップと呼ばれる画像を格子状に敷き詰めて表示します。

マップは「奥のレイヤー」と「手前のレイヤー」の2層のレイヤーで構成され、それぞれマップチップを独立して配置できます。

※ここでの「レイヤー」は[画面全体のレイヤー](座標系とレイヤー)とは別の概念です．

#  コンストラクタ

~~~JS
\new(param)
~~~

paramオブジェクトでマップのチップサイズとその個数を指定します．

- `row` 敷き詰めるチップの縦の行数
- `col` 敷き詰めるチップの横の列数
- `chipWidth` チップ1個の幅（ピクセル単位）
- `chipHeight` チップ1個の高さ（ピクセル単位）

例：
~~~JS
// 32*32ピクセルのチップを横に15，縦に10並べる
$map=new Map{chipWidth:32,chipHeight:32, col:15, row:10};
~~~

# メソッド
- [set/setOn](set)
- [setAt/setOnAt](setAt)
- [get/getOn](get)
- [getAt/getOnAt](getAt)
- [scrollTo](scrollTo)
- [load](Map.load)

# 参考

- [マップエディタ](mapEditor)
- [マップチップを取得する](mapGet)
- [マップチップとの当たり判定](マップチップとの当たり判定)
- [マップを書き換える](マップを書き換える)
- [マップを描く](mapEditor)


.

# Backlink

- [画像リスト](cpats)
