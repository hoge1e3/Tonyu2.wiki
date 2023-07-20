<!-- Konbaatiddo from Tonyu2 non-md document -->

[TQuery](TQuery)

# TQuery.find

このTQueryオブジェクトが格納しているActorのうち，指定された条件に合うものだけを格納した新しいTQueryオブジェクトを返します．

- 配列のfindと違い，戻り値は要素ではありません．要素を戻り値とするメソッドは[[TQuery.find1]]です．
- **配列と挙動が異なるため，このメソッドは非推奨になりました**．今後は[[TQuery.filter]]を使ってください．

## 書式1

~~~JS
t.find(f)
~~~

このTQueryオブジェクトが格納しているActorそれぞれについて，
第1引数にそのActorを渡して関数*f* を呼び出し，
`true`相当の値が返されたActorだけを格納した新しいTQueryオブジェクト
を返します．

## 書式2

~~~JS
t.find{key1:value1, key2:value2...}
~~~

このTQueryオブジェクトが格納しているActorそれぞれについて，
key*n*がvalue*n*に等しいようなActorだけを格納した新しいTQueryオブジェクト
を返します．






# Backlink

- [TQuery.find1](TQuery.find1)
