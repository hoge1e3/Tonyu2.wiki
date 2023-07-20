<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# waitForメソッド

指定した動作が終わるまで待機します


## 書式

※必ず[待機可能モード](waitmode)で呼び出して下さい
~~~JS
r=waitFor(promise);
~~~

`promise`には，[スレッド](thread)またはJavaScript/jQueryの[Promiseオブジェクト](Promise)を指定します．例えば，[Panel.load](Panel.load)，[HTMLUI.getFile](HTMLUI)，[WebSocket.enterRoom](WebSocket)などの戻り値はPromiseオブジェクトです．

`promise`が結果を返す（スレッドが正常終了する，または`promise` がresolvedになる）と，waitForメソッドは終了し，スレッドの戻り値またはresolveされた値が戻り値として返されます．

`promise`が失敗する（スレッドが例外を投げるか，killメソッドで停止させられる，promise がrejectedになる）と，waitForメソッドは例外を投げます．例外オブジェクト`e`の`e.original`に，rejectされた値が格納されます

## Promiseに対してwaitForを使った例
~~~JS
native $;
try {
    // $.getの結果がrに入る
    r=waitFor($.get("http://tonyu.jp/"));
    print(r.substring(0,100));
} catch(e) {
    //エラーの場合
    print(e.original.statusText);
}
~~~

## スレッドに対してwaitForを使った例
~~~JS
try {
    // okを実行し，その結果がrに入る
    r=waitFor(parallel("ok"));
    print("Succ",r);
} catch(e) {
    //エラーの場合
    print("Err",e);
}

\ok() {
    updateEx(30);
    return "OK";
}
~~~

.

# Backlink

- [runAsyncメソッド](runAsync)
- [GIFWriterクラス](GIFWriter)
- [asyncResultメソッド](asyncResult)
