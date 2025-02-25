<!-- Konbaatiddo from Tonyu2 non-md document -->

[index](index)

# 標準クラス

Tonyu2で標準で使えるクラス群（Kernelクラス）です．

※ほとんどのオブジェクトは、[BaseActor](BaseActor)に定義されている命令を利用できます。

## 基本クラス
- [Actor](Actor)
- [Actor3D](Actor3D)
- [BaseActor](BaseActor)
- [Boot](Boot)

## 物理運動
- [BodyActor](BodyActor)

## グラフィックス

- [Map](Map)
- [Map2](Map2)
- [Screen](Screen)
- [Camera3D](Camera3D)
- [Sprites](Sprites)
- [Panel](Panel)
- [Color](Color)
- [FadeEffect](FadeEffect)
- [GIFWriter](GIFWriter)
- [ActorSprite](ActorSprite)

## ユーザインタフェース
- [Button](Button)
- [Label](Label)
- [Pad](Pad)
- [APad](APad)
- [$InputBox]($InputBox)
- [DialogMod](DialogMod)
- [HTMLUI](HTMLUI)
- [ConsolePanel2](ConsolePanel2)

## サウンド
- [T2MediaPlayer](T2MediaPlayer)
- [Beep](Beep)
## イベント
- [EventHandler](EventHandler)
- [EventMod](EventMod)

## ユーティリティ
- [TQuery](TQuery)
- [MathMod](MathMod)
- [Vec3](Vec3)
- [Matrix](Matrix)
- [Random](Random)
- [ArgParser](ArgParser)

# 通信

- [WebSocket](WebSocket)

## [Tonyu1互換クラス](t1compats)

- [PlainChar](PlainChar)
- [SpriteChar](SpriteChar)
- [DxChar](DxChar)
- [TextChar](TextChar)
- [SecretChar](SecretChar)
- [T1Map](T1Map)
- [T1Page](T1Page)
- [MediaPlayer](MediaPlayer)

# グローバル変数

- [$Boot](Boot)
- [$Screen](Screen)
- [$camera3D](Camera3D)
- [$mouseX,$mouseY]($mouseX,$mouseY)
- [$touches]($touches)
- [$screenWidth,$screenHeight]($screenWidth,$screenHeight)
- [$sound](T2MediaPlayer)
- [$WebPage]($WebPage)
- [$Navigator]($Navigator)
- [$imageList]($imageList)
- [$defaultFPS]($defaultFPS)
- [$customLoading]($customLoading)
- [$soundLoadAndDecode]($soundLoadAndDecode)
- [$InputDevice]($InputDevice)
- [$GamePad](GamePad)
- [printに関する変数](print)
- [無限ループストップに関する設定](limitations)
- JavaScriptの標準オブジェクトへのショートカット： `$Math` , `$JSON`

標準クラスの具体的な使い方は、[用途別リファレンス](用途別リファレンス)を参照してください。

# Backlink

- [チュートリアル](チュートリアル)
- [Home](Home)
- [クラス定義](classDef)
- [カーネル](kernel)
- [座標系とレイヤー](座標系とレイヤー)
- [TouchFingerオブジェクト](TouchFinger)
- [グローバル変数とオブジェクト変数](グローバル変数)
