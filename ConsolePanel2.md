[print](print)文による画面への文字出力について，機能拡張を行ったものです．
文字の表示位置指定や色の変更，表示済の文字の取得が可能です．

print文で出力した文字列をConsolePanel2に表示したい場合，次のようにしてからprintを行います．
~~~
$consolePanel=new ConsolePanel2;
~~~

## メソッド
これらのメソッドは，$consolePanel.メソッド名(引数...)のように使います．

- locate(x,y) 文字列の表示位置をx列y行目に設定します．
- color(fg,bg) 表示色(fg:文字色，bg:背景色)を指定します．
   - fg,bgは文字列か[Color](Color)オブジェクト．bgは省略可能．
- print(...args) 文字列，または値を表示して改行します．
- puts(str) 文字列を表示し，改行しません．


## 使用例

~~~
for (let i=0;i<25;i++) {
    $consolePanel.locate(rnd(40),rnd(25));
    $consolePanel.color("white", new Color(rnd(128),rnd(128),rnd(128)));
    print("TESTです．");
    update();
}
~~~

## $consolePanel以外のConsolePanel2オブジェクトの作成

既存のコンソール(print文で表示される領域）とは独立したConsolePanel2オブジェクトも作成可能です．
コンストラクタには次のパラメータを渡すことができます．

[Panel](Panel)オブジェクトの引数と同じものを

