
# Screen.setDefaultLayerメソッド

new で[Actor](Actor)をlayerを指定せずに作成したときに配置される[レイヤー](座標系とレイヤー)を設定します．(ただし，defaultLayerプロパティを再定義していないクラスに限ります)

## 書式

```
setDefaultLayer(layer);
```

*layer*には `$mainLayer`, `$frontLayer`, `$backLayer`,  などのレイヤーオブジェクト，または`"main"`，`"front"`, `"back"`など，このスクリーンに追加されているレイヤーの名前（参考：addLayer）を指定します．

## 注意

[loadPage](loadPage)を行うと，設定前の状態に戻ります．

