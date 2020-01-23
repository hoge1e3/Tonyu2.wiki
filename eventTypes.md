<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor) - [on](on)

# Actorが処理できるイベントの種類一覧

##  "die"
- オブジェクトに[die](die)メソッドが呼ばれたときに発生します

Main
~~~JS
p=new Player;
p.on("die") \{
  print ("Player is dead!");
};
~~~

Player
~~~JS
x=100;y=100;
updateEx(60);
die();
~~~

##  "screenOut"
- オブジェクトが画面外に出たときに発生します
- 画面外から何ピクセル出たときにイベントが発生するか([screenOut](screenOut)の第1引数)をイベント引数として指定します。

Main
~~~JS
on("screenOut",0) \{
   die();
};
while(true) {
   x++;
   update();
}
~~~

##  "crashTo"

- オブジェクトが他のオブジェクトに衝突したときに発生します
- 衝突の対象となるオブジェクト([crashTo](crashTo)の第1引数)をイベント引数として指定します

## "touch"

- オブジェクトがマウスやタッチパネルでタッチされたときに発生します．
- [使用例](オブジェクトをドラッグする2)

#  新しいイベントの種類を作る
- 適当なイベントの名前を決めます。ここでは`"foo"`という名前のイベントを作るものとします。
- [on](on)メソッドまたは[waitEvent](waitEvent)メソッドの第1引数に`"foo"`を設定し、`"foo"`イベントが発生したときの動作を記述します。
- `"foo"`イベントを発生させたいときに、[sendEvent](sendEvent)を呼びます。第1引数に`"foo"`を設定します。

※[on](on)メソッドが呼び出された際に特別な処理をする（例：入力デバイスからの入力を受け付ける）場合、[registerEventHandler](registerEventHandler)メソッドを呼び出して下さい
