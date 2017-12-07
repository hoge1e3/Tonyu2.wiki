<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Screenクラス

ゲーム画面をあらわすオブジェクトです．[Boot](Boot)クラスで`$Screen` というオブジェクトで初期化されます．

`$Screen`は、画面の手前から順に [$frontLayer]($frontLayer)、 [$mainLayer]($mainLayer)、 [$backLayer]($backLayer)という3つの[レイヤー](座標系とレイヤー)
からなります。これらの3つのレイヤーは独立して [スクロール](Screen.scrollTo)
（平行移動・回転・伸縮）が可能です

## メソッド

- [resize](resize)
- [setBGColor](setBGColor)
- [scrollTo](Screen.scrollTo)
- [setPivot](setPivot)
- [selectLayer](selectLayer)
- [convert](convert)

.
