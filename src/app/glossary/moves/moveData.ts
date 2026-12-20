export interface MoveImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface MoveTerm {
  id: string;
  name: string;
  kana: string;
  description: string;
  images?: MoveImage[];
}

export const moveTable: MoveTerm[] = [
  {
    id: "flagging",
    name: "フラッギング",
    kana: "ふらっぎんぐ",
    description: "片足をホールドに乗せず反対側に伸ばし、バランスを取るムーブ。",
    images: [
      {
        src: "/images/move/flagging/flagging-1.png",
        alt: "黄色いホールドを右手で掴み、片足をホールドに乗せずに横へ伸ばしてバランスを取るクライマー",
        width: 300,
        height: 225,
      },
    ],
  },
  {
    id: "diagonal",
    name: "ダイアゴナル",
    kana: "だいあごなる",
    description: "対角線上の手足(右手と左足など)に重心を置いて体を安定させる基本姿勢。",
    images: [
      {
        src: "/images/move/diagonal/diagonal-1.png",
        alt: "右手で上の緑のホールドを掴み、左足を対角線上の緑のホールドに乗せて体を安定させるクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
  {
    id: "heel-hook",
    name: "ヒール(ヒールフック)",
    kana: "ひーるふっく",
    description: "かかとをホールドに引っ掛けて体を引きつけたり、回転を抑えたりするムーブ。",
    images: [
      {
        src: "/images/move/heel-hook/heel-hook-1.png",
        alt: "赤いホールドにかかとを掛けて体を引きつけるクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
  {
    id: "toe-hook",
    name: "トゥー(トゥフック)",
    kana: "とぅふっく",
    description: "つま先の甲側をホールドに引っ掛けて体の振られを抑えるムーブ。",
    images: [
      {
        src: "/images/move/toe-hook/toe-hook-1.png",
        alt: "赤いホールドにつま先の甲側を引っ掛けて体を支えるクライマーと、その足元の拡大図",
        width: 300,
        height: 225,
      },
    ],
  },
  {
    id: "match",
    name: "マッチ",
    kana: "まっち",
    description: "同じホールドに両手で掴むこと。",
    images: [
      {
        src: "/images/move/match/match-1.png",
        alt: "赤い大きなホールドを両手で掴むクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
  {
    id: "kyon",
    name: "キョン",
    kana: "きょん",
    description: "足を突っ張るように使い、体を押し出す動き。主にカチや壁の隅で使う。",
    images: [
      {
        src: "/images/move/drop-knee/drop-knee-1.png",
        alt: "赤いホールドに乗せた足の膝を内側に倒し込み、体を壁に引き寄せるクライマー",
        width: 300,
        height: 225,
      },
    ],
  },
  {
    id: "lunge",
    name: "ランジ",
    kana: "らんじ",
    description: "大きく跳んで遠いホールドを取りにいくダイナミックなムーブ。",
    images: [
      {
        src: "/images/move/dyno/dyno-1.png",
        alt: "壁から両足が離れて宙に浮いた状態で、上の赤いホールドを両手で掴むクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
  {
    id: "deadpoint",
    name: "デッドポイント",
    kana: "でっどぽいんと",
    description: "体が最も高く上がり静止に近づく一瞬を狙ってホールドを取る動き。",
    images: [
      {
        src: "/images/move/deadpoint/deadpoint-1.png",
        alt: "左手と両足で壁に残ったまま、右手を伸ばして上の赤いホールドを捉えるクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
  {
    id: "smearing",
    name: "スメアリング",
    kana: "すめありんぐ",
    description: "ホールドではなく壁面に足裏全体を押し当てて摩擦で立ち込む足使い。",
    images: [
      {
        src: "/images/move/smearing/smearing-1.png",
        alt: "ホールドのない壁面に右足の裏を押し当て、摩擦で体を支えながら上の青いホールドを掴むクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
  {
    id: "gaston",
    name: "ガストン",
    kana: "がすとん",
    description: "縦向きのホールドを、肘を外側に張って押すように引く持ち方。",
  },
  {
    id: "undercling",
    name: "アンダークリング",
    kana: "あんだーくりんぐ",
    description: "下向きのホールドを下から持ち、足を高く上げるために使う持ち方。通称「アンダー」と呼ばれる。",
    images: [
      {
        src: "/images/move/undercling/undercling-1.png",
        alt: "下向きの赤いホールドを両手で下から持ち、足を高く上げて壁に体を寄せるクライマー",
        width: 360,
        height: 271,
      },
    ],
  },
  {
    id: "mantle",
    name: "マントル",
    kana: "まんとる",
    description: "ホールドや棚に手を乗せて体を押し上げ、腕立てのように乗り込む動き。",
    images: [
      {
        src: "/images/move/mantle/mantle-1.png",
        alt: "赤いボリュームの上に両手をついて体を押し上げ、足を上げて乗り込もうとするクライマー",
        width: 300,
        height: 360,
      },
    ],
  },
];
