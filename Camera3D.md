<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Camera3Dクラス

[Actor3D](Actor3D)オブジェクトを撮影するためのカメラです．
グローバル変数 $camera3D が自動的に作成されます．


## メソッド

Camera3Dオブジェクトは [Actor3D](Actor3D) を継承しているので，Actor3Dのメソッドはすべて使えます．加えて次のメソッドが使えます

- goBehind(target,dist)
  - `target`で指定したActor3Dオブジェクトを後ろから撮影するようにカメラを移動させます．
  - `dist` には，`target`との距離を指定します．省略すると，`target`が元のスプライトの大きさになるような距離で撮影します．
  - `target`が移動した場合に自動で追いかけることはしませんので，毎フレーム呼び出す必要があります．
