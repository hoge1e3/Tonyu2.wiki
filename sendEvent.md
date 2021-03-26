<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor) / [EventMod](EventMod)

#  sendEventメソッド

このオブジェクトにイベントを送ります(fireEventも同じ動作です)

## 書式

~~~JS
sendEvent(イベント名,イベントオブジェクト)
~~~

- イベント名には、イベントの種類をあらわす文字列か、[EventHandler](EventHandler)クラスを継承したクラスの名前を指定します。
- イベントオブジェクトには、イベントの送付先（[on](on)メソッドまたは[waitEvent](waitEvent)メソッド）で受けとる値を指定します。

[イベントの種類一覧](eventTypes)

## 例
※[waitEvent](waitEvent)も参照してください．

Main
~~~JS
receiver=new Receiver;
updateEx(60);
print ("send foo event...");
receiver.sendEvent("foo","hello");
~~~

Receiver
~~~JS
e=waitEvent("foo");
print ("foo event received: " + e);
~~~

# Backlink

- [registerEventHandlerメソッド](registerEventHandler)
