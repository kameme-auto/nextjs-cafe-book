const features = [
  {
    icon: "☕",
    title: "こだわりの豆",
    description:
      "世界各地から厳選した豆を、毎朝丁寧に焙煎。産地ごとの個性を大切にした、深みのある一杯をお届けします。",
  },
  {
    icon: "🍰",
    title: "手作りスイーツ",
    description:
      "毎日店内で手作りするケーキやスコーン。素材本来の甘みを活かしたやさしい味わいは、コーヒーとの相性も抜群です。",
  },
  {
    icon: "🪑",
    title: "くつろぎの空間",
    description:
      "木のぬくもりにあふれた落ち着いた店内。日常の喧騒を忘れ、ゆったりとした時間をお過ごしいただけます。",
  },
];

export default function Home() {
  return (
    <>
      {/* メインビジュアル */}
      <section
        id="top"
        className="bg-gradient-to-b from-stone-700 to-stone-500 text-amber-50 py-32 px-6 text-center"
      >
        <h1 className="text-5xl sm:text-6xl font-bold tracking-widest mb-6">Café Kameme</h1>
        <p className="text-lg sm:text-2xl text-amber-200 tracking-wide">
          一杯のコーヒーで、特別なひとときを
        </p>
      </section>

      {/* 特徴カードセクション */}
      <section id="commitment" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-stone-700 mb-12 tracking-wide">
          Café Kameme のこだわり
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-stone-700 mb-3">{feature.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* アクセス情報セクション */}
      <section id="menu" className="bg-amber-100 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-stone-700 mb-12 tracking-wide">
            アクセス
          </h2>
          <div className="flex flex-col sm:flex-row gap-10 items-start">
            {/* 店舗情報 */}
            <div className="flex-1 bg-white rounded-2xl shadow-md p-8">
              <dl className="space-y-5 text-sm text-stone-600">
                <div>
                  <dt className="font-bold text-stone-700 mb-1">住所</dt>
                  <dd>東京都渋谷区〇〇1-2-3</dd>
                </div>
                <div>
                  <dt className="font-bold text-stone-700 mb-1">営業時間</dt>
                  <dd>9:00〜19:00</dd>
                </div>
                <div>
                  <dt className="font-bold text-stone-700 mb-1">定休日</dt>
                  <dd>水曜日</dd>
                </div>
              </dl>
            </div>

            {/* Google Maps 埋め込み */}
            <div className="flex-1 w-full rounded-2xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.747995922862!2d139.6985!3d35.6585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b563b00109f%3A0x337328ef7bfbf6e1!2z5riL6LC35Yy65Y2X5Yy6!5e0!3m2!1sja!2sjp!4v1700000000000"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps - Café Kameme"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
