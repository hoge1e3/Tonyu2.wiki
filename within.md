<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# withinメソッド

他のオブジェクトとの距離が一定以内かを判定します．

## 書式1

~~~JS
within(obj,d)
~~~

このオブジェクトと*obj*との距離が*d*以下であれば`true`，そうでなければ`false`を返します．

### 例 - 書式1
~~~JS
// $playerというオブジェクトとの距離が10以下なら，$playerを消します
if (within($player,10)) {
   $player.die();
}
~~~

## 書式2
~~~JS
within(Class,d)
~~~

このオブジェクトが*Class*で指定されるクラスのオブジェクトのうちどれかとの距離が*d*以下であれば，そのうちどれか1つのオブジェクトを返します．そうでなければ`null`を返します
### 例 - 書式2
~~~JS
// Playerクラスのオブジェクトのいずれかとの距離が10以下なら，そのPlayerオブジェクトを消します
pl=within(Player,10);
if (pl) {
    pl.die();
}
~~~


# 参考

- [allWithin](allWithin)
- [allCrash](allCrash)
- [getCrashRect](getCrashRect)

.
