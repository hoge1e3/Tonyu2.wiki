<!-- Konbaatiddo from Tonyu2 non-md document -->

[用途別リファレンス](用途別リファレンス)

# onUpdate - 例

- [onUpdate](onUpdate)()は[update](update)または[updateEx](updateEx)が呼び出されたときにしたい処理をユーザが定義するメソッドです。

Chara1
~~~JS
x=100;
y=100;
while(true){
    update();
}
function onUpdate(){
    // updateが呼ばれるたびに実行される
    x++;
}

~~~
