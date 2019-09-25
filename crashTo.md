<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# crashToメソッド

他のオブジェクトと衝突しているかを判定します．

## 書式1

~~~JS
crashTo(obj)
~~~

このオブジェクトが*obj*と衝突していれば`true`，そうでなければ`false`を返します．

# 書式2

~~~JS
crashTo(Class)
~~~

このオブジェクトが*Class*で指定されるクラスのオブジェクトのうちどれかと衝突していれば，そのうちどれか1つのオブジェクトを返します．そうでなければ`undefined`を返します

※自分の属するクラスが指定された場合，自分自身が結果に含まれることはありません．

# 例

- [当たったオブジェクトを消す](当たり判定で当たったオブジェクトを消す)

# 当たり判定の形状と大きさについて

crashToでは，表示している画像の領域（四角形）をもとに当たり判定を行います．
- 領域の大きさを変更したい場合は，[crashScale](当たり判定を変更する)を設定してください．
- 判定を円形（オブジェクト同士の距離）で行いたい場合は，[within](within)メソッドを使用してください．

# 参考

- [crashTo1](crashTo1)
- [allCrash](allCrash)
- [getCrashRect](getCrashRect)

# Backlink

- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [Actorが処理できるイベントの種類一覧](eventTypes)
