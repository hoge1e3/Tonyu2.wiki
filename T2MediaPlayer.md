<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# T2MediaPlayerクラス

サウンドを再生するためのクラスです。
グローバル変数$soundに自動的に設定されます。

## サウンドの追加

メニューのウィンドウ→[音声リスト](sndres)から追加します。

## 対応している音声ファイル形式

Tonyu2では以下の音声ファイルに対応しています。

ただし、ブラウザやデバイスによっては、再生できないファイル形式があります。

どの音声ファイル形式を使うかに注意してください。

→[ブラウザの音声ファイル対応状況](ブラウザの音声ファイル対応状況)

- MP3 (.mp3)
- AAC (.mp4 .m4a)
- Ogg Vorbis (.ogg)
- FLAC (.flac .fla)
- WAV (.wav)
- MIDIファイル (.mid .midi)
- mzoファイル (.mzo)
  - [M-Two](https://www.vector.co.jp/soft/win95/art/se065452.html?_ga=2.72529939.1075928444.1541730217-1742912908.1529549881) という音楽作成ソフトで作成されたオブジェクトファイルです．
  - [オンライン版](http://www.tonyu.jp/MezonetJS/)もあります．[使い方...](Mezonet)

## フィールド

- available
  - サウンドが鳴らせる環境であれば`true`を返します
- mute
  - `true`に設定すると、playSEとplayBGM、resumeBGMを無効にします

## メソッド

- [playSE](T2MediaPlayer.playSE)
  - SE(効果音)を再生します
- [playBGM](T2MediaPlayer.playBGM)
  - BGM(背景音)を再生します
- [stopBGM](T2MediaPlayer.stopBGM)
  - BGMを停止します
- [pauseBGM](T2MediaPlayer.pauseBGM)
  - BGMを一時停止します
- [resumeBGM](T2MediaPlayer.resumeBGM)
  - 一時停止したBGMを再び再生します
- stopAllSE
  - 現在鳴っている効果音をすべて停止します
- setBGMVolume(vol)
  - BGMの音量を設定します。範囲(0-128-∞)
    - 0：消音
    - 128：もとの音量(100%)
    - 128より大きい：100%より大きい音量
- setBGMTempo(tempo)
  - BGMの再生速度を設定します。1がもとの速さです
- getBGMCurrentTime()
  - 再生中のBGMの現在再生位置を取得します（単位：秒）
- getBGMLength()
  - 再生中のBGMの長さを取得します（単位：秒）
- getPlayingBGMName()
  - 再生中のBGMの名前を取得します（"$se_bgm1"のように文字列が返ります）
- getCurrentTime()
  - T2MediaPlayerが生成されてからの時間を返します（単位：秒）．なお，再度実行された場合でもリセットされないことがあります．
- beep{vol: freq: duration: }
  - ビープ音を鳴らします．vol=音量0-128，freq=周波数(Hz)，duration=鳴らす時間(秒)
    - durationを省略するとずっと鳴らします．
    - freqの代わりにscaleを使用可能です．scaleは0から95の整数値で，音階を表します．0がド，1がド#....10がラ#，11がシで，8オクターブ分あります．
  - 戻り値の[Beep](Beep)オブジェクトを使用すると，鳴らした後に周波数や音量を変更できます．
    - 後述のon("interval")イベントの中で変更すると，比較的正確なタイミングで変更ができます．
- on("interval")
  - 1/60秒おきに発生するイベントです．AudioContextの時間を使用して，メインの処理の影響を受けにくく，比較的正確なタイミングで処理を行います．

## [T2MediaPlayerクラスの詳細→](T2MediaPlayer_detail)

.

# Backlink

- [$customLoading]($customLoading)
