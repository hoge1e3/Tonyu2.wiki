<!-- Konbaatiddo from Tonyu2 non-md document -->

[file](file)

#  FS.text メソッド

ファイルに対して，文字列データを読み書きします．

## 読み出し

~~~JS
fs.text()
~~~

*fs* があらわすファイルの内容を文字列で返します．
- ファイルが存在しない場合，[例外](exception)が発生します．

## 書き込み

~~~JS
fs.text(t)
~~~

*fs* があらわすファイルに文字列*t* を書き込みます．
- ファイルが存在しない場合，ファイルが自動的に新規作成されます．
- ファイルが存在する場合，これまでのファイルの内容は削除され，新しく文字列が上書きされます．

## 例

~~~
fs=file("test.txt");
fs.text("Hello!!");//test.txtに保存
content=fs.text();//test.txtから読み出し
print(content);
~~~
