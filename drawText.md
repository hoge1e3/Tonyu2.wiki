[BaseActor](BaseActor)

# drawText


文字列を描画します．フレームが切り替わるごとに消去されるので，毎フレーム描画する必要があります．

## 書式

~~~JS
drawText(x,y,text,fillStyle,size,zOrder)
~~~
- `x`, `y`  描画位置
- `text`   描画する文字列
- `fillStyle`  色を表す文字列または[Color](Color)オブジェクト
- `size`  文字列の大きさ
- `zOrder` 他のオブジェクトとの表示順．小さいほど手間に表示

