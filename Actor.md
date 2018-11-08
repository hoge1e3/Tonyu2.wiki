<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Actorクラス

画面に表示されるオブジェクトの基本クラスです．

継承：  [BaseActor](BaseActor)

※ほとんどのメソッドはBaseActorに宣言されています．

## コンストラクタ

	\new(x,y,p)

引数の仕様は[BaseActor](BaseActor)を参照してください．
オブジェクトが生成されると，mainメソッドの動作を[待機可能モード](waitmode)で行うような[スレッド](thread)を自動的に作成します．

また，コンストラクタが呼ばれた時点で自分自身を画面に表示します．

## メソッド

- [onAppear](onAppear)
  - オブジェクトが画面に現れるときに呼び出されます。このメソッドをオーバーライドして初期化の処理をすることができます。

# Backlink

- [文字に動きをつける](文字に動きをつける)
- [座標系とレイヤー](座標系とレイヤー)
- [プロジェクト オプション](options)
- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [TQuery](TQuery)
- [Buttonクラス](Button)
- [convertメソッド](convert)
- [クラス定義](classDef)
- [Labelクラス](Label)
- [BodyActor](BodyActor)
