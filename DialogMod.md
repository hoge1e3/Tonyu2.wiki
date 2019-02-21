[api](api)

# DialogMod モジュール

キーボードから文字列の入力を行うためのメソッドを提供します。これらのメソッドは[待機可能モード](waitMode)で呼び出すと、入力が終わるまで処理を中断します。

- `alert(mesg)`
  - メッセージダイアログに`mesg`を表示します．
- `confirm(mesg)`
  - OK または キャンセル を選択するダイアログを表示します．OKが押されたらtrueを返します．
- `prompt(mesg,val,geom)`
  - 文字列を入力するダイアログを表示します．
  - `mesg`に入力を促すメッセージ，`val`に入力欄に最初から入っている値，`geom`に`{left: ,top: ,width: height:}`を指定し，位置やサイズを指定します．（いずれも省略可能）
- `promptNumber(mesg,val,geom)`
  - 数値を入力するダイアログを表示します．使い方はpromptと同じです
- `waitInput(title,mesg,val,geom)`
  - 文字列を入力するダイアログを表示します．Tonyu1の同命令と同じ働きがあります．
  - `title`にダイアログのタイトル，`mesg`に入力を促すメッセージ，`val`に入力欄に最初から入っている値，`geom`に`{left: ,top: ,width: height:}`を指定し，位置やサイズを指定します．（いずれも省略可能）

# Backlink

- [$InputBoxオブジェクト]($InputBox)
- [$InputBox.open]($InputBox.open)
