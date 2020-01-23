<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# parallelメソッド

新しく[スレッド](thread)を起動し、並行処理を行います

## 書式

~~~JS
parallel(methodName, args...)
~~~
- methodName に、新しいスレッドが実行するメソッド名を指定します。指定されるメソッドは[待機可能メソッド](waitmode)である必要があります。
- args （省略可）に、メソッドに渡す引数を指定します


##  戻り値

生成された[スレッド](thread)

## 補足

- parallelメソッドで指定されたメソッドは[待機可能モード](waitmode)で実行されます。
- parallelメソッド自身は[待機不能モード](waitmode)であっても呼び出すことができます。

~~~JS
// objオブジェクトのfooメソッドを待機可能モードで実行
// このプログラム自身は待機不能モードでもOK
obj.parallel("foo");
~~~

##  例

Char
~~~JS
x=100;y=100;
// go, scale, shot の各メソッドを並行に実行
parallel("go",3);
parallel("scale",0.1);
parallel("shot");
\go(speed) {
    while(true) {
        print("Go Left");
        while(x<300) {
            x+=speed;
            update();
        }
        print("Go Right");
        while(x>100) {
            x-=speed;
            update();
        }
    }
}
\scale(speed) {
    var i;
    while(true) {
        print("Bigger");
        for (i=0;i<17;i++) {
            scaleX+=speed;
            update();
        }
        print("Smaller");
        for (i=0;i<17;i++) {
            scaleX-=speed;
            update();
        }
    }
}
\shot() {
    var i;
    while(true) {
        for (i=0;i<3;i++) {
            print("Shot");
            new Bullet{x,y};
            updateEx(10);
        }
        updateEx(30);
    }
}
~~~

Bullet
~~~JS
while(y<$screenHeight) {
    y+=10;
    update();
}
die();
~~~

- [往復＋拡大縮小＋弾発射](http://tonyuexe.appspot.com/exe/hoge1e4/ParaTest)
  - [ソース](http://tonyuexe.appspot.com/exe/hoge1e4/ParaTest/view-source)

## 参考

- [ボタンが押されたとき，複数フレームにまたがる動作を行なう](ボタンが押されたとき，複数フレームにまたがる動作を行なう)
- [キャラクターを歩いているように見せる](キャラクターを歩いているように見せる)
