<!-- Konbaatiddo from Tonyu2 non-md document -->

[$InputDevice]($InputDevice) - [座標系とレイヤー](座標系とレイヤー)

# $InputDevice.defaultLayer

[$touches]($touches)および、[$mouseX, $mouseY]($mouseX,$mouseY)の座標系を指定します。

デフォルトでは$Screen（$Screenの左上が(0,0)、右下が($screenWidth, $screenHeight)）になっています。

- $InputDevice.defaultLayerに代入できる値は次のいずれかです
  - `$uiLayer`
  - `$Screen`
  - `$frontLayer`
  - `$mainLayer`
  - `$backLayer`


.

# 参考

- [スクロールしたときのマウスやタッチの座標について](input_defaultLayer)
