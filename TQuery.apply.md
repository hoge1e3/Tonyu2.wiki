<!-- Konbaatiddo from Tonyu2 non-md document -->

[TQuery](TQuery)

# TQuery.applyメソッド

このTQueryオブジェクトが指すすべてのActorに対して，指定されたメソッドを呼びます．

## 書式

~~~JS
t.apply(name, args)
~~~

すべてのActorについて，
*name*で指定されたをメソッドを，配列*args*で指定された引数を渡して呼び出します．

## 戻り値

一番最後にメソッドが呼び出されたActorに対するメソッドの戻り値．メソッドが呼ばれたActorがなければ`undefined`．




