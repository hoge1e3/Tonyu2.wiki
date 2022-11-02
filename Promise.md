
# Tonyu2におけるPromiseオブジェクトの扱いについて

Tonyu2 の命令の中には，JavaScriptのPromiseオブジェクトを返すものがいくつかあります．（例：[Panel.load](Panel.load)，[HTMLUI.getFile](HTMLUI)，[WebSocket.enterRoom](WebSocket)など）

※Promiseオブジェクトは，非同期処理（時間のかかる処理や，通信を必要とする処理など）の結果を受け取るための仕組みです．詳しくは「JavaScript Promise」などで調べててみてください．

Promiseオブジェクトの結果を受け取るには，次の2つの方法があります．

## [waitFor](waitFor)を使う
- この方法は，[待機可能モード](waitmode)でのみ使えます．
~~~
let e=waitFor($panel.load("test.png"));
print("test.png が読み込まれました");
~~~
- JavaScriptのawaitに近いですが，次のような違いがあります．
  - awaitは直後の(  )が省略できますが，waitFor(  ) は省略できません．
  - 式の途中では使用できません．

## thenメソッドを使う（JavaScriptと同じ方法）
- この方法は，[待機可能モード](waitmode)でも[待機不能モード](waitmode)でも使えます．

~~~
$panel.load("test.png").then(function (e) {
    print("test.png が読み込まれました");
});
~~~

Tonyuでは次のように省略して書くことができます．[詳細...](sugar)

~~~
$panel.load("test.png").then \(e) {
    print("test.png が読み込まれました");
};
~~~


