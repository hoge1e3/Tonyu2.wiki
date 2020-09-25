[api](api)
# GamePadクラス

ゲームパッド（コントローラ）の情報を取得するためのクラスです。

## メソッド

- get(no)
  - GamePadOneオブジェクトを返します
  - `no`何番目のゲームパッドの情報を取得するのかを指定します(0:１個目のゲームパッド、1:２個目、...)
- padsCount()
  - 現在接続中のゲームパッドの個数を返します
  - Tonyu2ダウンロード版やChrome系のブラウザでは、最大4つまでゲームパッドが認識されました。(2020年9月現在)
- getGamepads()
  - JavaScriptのGamePad APIのnavigator.getGamepads()の戻り値をそのまま返します

# GamePadOneクラス

ゲームパッド１個分の情報を取得するためのクラスです。

## メソッド

- isConnected()
  - ゲームパッドが接続されていれば`true`、未接続の場合`false`を返します
- getButtonCount()
  - ゲームパッドに搭載されているボタンの数を返します
- getButton(btnNo)
  - `btnNo`番のボタンが押されているかを返します
    - `btnNo` 0で最初のボタン
    - [getkey](getkey)と同じように、押され続けたフレーム数を返します
- getButtonValue(btnNo)
  - `btnNo`番のボタンが押された深さを返します
    - `btnNo` 0で最初のボタン
    - 0.0～1.0の値を返します
      - 0.0:押されてない、1.0:最も深く押された
      - アナログボタンの場合、0.0～1.0の間の値も返ります
      - デジタルボタン（普通のボタン）の場合、0または1のどちらかのみが返ります
- getAxisCount()
  - アナログスティックの軸がいくつあるかを返します
    - １つのアナログスティックがある場合、X軸,Y軸の２つの軸があるため2が返る
    - ２つのアナログスティックがある場合4が返る
- getAxis(btnNo)
  - アナログスティックの`btnNo`番の軸の傾きを返します
    - `btnNo` 0で最初の軸
      - １つ目アナログスティックのX軸は0、Y軸は1
      - ２つ目アナログスティックのX軸は2、Y軸は3
    - -1.0～1.0の値が返ります
    - 軸を傾けていない場合0.0付近の値が返ります
- getUp()
  - 方向キーが上を向いているかを返します
    - [getkey](getkey)と同じように、押され続けたフレーム数を返します
- getDown()
  - 方向キーが下を向いているかを返します
    - [getkey](getkey)と同じように、押され続けたフレーム数を返します
- getLeft()
  - 方向キーが左を向いているかを返します
    - [getkey](getkey)と同じように、押され続けたフレーム数を返します
- getRight()
  - 方向キーが右を向いているかを返します
    - [getkey](getkey)と同じように、押され続けたフレーム数を返します
- getPadId()
  - ゲームパッドの名前を返します
- getMapping()
  - "standard"なら標準ゲームパッド(Xbox, PS4などのコントローラ)、それ以外は""(空文字)
  - "standard"の場合、ボタン配置は下記URLのゲームパッド画像のようになります
    - https://w3c.github.io/gamepad/#remapping
- getPadNo()
  - このGamePadOneオブジェクトは、何個目のゲームパッドを見ているかを返します
- getPad()
  - GamePadで管理しているゲームパッドの情報を返します
- getGamePad()
  - GamePadオブジェクトを返します

例：

Tonyu2付属のサンプル「GamePad」に詳しい使い方があります。

例１：簡単な実装

Main.tonyu
~~~JS
x=100;y=100;
gamePad=$GamePad.get(0); // ゲームパッド0番を取得する
while(true){
    p=10;
    if(gamePad.getButton(0)) p=0; // 0番目のボタン
    if(gamePad.getButton(1)) p=4; // 1番目のボタン
    if(gamePad.getButton(2)) p=7; // 2番目のボタン
    if(gamePad.getButton(3)) p=2; // 3番目のボタン
    x+=gamePad.getAxis(0)*3; // X軸の傾き(-1.0～1.0)
    y+=gamePad.getAxis(1)*3; // Y軸の傾き(-1.0～1.0)
    update();
}
~~~

例２：２個のゲームパッドの情報を表示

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
