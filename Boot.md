<!-- Konbaatiddo from Tonyu2 non-md document -->

[api](api)

# Bootクラス

プログラム実行時に最初に起動するオブジェクトです．次のような動作（ブート）を実行時に自動的に行います．

- 画面の初期化
- マウス・タッチイベントの初期化
- [スレッド](thread)の初期化
- Mainクラス※のオブジェクトの配置
- メインループ
  - スレッドの実行
  - 描画
  - フレームレートに応じた待機

実行時に作成されたBootクラスのオブジェクトはグローバル変数`$Boot`に格納されます

※MainクラスとBootクラスの違い：Mainクラスはユーザが作成したクラスで，ブート中に作成されます．Bootクラスは[Kernelクラス（標準ライブラリ）](api)として定義されており，ブート全体をとりしきる役割があります．

## プロパティ

- [useRAF](useRAF)
- [autoReload](autoReload)

## メソッド
- [setFrameRate](setFrameRate)
- [on](Boot.on)
- [setEconomyMode](setEconomyMode)
- [requestDrawFrame](requestDrawFrame)
- getMeasuerdFps
- getMeasuerdRps

.

# Backlink

- [プロジェクト オプション](options)
- [Screenクラス](ScaledCanvas)
