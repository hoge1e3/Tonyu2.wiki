<!-- Konbaatiddo from Tonyu2 non-md document -->

[BodyActor](BodyActor)
# contactPointメソッド

他の物理オブジェクトと衝突しているかを判定し、衝突点を返します

~~~JS
contactPoint(obj)
~~~

特定のオブジェクト`obj`に衝突しているかを判定し、衝突していれば衝突点オブジェクト（後述）を、衝突していなければ`undefined`を返します

~~~JS
contactPoint(Class)
~~~

特定のクラスの*Class*のオブジェクトのうちどれかに衝突しているかを判定し、衝突していれば衝突点オブジェクト（後述）のうちどれかを、衝突していなければ`undefined`を返します。

※自分の属するクラスが指定された場合，自分自身が結果に含まれることはありません．


## 衝突点オブジェクトの形式

~~~JS
{
  x:衝突点のx座標,
  y:衝突点のy座標,
  target: 衝突したオブジェクト
}
~~~

# 例

[ジャンプする](ジャンプする)

.

# Backlink

- [contactToメソッド](contactTo)
- [allContactPointsメソッド](allContactPoints)
