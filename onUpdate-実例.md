<!-- Konbaatiddo from Tonyu2 non-md document -->

[用途別リファレンス](用途別リファレンス)

# onUpdate

- [onUpdate](onUpdate)()は[update](update)または[updateEx](updateEx)が呼び出されたときにしたい処理をユーザが定義するメソッドです。

Chara1
~~~JS
x=100;
y=100;
while(x<200){
    x++;
    update();
}
while(y<200){
    y++;
    update();
}
function onUpdate(){
    // updateが呼ばれるたびに実行される
    rotation++;
}
~~~
