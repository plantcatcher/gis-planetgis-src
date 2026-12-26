---
slug: mars-mola-dem-463m
title: NASA MGS MOLA 火星全球デジタル標高モデル（463m 解像度 DEM / GeoTIFF）
summary: NASA の火星全球探査機（MGS）に搭載された MOLA レーザー高度計が取得した火星全球デジタル標高モデル。赤道解像度は約 463 m/ピクセルで、全球の経緯度をカバーし、GeoTIFF 単一ファイル形式で火星基準面（areoid）に対する地形標高を収録しています。QGIS / ArcGIS / Python / Blender による火星地形の3次元可視化や研究用作図にそのまま利用できます。
date: 2026-09-16
category: Geographic Data
group: Geographic Data
region: Other
dataFormat: GeoTIFF
tags: 火星, MOLA, DEM, デジタル標高モデル, 地形, NASA, 惑星科学, 3次元可視化, リモートセンシング, 地理データ
access: gated
trigger: 火星MOLA
keywordAliases: 火星DEM, 火星高程, 火星地形
code: NSH-MARS-001
downloadType: baidu
download: https://pan.baidu.com/s/1ZowGzMq9YZYq3nxMAYcp5A?pwd=ya6f
panCode: ya6f
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: GeoTIFF（.tif 単一ファイル、ZIP圧縮パッケージ）
size: 1.17G
---

> 本データは NASA の火星全球探査機（Mars Global Surveyor, MGS）ミッションに搭載された**火星軌道レーザー高度計（MOLA, Mars Orbiter Laser Altimeter）**が取得した全球デジタル標高モデル（DEM）です。赤道解像度は約 **463 m/ピクセル**、全球（経度 −180°〜180°、緯度 −90°〜90°）をカバーし、**GeoTIFF** 単一ファイルとして提供されます。標高は火星基準面（areoid、平均半径 3,396,000 m）に対する地形の起伏で、単位はメートルです。圧縮パッケージ内は .tif ファイル1つのみで、外部投影ファイルはなく、ジオリファレンスは TIFF タグに埋め込まれています。

![Mars_3](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_3.jpg)

## データ内容

- **全局標高ラスター**：単一の GeoTIFF で、行列が火星全体を覆います。各ピクセルにその地点の地形標高（メートル）が記録され、地形陰影（ヒルシェード）、傾斜・斜面方位、流域網、クレーター地形解析に利用できます。
- **ジオリファレンス**：正距円筒図法（Plate Carrée / Equirectangular）の経緯度グリッドを採用し、座標の単位は度です。標高はメートル単位で、基準は火星の areoid（IAU 2000 平均半径 3,396,000 m）です。惑星データには通常標準の EPSG コードがないため、読み込み時は経緯度としてそのまま投影します。
- **ファイル規模**：単一の TIFF ファイルで、赤道解像度は約 463 m/ピクセルです。全球範囲のためデータ量が大きく、読み込む前にディスク空き容量とメモリを確認してください。

![Mars_1](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_1.jpg)

![Mars_2](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_2.jpg)

## 座標系と形式

データは正距円筒図法（経緯度直投影）のグリッドを使用し、1ピクセルの地上サイズは約 463 m（赤道付近）で、経緯度のステップは約 0.0036° に相当します。標高データの型は整数または浮動小数点（メートル単位）で、原点の基準は火星の areoid です。これは惑星データなので、**地球の CGCS2000 / WGS84 座標系を適用しないでください**。QGIS / ArcGIS で読み込む際は、必ず座標系を「未知 / カスタム経緯度」に設定し、ソフトウェアが地球の経緯度と誤認して地球のベースマップに誤って重ねるのを避けてください。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_d.jpg" alt="Mars_d" style="zoom:50%;" />

## 使い方

1. **QGIS / ArcGIS**：「ラスタレイヤを追加」で .tif を直接開き、ヒルシェードや再分類を行えば火星全体の地形を観察できます。一部のソフトでは低値が暗く表示されるため、必要に応じてカラーパレットを反転するか −1 を掛けて「高い所が明るい」という直感に合わせます。
2. **Python 空間処理**：`rasterio` / `GDAL` で読み込み、`numpy` で傾斜計算や断面抽出を行ったり、3次元レンダリング用のハイトマップ（heightmap）として直接書き出したりできます。
3. **3次元可視化**：Blender / Three.js / Unity のハイトマップとして火星地形メッシュを生成し、テクスチャを重ねて没入感のある惑星モデルにできます。
4. **WebGIS**：GDAL で COG / MBTiles に変換した後、MapLibre / Cesium で火星の3次元表示を作成できます。科学普及向けのインタラクティブ大画面に適しています。

## 使用上の注意

- データの著作権は NASA / USGS に帰属し、そのオープンアクセスとクレジット表示の要件に従います。通常は研究・教育目的で自由に利用できますが、公開利用時は出典を **NASA MGS MOLA DEM** と表示することを推奨します。
- 本データは科学観測製品であり公式の測量成果ではありません。高度計のノイズや極域の欠測があります。正式な成果に使う前に、元の PDS / MEAD ドキュメントの精度に関する記述を確認してください。
- 火星の地形には国境や行政界の問題はありませんが、科学普及・教育用の挿絵に使う場合は、地球の地図との混同を避ける表記にし、読者がこれは地球ではなく火星だと明確に分かるようにしてください。

## 適用シーン

惑星科学の教育と普及、火星地形の3次元モデリングとレンダリング、クレーターや河谷地形の研究、SF・教育向け可視化プロジェクト、プラネタリウムや展示のインタラクティブ大画面、子どもの天文入門など。

## 公式出典と拡張

本データセットは NASA Planetary Data System（PDS）と USGS Astrogeology 科学センターから公開されています。より高解像度（例：200 m や特定地域の DEM）、経緯度グリッド版、付属のカラー／陰影製品が必要な場合は、上記の公式チャネルで検索・入手してください。公開利用時はデータ出典の表示を推奨し、NASA / USGS のオープンデータ利用規約に従ってください。
