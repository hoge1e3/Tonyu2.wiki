[BaseActor](BaseActor)

# drawLine

線を描画します．フレームが切り替わるごとに消去されるので，毎フレーム描画する必要があります．

## 書式

~~~JS
drawLine(x,y,tx,ty,col,zOrder)
~~~
- `x`, `y`  始点の座標
- `tx`, `ty`  終点の座標
- `col`  色を表す文字列または[Color](Color)オブジェクト
- `zOrder` 他のオブジェクトとの表示順．小さいほど手間に表示

