<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

#  $touches

タッチパネルのタッチされた座標を返します．

`$touches[i] `は，i番目（0が最初の指）の指がタッチした場所についての情報を格納するオブジェクトです．

-    `$touches[i].x`と`$touches[i].y`は，タッチされた場所のx,y座標（※）です．
-    `$touches[i].vx`と`$touches[i].vy`は，タッチ後，スワイプした量（１フレームあたりの移動量）です
-    `$touches[i].touched`は，今その場所がタッチされたばかりなら`1`，タッチされ続けていればそのフレーム数，タッチされていなければ`0`を返します
-    `$touches.findWithin(obj,dist)`メソッドは，オブジェクト`obj`から距離`dist`以内にタッチしている指があれば，それをオブジェクトで返します．
  - 返されたオブジェクトは，指が離れたときに`ended`がtrueにセットされます．例：[特定の位置をクリックした時に動作をする](特定の位置をクリックした時に動作をする)，[オブジェクトをドラッグする](オブジェクトをドラッグする)

※[座標系](座標系とレイヤー)は[$InputDevice.defaultLayer]($InputDevice.defaultLayer)で指定します。デフォルトでは[$Screen](ScaledCanvas)の左上を(0,0)としています

.
