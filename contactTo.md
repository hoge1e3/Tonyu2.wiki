<!-- Konbaatiddo from Tonyu2 non-md document -->

[BodyActor](BodyActor)

# contactToメソッド

他の物理オブジェクトと衝突しているかを判定します。

~~~JS
contactTo(obj)
~~~

特定のオブジェクト`obj`に衝突しているかを判定し、衝突していればそのオブジェクトを、衝突していなければ`undefined`を返します


~~~JS
contactTo(Class)
~~~

特定のクラスの`Class`のオブジェクトのうちどれかに衝突しているかを判定し、衝突していればそれらのオブジェクトのどれか１つを、衝突していなければ`undefined`を返します。

※自分の属するクラスが指定された場合，自分自身が結果に含まれることはありません．

※当たった点を含めて判定するには[contactPoint](contactPoint)メソッドを用います．

# 例

[ジャンプする](ジャンプする)

.
