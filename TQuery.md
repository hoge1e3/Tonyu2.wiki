<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# TQuery

[all](all)メソッド， [allCrash](allCrash)メソッドなどで返されるオブジェクトです．複数の[Actor](Actor)に対して一斉に動作を行わせることができます．

#  要素数・要素へのアクセス

TQueryオブジェクトに格納しているActorの個数は`.length`で取得します．

各Actorへは`[添字] `でアクセスします．

※TQueryオブジェクトは配列のように扱うことができますが，JavaScriptのArrayオブジェクトではありません．Arrayオブジェクトに変換する場合は[toArrayメソッド](TQuery.toArray)を用います．

## 例

~~~JS
a=all(Enemy);
print("敵の数=", a.length);
if (a.length>0) print("最初の敵のx座標",a[0].x);
~~~

#  for ... of の使用

for ... of を使って各Actorへに同じ処理を一斉に行うことができます．

~~~JS
for (e of all(Enemy)) {
   e.die();
}
~~~

#  メソッド

- [die](TQuery.die)
- [alive](TQuery.alive)
- [attr](TQuery.attr)
- [filter](TQuery.filter)
- [find1](TQuery.find1)
- [withins](TQuery.withins)
- [within](TQuery.within)
- [min, max, minObj, maxObj, mins, maxs](TQuery.minmax)
- [nearest, nearests](TQuery.nearest)
- [random](TQuery.random)
- [apply](TQuery.apply)
- [toArray](TQuery.toArray)
- [slice](TQuery.slice)
- [sort](TQuery.sort)


.

# Backlink

- [標準クラス](api)
- [for(..in..)の動作](forin)
- [allWithinメソッド](allWithin)
