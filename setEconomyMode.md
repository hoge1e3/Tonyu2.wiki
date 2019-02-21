[Boot](Boot)

# Boot.setEconomyMode メソッド

エコノミーモードの設定を行います．

エコノミーモードにすると，次の条件を満たしたときにフレームの描画を停止し，CPUの使用を抑制します．

- [update](update) / [updateEx](updateEx) メソッドによる待機状態になっているスレッドが１つもない
- 入力デバイス（マウス・タッチパネル）からの入力がない(TODO:キーボードからの入力)

## 書式

~~~
$Boot.setEconomyMode(options)
~~~
- options に`false` 相当の値を設定するとエコノミーモードはOFFになります．
- `true` 相当の値を設定するとエコノミーモードがONになります．オブジェクトを指定した場合，次のキーが意味をもちます．
  - manualDraw - trueにすると，入力デバイスからの入力があった場合に描画を自動的に行いません．描画するには[requestDrawFrame](requestDrawFrame)を呼び出してください．

## 例

[$InputDevice.on]($InputDevice.on) 参照
