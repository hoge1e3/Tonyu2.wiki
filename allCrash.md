<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

#  allCrashメソッド

指定されたクラスのオブジェクトのうち，自分と衝突しているすべてのオブジェクトをあらわす[TQuery](TQuery)オブジェクトを返します．

## 書式
~~~JS
allCrash(Class)
~~~

*Class*で指定されたクラスのオブジェクトのうち，自分と衝突しているすべてのオブジェクトをあらわす[TQuery](TQuery)オブジェクトを返します．

※自分の属するクラスが指定された場合，自分自身が結果に含まれることはありません．

# 例

~~~JS
    // このオブジェクトがTargetクラスのオブジェクトとぶつかっていたら，
    // そのオブジェクトを消す
    for (t in allCrash(Target)) {
        t.die();
    }
~~~

上の例は，次のように書くこともできます．

~~~JS
    // このオブジェクトがTargetクラスのオブジェクトとぶつかっていたら，
    // そのオブジェクトを消す
    allCrash(Target).die();
~~~

# Backlink

- [withinメソッド](within)
- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [crashToメソッド](crashTo)
- [getCrashRect](getCrashRect)
