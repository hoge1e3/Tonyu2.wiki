<!-- Konbaatiddo from Tonyu2 non-md document -->

[file](file)

# FS.listFiles メソッド

ディレクトリ直下のすべてのファイルを返します．

## 書式

~~~JS
fs.listFiles()
~~~

*fs*があらわすディレクトリ直下のすべてのファイルまたはディレクトリを，fileオブジェクトの配列で返します．


## 例
~~~JS
dir=file("data/");
for (let n of dir.listFiles()) {
    print(n.name());
}
~~~


