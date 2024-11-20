<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Actor3Dクラス

疑似3D表示（スプライトの拡大，縮小による3D表示）に対応するオブジェクトの基本クラスです．

継承：  [BaseActor](BaseActor)

## コンストラクタ

	\new(param)

引数の仕様は[BaseActor](BaseActor)の処理と同じです．
BaseActorと同様，mainメソッドの動作を行うよう[スレッド](thread)を作成します．

また，コンストラクタが呼ばれた時点で自分自身を画面に表示します．

現状，表示モードは[BaseActor](BaseActor)の「画像」のみ対応しています．

## フィールド

- `x`,`y`,`z`
  - オブジェクトの現在位置を表します．
- `position`
  - オブジェクトの現在位置を表す[Vec3View](Vec3)オブジェクトです．
  - `position.x` と `x` には同じ値が入っており，どちらかを書き換えるともう片方も変化します．`y`や`z`も同様です．
- `direction`
  - このオブジェクトが進行方向をあらわすオブジェクトです．
    - 進行方向が変化しても，オブジェクトの画像には変化はありません．
  - `forward`，`back`，`up`，`down`，`left`，`right` という6個の[Vec3](Vec3)オブジェクトをもちます
    - `direction.forward` のようにアクセスします．
    - これらのVec3オブジェクトは書き換えできません．後述の`rotate`メソッドで回転をさせてください．

## メソッド

- moveBy(len)
  - このオブジェクトを前方(`direction.forward`の方向)にlenの長さ分移動させます
- moveBy(dir)
    - このオブジェクトをdirで指定された方向に移動させます
    - dirはオブジェクトで，キーには`forward`，`back`，`up`，`down`，`left`，`right` のいずれかを指定できます．
	- 例： 斜め右前に移動
	  - `moveBy{forward:10,right:10};`
- rotate(axis,angle)
  - このオブジェクトを`angle`度回転させます．
    - ここでの「回転」は，オブジェクトの向き（進行方向）の回転を指します．オブジェクトの画像には変化はありません．
	- 画像そのものの回転は2DのActor同様， `rotation`フィールドを書き換えてください．
  - axis には次のいずれかを指定します．
     - `"roll"` : ロール（前後軸を中心に回転，飛行機やバイクが旋回するときに体を傾けるような回転）
	 - `"pitch"`：ピッチ（左右軸を中心に回転，飛行機が上昇下降するときや坂道を上り下りし始めるときの回転）
	 - `"yaw"` ：ヨー（上下軸を中心に回転，人や車が向きを変えるときの回転）

## 参照

- [Camera3D](Camera3D)
