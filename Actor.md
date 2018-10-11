<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Actorクラス

画面に表示されるオブジェクトの基本クラスです．

継承：  [BaseActor](BaseActor)

※ほとんどのメソッドはBaseActorに宣言されています．

## コンストラクタ

	\new(x,y,p)

引数の仕様は[BaseActor](BaseActor)の処理と同じです．
BaseActorと同様，mainメソッドの動作を行うよう[スレッド](thread)を作成します．

また，コンストラクタが呼ばれた時点で自分自身を画面に表示します．

## メソッド

- initSprite
  - 自分自身を画面に表示します．
コンストラクタから自動的に呼ばれるので，通常は呼び出す必要はありません．

- [onAppear](onAppear)
  - オブジェクトが画面に現れるときに呼び出されます。このメソッドをオーバーライドして初期化の処理をすることができます。

# Backlink

- [文字に動きをつける](文字に動きをつける)
- [動作モード](waitmode)
- [座標系とレイヤー](座標系とレイヤー)
- [プロジェクト オプション](options)
- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [TQuery](TQuery)
- [Buttonクラス](Button)
- [convertメソッド](convert)
- [クラス定義](classDef)
- [Labelクラス](Label)
- [BodyActor](BodyActor)
