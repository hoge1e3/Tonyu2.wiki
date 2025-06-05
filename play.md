<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# playメソッド

音楽の演奏または停止を行います．

## 書式

~~~JS
play(mml1, mml2, ...)
~~~

mml に，音楽を演奏するための文字列を指定します．
書き方は，[timbre.jsのMML](http://mohayonao.github.io/timbre.js/ja/mml.html)
を参照してください．

playメソッドを連続して実行すると，
最初に実行したplayメソッドの音楽の演奏が終わってから，
次の音楽が演奏されます．

例：

~~~JS
// ドレミとミファソの和音を演奏し，それが終わったら
play("cde","efg");
// ミレドとソファミの和音を演奏する
play("edc","gfe");
~~~

## 音色とエンベロープの変更

各MMLの先頭に @`<音色番号>`,`<エンベロープ番号>` を指定します．
~~~
play("@1 v10 cdedc","@10,2 v15>e<fgdc", "@10,0 rrrrc");
~~~
### 音色番号一覧:
- 0 矩形波
- 1 のこぎり波
- 2 三角波
- 3 sin波
- 10 ホワイトノイズ
- 11 ピンクノイズ
### エンベロープ番号一覧：
- 0 通常減衰
- 1 ゆっくり減衰
- 2 早く減衰

## 音楽の停止

自分が鳴らしている音楽を止めるには次のようにします．

~~~JS
play().stop()
~~~

あるいは，[die](die)メソッドを呼び出すと停止します．

注意：音楽は，それぞれのオブジェクトが独立に鳴らすことができます．
そのため，音楽を鳴らしているオブジェクトを指定して止める必要があります．
例えば，自分以外のオブジェクト`a`が演奏中であれば，次のようにします．

~~~JS
a.play().stop()
~~~
あるいは
~~~JS
a.die()
~~~

## 演奏時間の取得

演奏開始からの経過時間を取得するには，次のcurrentTimeメソッドを使います．
~~~JS
c.play().currentTime()
~~~
ここで，cは演奏中のオブジェクトを指します．

例：
BGMObj
~~~JS
while (true) {
    play("cdefgfedc");
}
~~~

Main
~~~JS
c=new BGMObj;
while (true) {
    print(c.play().currentTime());
    update();
}
~~~


## 参照

[playSE](playSE) 　[用途別リファレンス](用途別リファレンス)




# Backlink

- [曲の作成](曲の作成)
