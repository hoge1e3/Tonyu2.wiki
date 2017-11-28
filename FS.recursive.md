<!-- Konbaatiddo from Tonyu2 non-md document -->

[file](file)

# FS.recursiveメソッド

ディレクトリとそのサブディレクトリ内にあるすべてのファイルに対して処理を行います．

## 書式

~~~JS
fs.recursive(func)
~~~

*fs*があらわすディレクトリ内とそのサブディレクトリ内にあるすべてのファイルに対して，*func*を実行します．*func*の第１引数に各ファイルのFSオブジェクトが渡されます．（ディレクトリに対しては*func*を実行しません）

