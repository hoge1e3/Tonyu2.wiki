<!-- Konbaatiddo from Tonyu2 non-md document -->

[用途別リファレンス](用途別リファレンス)

Chara1
~~~JS
x=100;
y=100;
while(true){
    update();
}


function onUpdate(){
    x++;
}

~~~

[onUpdate](onUpdate)()は[update](update)・[updateEx](updateEx)が呼び出されたときにしたい処理をユーザが定義するメソッド。
- 上の命令はupdate();が呼びたされるたびにxを加算しオブジェクトが右に動きます。
