<!-- Konbaatiddo from Tonyu2 non-md document -->

[Screen](ScaledCanvas)

#  scrollToメソッド

画面のスクロール（平行移動・回転・伸縮）を行います。

~~~JS
$Screen.scrollTo(worldX,worldY, scale, rotation)
~~~

- 選択されているレイヤー(※1)における座標`(worldX, worldY)`が、スクロール基準点(※2) に一致するようにスクロールさせます。
- `scale`、`rotataion`が指定された場合は、スクロール基準点を中心に画面全体を拡大(scale>1)、縮小(scale<1)、回転(右にrotation度)させます。



※1 選択されている[レイヤー](座標系とレイヤー)はデフォルトでは$mainLayerです。[selectLayer](selectLayer)メソッドで変更可能です。

※2 スクロール基準点はデフォルトでは画面の左上です。[setPivot](setPivot)メソッドで変更可能です。


[実例](ScreenscrollTo-実例)

.

# Backlink

- [scrollToメソッド](scrollTo)
