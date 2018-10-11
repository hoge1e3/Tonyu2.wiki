<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# appearメソッド

オブジェクトを出現させます。 new を用いた場合と違い、[オブジェクトプール](オブジェクトプール)を使用して出現させることが可能です。

##  書式1

~~~JS
appear(Class,params)
~~~

*Class*で指定したクラスのオブジェクトを、*params*で指定したパラメタを使って出現させます。戻り値は出現したオブジェクトです。


次の2つは同じ動作をしますが、リスト１の場合、オブジェクトプールにオブジェクトがある場合は、新しいオブジェクトを作らずに、プールされているオブジェクトを使って出現させます。
~~~JS
appear(Class,params)
~~~
~~~JS
new Class(params)
~~~



# 書式2

この書式は何も行わずo（oはオブジェクト) を返します。Tonyu1との互換性のために用意されている機能です
~~~JS
appear(o)
~~~

# Backlink

- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
