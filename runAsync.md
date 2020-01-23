<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# runAsyncメソッド

ajaxなどの非同期処理を行なうためのメソッドです。

※[waitFor](waitFor)メソッドのほうが書きやすくなっています．

## 書式

~~~JS
runAsync \(success,error) {
    処理
};
~~~
※必ず[待機可能モード](waitMode)で呼び出してください

- 処理の中では、ajaxなどのコールバック関数を伴う処理（非同期処理）を行います。
- 非同期処理が完了したときのコールバック関数を指定する部分に`success`を指定してください。
  - 非同期処理が完了すると、runAsyncは終了します。
  - 戻り値は、コールバック関数に渡された引数の配列になります。
- 非同期処理が失敗する可能性がある場合、失敗したときのコールバック関数を指定する部分に`error`を指定してください。
  - 非同期処理が失敗すると、例外が投げられます
  - 投げられる例外はErrorオブジェクトで、フィールドargsにコールバック関数に渡された引数の配列が格納されます。


## 例

Main
~~~JS
native setTimeout;
try {
    res=runAsync \(success,error) {
        if (rnd(3)>0) {
            setTimeout(\{
                success(10);
            },1000);            
        } else {
            setTimeout(\{
                error("Fail");
            },1000);
        }
    };
    print("Success");
    print(res[0]);
} catch (e) {
    print("Error");
    print(e.args[0]);
}
~~~

# Backlink

- [runPromiseメソッド](runPromise)
- [asyncResultメソッド](asyncResult)
- [動作モード](waitmode)
