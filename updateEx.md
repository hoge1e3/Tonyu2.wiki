<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# updateExメソッド

現在の処理を中断し，描画などの処理を行うupdateメソッドを複数フレームにわたり行います．


# 書式

~~~JS
updateEx(n);
~~~
*n*フレーム待機します．

# その他

このメソッドは待機系メソッドです．待機不能モードでは何も動作を行いません．（詳細は[動作モード](waitmode)を参照してください）

[実例](UpdateEx-実例)

# Backlink

- [onUpdate - 例](onUpdate-実例)
- [onUpdateメソッド](onUpdate)
- [Boot.setEconomyMode メソッド](setEconomyMode)
