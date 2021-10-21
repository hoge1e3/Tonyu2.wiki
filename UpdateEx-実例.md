<!-- Konbaatiddo from Tonyu2 non-md document -->

[用途別リファレンス](用途別リファレンス)

Chara1
~~~JS
x=100;
y=100;

p=$pat_neko+0;

while(true){
    p++;
    updateEx(10);//ここで10フレーム待つ
    p++;
    updateEx(10);//ここで10フレーム待つ
    p=p-2;
}
~~~

オブジェクトの画像の値を変化させることでそれが画面にも反映されます。
- [updateEx](updateEx)()は[update](update)メソッドを複数フレーム行う命令で、上の例だと10フレーム分動作を停止させます。
- この命令を使うことで、アニメーションなどを自然に見えるようにすることができます。

# ライブデモ

- [39. アニメーションを滑らかに見せる（例示）](https://run.tonyu.jp/?18j5000/f0c9f982)

- [40. オブジェクトを点滅しているように見せる（練習問題）](https://run.tonyu.jp/?18j5000/386fcd63)