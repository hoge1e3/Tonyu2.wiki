<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Labelクラス

文字列の表示に特化した[Actor](Actor)です。
`template`を設定することで、グローバル変数の内容を常に更新しながら表示することができます。

例
Main
~~~JS
//$scoreの内容を表示
new Label{x:200,y:200,template:"Score=$score" };
$score=0;
while(true) {
    $score++;
    update();
}

~~~

## 注意

このオブジェクトはデフォルトでは[$frontLayer]($frontLayer) に配置されます．

すべてのラベルを消去するなど，一斉に操作をするときは次のようにします．
~~~
$frontLayer.all(Label).die();
~~~

# Backlink

- [座標系とレイヤー](座標系とレイヤー)
- [文字に動きをつける](文字に動きをつける)
- [スコアを表示する](スコアを表示する)
