<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# printメソッド

[コンソール](console)と画面に値を表示します．

## 書式

~~~JS
print(value1,value2...);
~~~
value（複数指定可）の値をコンソールに表示します．

# $printColor/$printSize

- $printColor: コンソールに表示する文字色を指定します．
  - 文字色をあらわす文字列（HTMLの色指定方法に準ずる）を指定します．
  - 初期値はnullです．nullの場合、[$Screen](ScaledCanvas)の背景色によって自動的に文字色を白色または黒色にします.
- $printSize: コンソールに表示する際の文字サイズを指定します. 初期値は20です

Main
~~~JS
$printColor="#0f0";
$printSize=30;
print("文字色：緑、文字サイズ：30");
~~~

- 表示位置を設定したり，色を指定したり，すでにコンソールに表示した文字を取得したい場合は，[ConsolePanel2](ConsolePanel2)を使います．

# Backlink

- [文字をコンソールに表示する](文字を画面下部に表示する)
- [標準クラス](api)
