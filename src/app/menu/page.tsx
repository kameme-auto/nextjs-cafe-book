const drinks = [
  {
    name: "ハウスブレンド",
    price: 480,
    description: "深煎りと中煎りをブレンドした、まろやかでバランスのよい定番コーヒー。毎日飲んでも飽きない一杯です。",
  },
  {
    name: "シングルオリジン エチオピア",
    price: 580,
    description: "ベリー系の華やかな香りと柔らかな酸味が特徴。ブラックでじっくり味わっていただきたい珠玉の一杯。",
  },
  {
    name: "カフェラテ",
    price: 550,
    description: "エスプレッソにたっぷりのスチームミルクを合わせた、やさしい甘みとコクのある定番ラテ。",
  },
  {
    name: "カプチーノ",
    price: 550,
    description: "きめ細かなフォームミルクを重ねた、ふわふわ食感のクラシックカプチーノ。香りも楽しめます。",
  },
  {
    name: "アッサムティー",
    price: 480,
    description: "インド産アッサム茶葉を丁寧に抽出。コクのある濃い水色と豊かな香りが楽しめる本格ストレートティー。",
  },
  {
    name: "カモミールハーブティー",
    price: 480,
    description: "リラックス効果の高いカモミールをベースにしたハーブティー。ほのかな甘みと花の香りが心を和らげます。",
  },
];

const foods = [
  {
    name: "クラブハウスサンドイッチ",
    price: 980,
    description: "チキン・ベーコン・アボカドをたっぷり挟んだボリュームサンド。サラダとポテト付きでランチにぴったり。",
  },
  {
    name: "モーニングトースト",
    price: 680,
    description: "厚切りトーストにバターとジャムを添えた朝のセット。ゆで卵と小さなサラダが付きます。",
  },
  {
    name: "ショコラガトー",
    price: 620,
    description: "ベルギーチョコレートをたっぷり使った濃厚ガトーショコラ。バニラアイスを添えてどうぞ。",
  },
  {
    name: "チーズスコーン",
    price: 380,
    description: "毎朝焼き上げるホクホクのチーズスコーン。コーヒーとの相性は抜群で、午後のひとときにも最適です。",
  },
  {
    name: "バスクチーズケーキ",
    price: 580,
    description: "表面をこんがり焼き上げたバスク風チーズケーキ。とろりとしたクリーミーな食感が後を引く一品。",
  },
];

const seasonal = [
  {
    name: "さくらラテ",
    price: 620,
    label: "春限定",
    description: "桜の塩漬けを使ったシロップをラテに合わせた、春だけの特別メニュー。ほんのり塩気がアクセントに。",
  },
  {
    name: "アイスほうじ茶フラッペ",
    price: 650,
    label: "夏限定",
    description: "香ばしいほうじ茶をフラッペに仕立てた夏の人気メニュー。和の風味が涼やかに広がります。",
  },
  {
    name: "スパイスチャイ",
    price: 580,
    label: "冬限定",
    description: "シナモン・カルダモン・クローブをブレンドした本格チャイ。体の芯から温まるスパイシーな一杯。",
  },
];

type MenuItem = {
  name: string;
  price: number;
  description: string;
  label?: string;
};

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-2 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-bold text-stone-700 text-base leading-snug">{item.name}</h3>
        <span className="text-amber-700 font-semibold whitespace-nowrap text-sm mt-0.5">
          ¥{item.price.toLocaleString()}
        </span>
      </div>
      {item.label && (
        <span className="self-start text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
          {item.label}
        </span>
      )}
      <p className="text-sm text-stone-500 leading-relaxed">{item.description}</p>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-xl sm:text-2xl font-bold text-stone-700 tracking-wide whitespace-nowrap">
        {children}
      </h2>
      <div className="flex-1 h-px bg-amber-200" />
    </div>
  );
}

export default function MenuPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-stone-700 tracking-widest mb-4">
        Menu
      </h1>
      <p className="text-center text-stone-500 text-sm mb-16">
        素材にこだわり、毎日丁寧に仕込んでいます
      </p>

      {/* ドリンクセクション */}
      <section className="mb-16">
        <SectionHeading>☕ ドリンク</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {drinks.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      {/* フードセクション */}
      <section className="mb-16">
        <SectionHeading>🍽 フード</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {foods.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      {/* 季節限定メニューセクション */}
      <section>
        <SectionHeading>🌸 季節限定メニュー</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {seasonal.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
