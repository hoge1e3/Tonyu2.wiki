<!-- Konbaatiddo from Tonyu2 non-md document -->

[registerEventHandler](registerEventHandler) / [EventMod](EventMod)

# EventHandlerクラス

Tonyu外部からの（JavaScript関連の）イベントに対応するイベントハンドラを自作する場合に、このクラスを継承してください。

## フィールド

- target
  - このイベントハンドラが処理するイベントの送付先となるオブジェクトです。
  - [registerEventHandler](registerEventHandler)メソッドが呼び出されたオブジェクトを指します。

## メソッド

継承したクラスは，newListenerメソッドをオーバーライドしてください．

## newListenerメソッドの仕様

- `target`で示さるオブジェクトに [on](on)(`eventType`,...) または [waitEvent](waitEvent)(`eventType`,...)が呼び出された時に呼び出されます。
  - ここで登場する、`eventType`は[registerEventHandler](registerEventHandler)でこのイベントハンドラを登録したときの第一引数を指します
- onが呼び出された場合、onに渡された引数の第２引数以降が引数に渡されます
- waitEventが呼び出された場合、waitEventに渡された引数の第２引数以降に、関数オブジェクトを１つ加えたものが引数に渡されます。この関数オブジェクトは、waitEventを呼び出した側に処理を再開させる際に呼び出してください。この呼出の第1引数がwaitEventの戻り値になります。
- 戻り値には、オブジェクトを返してください。これをlistenerオブジェクトと呼びます．

## listenerオブジェクトの仕様

次の属性に関数を指定できます．
- action
  - sentEvent/ fireEvent によってイベントが発生したときの処理を記述します．通常は，newListenerの最後の引数を渡してください．下の例のように，sendEvent/ fireEvent が呼び出されない場合は省略可能です．
- dispose
  - このonの呼出によって設定されたイベント処理を無効にする処理を記述します。
  - １つのオブジェクトを引数に渡して呼ばれます．オブジェクトには次の属性を含みます
     - `listener` listenerオブジェクト
     - `last` このdisposeの呼び出しをもってすべてのイベント処理が削除される場合はtrue

# 例

IntervalEventHandler
~~~JS
extends EventHandler;
native setInterval;
native clearInterval;

\newListener(d, f) {
    var t=setInterval(f, d);
    return {
        dispose: \{
            clearInterval(t);
        }
    };
}
~~~

MyActor
~~~JS
registerEventHandler("intervalMsec", new IntervalEventHandler);
on("intervalMsec",500) \{
    x+=10;
};
~~~

.

# Backlink

- [標準クラス](api)
