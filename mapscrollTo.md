<!-- Konbaatiddo from Tonyu2 non-md document -->

[用途別リファレンス](用途別リファレンス)

# マップだけをスクロールさせる

- scrollTo(xの元の位置からの移動距離,yの元の位置からの移動距離);

Main.Tonyu
~~~JS
//事前にマップを作っておく
$map=new Map{row:20,col:40};
for(i=0;i<40;i++) {
    $map.set(i,0,$pat_mapchip+2);
    $map.set(i,12,$pat_mapchip+4);
}
i=0;
while(true){
    $map.scrollTo(i,0);
    i++;
    update();
}
~~~

- この例はマップだけがスクロールするので，ほかのオブジェクトはスクロールしません．
  - シューティングゲームなどの強制スクロールを実現するのに適しています．
- ほかのオブジェクトもあわせてスクロールさせる場合は[スクリーン全体をスクロール](ScreenscrollTo-実例) を参照してください．
