<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# T2MediaPlayerクラス

サウンドを再生するためのクラスです。
グローバル変数$soundに自動的に設定されます。

## サウンドの追加

メニューのウィンドウ→[音声リスト](sndres)から追加します。

## 対応している音声ファイル形式

- MP3 (.mp3)
  - よく使われている音声ファイルです。
  - ~~Chromiumベースのブラウザで再生不可なブラウザがあります。~~
    →2019/05/22現在、Chromiumバージョン76で再生できます。
  - Linuxでは再生できない場合があります。
  - ダウンロード版Tonyu2では再生できません。
- AAC (.mp4 .m4a)
  - MP3より新しい音声ファイルです。MP3より音質が良いです。
  - Chromiumベースのブラウザ、Linuxでは再生できない場合があります。
  - ダウンロード版Tonyu2では再生できません。
- Ogg Vorbis (.ogg)
  - MP3より音質が良いです。
  - iOS(iPhone, iPad, iPod)や、MacのSafari等では再生できません。
- MIDIファイル (.mid .midi)
  - 音の鳴らし方などの情報が入った楽譜のようなファイルです。Tonyu2では[PicoAudio.js](https://github.com/cagpie/PicoAudio.js)というライブラリを用いてピコピコ音で再生します。
  - ほとんどの環境で再生可能です。
- WAV (.wav)
  - 通常未圧縮のため音質劣化はありませんが、ファイルサイズが大きいです。
  - ほとんどの環境で再生可能です。
- mzoファイル (.mzo)
  - [M-Two](https://www.vector.co.jp/soft/win95/art/se065452.html?_ga=2.72529939.1075928444.1541730217-1742912908.1529549881) という音楽作成ソフトで作成されたオブジェクトファイルです．
  - [オンライン版](http://www.tonyu.jp/MezonetJS/)もあります．[使い方...](Mezonet)

※()内は対応している拡張子

## 各ブラウザ・デバイスで再生可能な音声ファイル形式

|   | Chrome | Chromium | Firefox | Edge | iOS | Linux | DL版Tonyu2（NW.js） | Internet Explorer |
----|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:
| MP3 | ○ | ○ | ○ | ○ | ○ | △ | × | × |
| AAC | ○ | × | ○ | ○ | ○ | △ | × | × |
| Ogg Vorbis | ○ | ○ | ○ | ○ | × | ○ | ○ | × |
| MIDIファイル | ○ | ○ | ○ | ○ | ○ | ○ | ○ | × |
| WAV | ○ | ○ | ○ | ○ | ○ | ○ | ○ | × |
| mzoファイル | ○ | ○ | ○ | ○ | ○ | ○ | ○ | × |

- MP3、AAC、Ogg Vorbis、WAVは、ブラウザのデコード機能に頼っているため、再生できるかはブラウザ・デバイスが対応しているか次第です。
- MIDI、mzoはTonyu2自身でデコードしているため、Web Audio APIに対応しているブラウザなら再生可能です。
- Internet ExplorerはWeb Audio APIに対応していないため、サウンドは再生できません。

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

## [T2MediaPlayerクラスの詳細→](T2MediaPlayer_detail)

.
