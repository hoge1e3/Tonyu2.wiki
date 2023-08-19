<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Screenクラス

ゲーム画面をあらわすオブジェクトです．[Boot](Boot)クラスで`$Screen` というオブジェクトで初期化されます．

`$Screen`は、画面の手前から順に $frontLayer、 $mainLayer、 $backLayerという3つの[レイヤー](座標系とレイヤー)
からなります。これらの3つのレイヤーは独立して [スクロール](Screen.scrollTo)
（平行移動・回転・伸縮）が可能です

## フィールド

- clearBG  背景を透過色で消去したい場合は`true`を指定します．[setBGColor](setBGColor)も参照してください．

## メソッド

- [resize](resize)
- [setBGColor](setBGColor)
- [scrollTo](Screen.scrollTo)
- [setPivot](setPivot)
- [selectLayer](selectLayer)
- [convert](convert)
- [addLayer](addLayer)
- [setDefaultLayer](setDefaultLayer)

.

# Backlink

- [$touches]($touches)
- [$mouseX/$mouseY]($mouseX,$mouseY)
- [printメソッド](print)
