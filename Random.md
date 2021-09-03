[api](api)

# Randomクラス

種（乱数系列）を設定して乱数を生成します。生成アルゴリズムにXorshiftを利用しています。

## コンストラクタ

~~~
new Random(seed)
~~~

`seed`には種をあらわす整数を指定します。省略すると現在時刻をもとに種を指定します。

## メソッド

- `next01()`  
  - 0から1までの実数乱数を返します。
- `nextInt(min,max)`
  - `min`以上`max`未満の整数乱数を返します。

## 例

~~~
r=new Random(5);
for (var i=0; i<10; i++) {
    print(r.nextInt(0,100));
}
~~~
