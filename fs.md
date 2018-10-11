<!-- Konbaatiddo from Tonyu2 non-md document -->

[index](index)
# （ブラウザ版）ファイルシステム

- Tonyu2 は，WebブラウザのJavascriptだけで動作するように設計されています．
- プログラムなどを保存・読み出しするために，サーバとの通信は行わず，localStorage を用いています．
- localStorageでは，単純なキー/値の格納・読み出しの仕組みだけが提供されていますが，Tonyu2は，localStorage上でディレクトリ構造を再現するためのライブラリ( [fsjs](https://github.com/hoge1e3/fsjs) )を搭載しています．

# （ブラウザ版）注意点

プログラムがlocalStorageに保存されるため，他のPCや他のWebブラウザではプログラムは共有されません．

今のところ，他のWebブラウザ等とプログラムを送受信するには，
- [jsdo.itへのインポート・エクスポート](jsdoit)を用いる
- [ログイン](login)を行い，[ファイルの同期](sync)を行う

# （ダウンロード版）ファイルシステム

- ダウンロード版では、ローカルファイルを直接扱います
- プログラムはホームフォルダ（Tonyu2.exeのあるフォルダ）を基準に次の場所に保存されます
  - fs/Tonyu/Kernel : 標準ライブラリ
  - fs/Tonyu/Projects : プロジェクト




# Backlink

- [言語仕様](lang)
- [クラス定義](classDef)
- [file メソッド](file)
