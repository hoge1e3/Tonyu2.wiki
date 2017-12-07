<!-- Konbaatiddo from Tonyu2 non-md document -->

[TQuery](TQuery)

# TQuery.attrメソッド

このTQueryオブジェクトが格納しているActorについて，フィールドの読み込みまたは書き込みを行います．

##  書式1

~~~JS
t.attr(key)
~~~

最初のActor ( `t[0] ` ) の，*key* で指定した名前をもつフィールドの値を読み出します

##  書式2

~~~JS
t.attr(key1, value1, key2, value2 ...)
~~~

すべてのActorについて，*key* と *value*  の組で表されるフィールドを書き込みます．

##  書式3

~~~JS
t.attr(obj)
~~~

すべてのActorについて，*obj*(通常はオブジェクトリテラルで指定)で指定されたオブジェクトの内容をフィールドに書き込みます．

