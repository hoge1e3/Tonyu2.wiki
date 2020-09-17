[api](api)
# GamePadクラス

ゲームパッド（コントローラ）の情報を取得するためのクラスです。

## メソッド

- get(no)
  - GamePadOneクラスを返します
  - `no`何番目のゲームパッドの判定を行うのかを指定します(0:１個目のゲームパッド, 1:２個目, ...)
- getGamepads()
  - GamePad APIのnavigator.getGamepads()の戻り値をそのまま返します
- padsCount()
  - 現在接続中のゲームパッドの個数を返します

# GamePadOneクラス

ゲームパッド１個分の判定を行うためのクラスです。

- getGamePad()
- getPadNo()

- getPad()
- getPadId()
- isConnected()
- getMapping()
- getButton(btnNo)
- getButtonValue(btnNo)
- getButtonCount()
- getAxis(btnNo)
- getAxisCount()
- getUp()
- getDown()
- getLeft()
- getRight()

例：

Tonyu2付属のサンプル「GamePad」に詳しい使い方があります。

例１：

Main.tonyu
~~~JS
x=10;y=10;size=12;align="left";
gamePad1=new GPad{x:10,y:30,no:0};
gamePad2=new GPad{x:250,y:30,no:1};
while(true){
    if($GamePad.available){
        text="GamePadの個数 : "+$GamePad.padsCount();
    }else{
        text="このデバイス・ブラウザはGamepad APIに対応していません";
    }
    update();
}
~~~

GPad.tonyu
~~~JS
size=10;align="left";
gamePad=$GamePad.get(no); // ゲームパッド0番を取得する
while(true){
    connected=gamePad.isConnected(); // コントローラが接続されているかチェック
    if(connected){ // 接続されている
        text="id :"+gamePad.getPadId()+"\n"; // コントローラの識別名
        text+="mapping :"+gamePad.getMapping()+"\n"; // マッピング
        var buttonCnt=gamePad.getButtonCount(); // ボタン数
        for(var i=0;i<buttonCnt;i++){
            var b=gamePad.getButton(i); // ボタンを押した時間(フレーム単位)
            var v=gamePad.getButtonValue(i); // ボタンを押した深さ(0.0～1.0)
            text+="b["+i+"]:"+b+" v:"+v+"\n";
        }
        var axisCnt=gamePad.getAxisCount(); // 軸の数
        for(var i=0;i<axisCnt;i++){
            var a=gamePad.getAxis(i); // 軸の傾き(-1.0～1.0)
            text+="a["+i+"]:"+a+"\n";
        }
    }else{
        text="--";
    }
    update();
}
~~~
