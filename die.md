<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# dieメソッド

オブジェクトを画面から消去し，そのオブジェクトが行っている処理を中断します※

## 書式

~~~JS
die();
~~~

## 使用例

- [敵に当たったらプレイヤーを消す](当たり判定で敵に当たったらプレイヤーを消す)
- [当たったオブジェクトを消す](当たり判定で当たったオブジェクトを消す)

## ※注意
dieが呼び出されたあと，次の待機系メソッドが実行されるまでは処理が継続されます．例えば次のプログラムにおいては，★の処理は実行されます．

~~~JS
die();
print("DEAD");//★
update();//ここで処理が終了
print("This is never shown.");
~~~

# Backlink

- [Buttonクラス](Button)
- [オブジェクトを消す](オブジェクトを消す)
- [Actorが処理できるイベントの種類一覧](eventTypes)
- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [自分自身を消す](自分自身を消す)
- [isDeadメソッド](isDead)
- [playメソッド](play)
- [オブジェクトプール](オブジェクトプール)
- [TQuery.dieメソッド](TQuery.die)
- [hideメソッド](hide)
- [TQuery.alive メソッド](TQuery.alive)
