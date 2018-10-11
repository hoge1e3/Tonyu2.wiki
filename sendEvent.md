<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor) / [EventMod](EventMod)

#  sendEventメソッド

このオブジェクトにイベントを送ります

## 書式

~~~JS
sendEvent(イベント名,イベントオブジェクト)
~~~

- イベント名には、イベントの種類をあらわす文字列か、[EventHandler](EventHandler)クラスを継承したクラスの名前を指定します。
- イベントオブジェクトには、イベントの送付先（[on](on)メソッドまたは[waitEvent](waitEvent)メソッド）で受けとる値を指定します。

[イベントの種類一覧](eventTypes)

## 例

※[waitEvent](waitEvent)の例と組み合わせて使ってください。

Sender
~~~JS
receiver=new Receiver;
updateEx(60);
print ("fooイベントを送信します...");
receiver.sendEvent("foo","hello");
~~~




.

# Backlink

- [registerEventHandlerメソッド](registerEventHandler)
