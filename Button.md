<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Buttonクラス

ボタンを作成します。

## フィールド
- top
  - 上位置
- text
  - ボタンに書く文字
- left
  - 左位置（デフォルトは50）
- width
  - 幅(デフォルトは画面幅-100)
- height
  - 高さ（デフォルトは50)
- padding
  - 文字とボタン枠の間隔(デフォルトは5)
  - 文字の大きさはpaddingとheightから自動的に計算されます
- fillStyle
  - ボタンの塗りつぶし色（デフォルトはrgb(179,255,142)）
- strokeStyle
  - ボタンの枠色(デフォルトは黒）
- clickedStyle
  - ボタンをクリックしたときの枠色（デフォルトは白）
- onClick
  - クリック時の動作（[待機不能モード](waitmode)で実行）
- clicked
  - クリックされた瞬間は1、押し続けられている間は2以上、それ以外は0
- clickedEffect
  - クリックされているときの色（fillStyle, strokeStyleなど）をオブジェクトで指定します．
- key
  - 省略可．[getkey](getkey)と同じ方式でキーの名前を指定すると，指定されたキーが押されたときにもクリックされたと見なします．
- disabled
  - true相当の値にするとボタンが押せなくなります．
- disabledEffect
  - disabledがtrue相当の値のときの色（fillStyle, strokeStyleなど）をオブジェクトで指定します．

※ボタンが作成される[レイヤー](座標系とレイヤー)はデフォルトでは$frontLayerです．それ以外のレイヤーに配置するときは`layer`を指定してください．

※色には文字列または[Color](Color)オブジェクトを指定します．

## メソッド
- [Actor](Actor)で使えるメソッドが利用できます([die](die)など)

実例 - [ボタンを使う](ボタンを使う)

.

