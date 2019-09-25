<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

#  allWithinメソッド

指定されたクラスのオブジェクトのうち，自分との距離が一定以下のすべてのオブジェクトをあらわす[TQuery](TQuery)オブジェクトを返します．

## 書式
~~~JS
allWithin(Class,d)
~~~

*Class*で指定されたクラスのオブジェクトのうち，自分との距離が*d*以下のすべてのオブジェクトをあらわす[TQuery](TQuery)オブジェクトを返します．

※自分の属するクラスが指定された場合，自分自身が結果に含まれることはありません．


# 例

~~~JS
    // このオブジェクトとTargetクラスのオブジェクトと距離が10以下なら，
    // そのオブジェクトを消す
    for (t of allWithin(Target,10)) {
        t.die();
    }
~~~

上の例は，次のように書くこともできます．

~~~JS
    // このオブジェクトとTargetクラスのオブジェクトと距離が10以下なら，
    // そのオブジェクトを消す
    allWithin(Target,10).die();
~~~

# Backlink

- [withinメソッド](within)
