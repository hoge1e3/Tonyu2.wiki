<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# file メソッド

ファイルシステム(FS)オブジェクトを取得します．
FSオブジェクトは，[ファイルシステム](fs)へのアクセスを提供します．

## 書式

~~~JS
file(path)
~~~

- *path*に，次のディレクトリからの相対パスを指定します．
  - 現在のプロジェクトディレクトリ/files
- ディレクトリを指定する場合，pathの末尾に必ず / をつけて下さい
- fileメソッドによって取得されたFSオブジェクトがアクセス可能な範囲は，このプロジェクトディレクトリとそのサブディレクトリ内のファイル・ディレクトリのみです．
- pathがすでにfileオブジェクトの場合，pathをそのまま返します．

FSオブジェクトには，次のメソッドが提供されます

- [text](FS.text)
- [appendText](FS.text)
- [obj](FS.obj)
- [each](FS.each)
- [listFiles](FS.listFiles)
- [recursive](FS.recursive)
- [rel](FS.rel)
- [exists](FS.exists)
- [isDir](FS.isDir)
- [rm](FS.rm)
- [path](FS.path)
- [name](FS.name)
- [endsWith](FS.endsWith)
- [copyFrom](FS.copyFrom)

# 例

- [ランキング](rank)



# Backlink

- [Panel.load メソッド](Panel.load)
- [Panel.save メソッド](Panel.save)
- [例外](exception)
- [Tonyu1 と Tonyu2 の違い](diffTonyu1)
- [FS.lines メソッド](FS.lines)
