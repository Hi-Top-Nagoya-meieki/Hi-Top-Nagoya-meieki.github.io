// 外部リンク設定。URLの追加・変更はここを編集するだけでOK。
// videos / shorts の id は、YouTubeのURLの「watch?v=」または「shorts/」の後ろの11文字。
// footerText は、ページの一番下に出す名前。
const HITOP_LINKS = {
  life: {
    label: "ハイトップ ライフ",
    lifeNoteLinks: [
      { text: "note：ハイトップ ライフ", footerText: "ハイトップ ライフ note", url: "https://note.com/ushikawa440_id" }
    ],
    moneyNoteLinks: [
      { text: "note：ハイトップ マネー", footerText: "ハイトップ マネー note", url: "https://note.com/ushikawa4110_id" }
    ],
    moneyArticles: [
      { title: "高配当株になったフジクラ　住友電工と並べてみました", url: "https://note.com/ushikawa4110_id/n/n2270ec219c18", img: "assets/img/note-money-1.jpg" },
      { title: "JT株を半分売却しました　ロシア事業の連結除外と、その後の投資先", url: "https://note.com/ushikawa4110_id/n/n3b1cf2039b7d", img: "assets/img/note-money-2.jpg" },
      { title: "配当生活を直撃！JTのロシア事業「一時管理」", url: "https://note.com/ushikawa4110_id/n/n320896ef62fc", img: "assets/img/note-money-3.jpg" }
    ],
    lifeArticles: [
      { title: "セミリタイアを歩く　定年後、やりたいことがない？　なら「とりあえず学ぶ」から始めよう", url: "https://note.com/ushikawa440_id/n/n0b7f7baaddab", img: "assets/img/note-life-1.jpg" },
      { title: "京都ではなく犬山の「もみじでら」寂光院へ", url: "https://note.com/ushikawa440_id/n/n4dd5e50113de", img: "assets/img/note-life-2.jpg" },
      { title: "介護費用はいくら見込む？退職前に知っておきたい介護保険の話", url: "https://note.com/ushikawa440_id/n/nbd8805f315c9", img: "assets/img/note-life-3.jpg" }
    ],
    channelLinks: [
      { text: "YouTubeチャンネル", url: "https://www.youtube.com/@HiTopLife" }
    ],
    shortsLinks: [
      { text: "ショート一覧", url: "https://www.youtube.com/@HiTopLife/shorts" }
    ],
    videos: [
      { id: "CCV3wO18wJ0", title: "日本の古都の静けさ　奈良・吉野の旅" },
      { id: "EPJ5WnpnGZE", title: "犬山城" },
      { id: "CXmGNwqu39M", title: "UR 賃貸の選び方" }
    ],
    shorts: [
      { id: "5e0GnI6cvyw", title: "諸国漫遊　シーズンオフに訪れた京都・清水寺" },
      { id: "ilmTiSNTgds", title: "愛知県豊川稲荷　72年ぶり秘仏御開帳" }
    ]
  },
  nature: {
    label: "ハイトップ ネイチャー",
    channelLinks: [
      { text: "YouTubeチャンネル", url: "https://www.youtube.com/@HiTopNature" }
    ],
    shortsLinks: [
      { text: "ショート一覧", url: "https://www.youtube.com/@HiTopNature/shorts" }
    ],
    videos: [
      { id: "EabV-LeA3E8", title: "晩秋の栂池自然園と白馬三山" },
      { id: "YPXOpRPL3Sk", title: "北海道202607 1" },
      { id: "NEC7-nI0w1M", title: "2026花桃の里" }
    ],
    shorts: [
      { id: "9FRML5f0f6M", title: "Kintaro's Healthy Diet" },
      { id: "xV75qJ1hx5A", title: "ノールックタッチもできるのか！キンタロウ　すごいやん！！" },
      { id: "_u2ZCsSmdnI", title: "ネネとアイの絆" },
      { id: "1i6G2RJHzF8", title: "【必見】シャバーニ　天空のドラミング" }
    ],
    suzuriProducts: [
      { type: "ポーチ付 ポケッタブルトート(M)", title: "白馬三山トートバッグ", url: "https://suzuri.jp/Hi-Top/21211072/tradeworks-pouch-pocketable-tote-m-for-shop/m/white", img: "assets/img/suzuri-1.png" },
      { type: "アクリルキーホルダー", title: "どっしりと構えた瑞風のキーホルダー", url: "https://suzuri.jp/Hi-Top/21081987/acrylic-keychain/50x50mm/clear", img: "assets/img/suzuri-2.png" },
      { type: "卓上カレンダー", title: "光をめぐる 日本の四季 2027 ―透明水彩で綴る12の風景―", url: "https://suzuri.jp/Hi-Top/21001125/desk-calendar/2027/white", img: "assets/img/suzuri-3.png" },
      { type: "卓上カレンダー", title: "2027年鉄道カレンダー", url: "https://suzuri.jp/Hi-Top/21081974/desk-calendar/2027/white", img: "assets/img/suzuri-4.png" }
    ],
    zazzleProducts: [
      { type: "カレンダー", title: "2027 Japanese Watercolor Landscape Calendar\n2027年 日本の風景 水彩画カレンダー", url: "https://www.zazzle.co.jp/2027_japanese_watercolor_landscape_calendar_four_%e3%82%ab%e3%83%ac%e3%83%b3%e3%83%80%e3%83%bc-256405153217217616", img: "assets/img/zazzle-1.png" }
    ],
    suzuriLinks: [
      { text: "SUZURI", url: "https://suzuri.jp/Hi-Top/" }
    ],
    zazzleLinks: [
      { text: "Zazzle", url: "https://www.zazzle.co.jp/store/hitopjapan" }
    ]
  }
};
