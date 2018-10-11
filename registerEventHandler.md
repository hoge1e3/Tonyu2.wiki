<!-- Konbaatiddo from Tonyu2 non-md document -->

[EventMod](EventMod)

# registerEventHandlerメソッド

このオブジェクトにイベントハンドラを登録します

## 書式

~~~JS
registerEventHandler(eventType, handler)
~~~

- eventType
  - イベントの種類を表す文字列（[on](on)や[sendEvent](sendEvent)の第一引数に指定される値）を指定します
- handler
  - このイベントを処理するための[EventHandler](EventHandler)クラスを継承したオブジェクトを指定します
  - handler.target がこのオブジェクト自身を指します



# Backlink

- [BaseActor](BaseActor)
- [Actorが処理できるイベントの種類一覧](eventTypes)
