<!-- Konbaatiddo from Tonyu2 non-md document -->

[Boot](Boot)
# setFrameRateメソッド

FPSを変更します．初期状態ではFPS=30です．

## 書式

~~~JS
setFrameRate(fps,frameSkipMax)
~~~

- fps
  - ゲームのFPSを渡します
- frameSkipMax
  - 処理落ちした場合にスキップするフレーム数の最大値を渡します（何も渡さない場合は5になります）
  - 1を渡すとフレームスキップが無効、2を渡すと1フレーム分スキップ、3を渡すと2フレーム分スキップ、…と実際には「1度に最大何フレーム進めるか」の指定をします。

※[useRAF](useRAF)が`true`の場合、次の点に注意してください
- fpsの最大値は「モニタのリフレッシュレート×frameSkipMax」に制限されます（60ヘルツでframeSkipMax=5の場合、FPSは最大300までとなる）


# 例

~~~JS
$Boot.setFrameRate(60);
// FPSを60に設定します
~~~

# Backlink

- [フレーム数から経過時間を計算する](フレーム数を計り、そこから時間を計算する)
- [$defaultFPS]($defaultFPS)
- [フレーム](frame)
- [時間を計る](時間を計る)
