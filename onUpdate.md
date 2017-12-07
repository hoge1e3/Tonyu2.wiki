<!-- Konbaatiddo from Tonyu2 non-md document -->

[BaseActor](BaseActor)

# onUpdateメソッド

[update](update)、[updateEx](updateEx)が呼び出されたときにしたい処理をユーザが定義するメソッドです．

詳しい処理内容については[フレーム](frame)を参照してください．

# 書式

~~~JS
onUpdate();
~~~
※onUpdateは[update](update)メソッドから自動的に呼び出されます．ユーザが直接呼び出す必要はありません．

# 例1
~~~JS
function onUpdate(){
    print("onUpdate");
}
~~~
このように書くと、[update](update)の度に"onUpdate"という文字列がコンソールに表示されます．

[実例](onUpdate-実例)
