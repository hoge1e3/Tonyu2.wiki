<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# updateExメソッド

現在の処理を中断し，描画などの処理を行うupdateメソッドを複数フレームにわたり行います．


# 書式

~~~JS
updateEx(n);
~~~
*n*フレーム待機します．

*n*が整数でない場合，*n*=*a/b*であるとして，updateExを*b*回呼び出すと，合計で*a*フレーム待機します（例：*n*=1/2の場合，updateExを2回呼び出すと1フレーム待機する）

# その他

このメソッドは待機系メソッドです．待機不能モードでは何も動作を行いません．（詳細は[動作モード](waitmode)を参照してください）

[実例](UpdateEx-実例)

# Backlink

- [onUpdate - 例](onUpdate-実例)
- [onUpdateメソッド](onUpdate)
- [Boot.setEconomyMode メソッド](setEconomyMode)
