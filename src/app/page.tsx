import Link from "next/link";

const features = [
  {
    icon: "☕",
    title: "こだわりの豆",
    description:
      "世界各地から厳選した豆を、毎朝丁寧に焙煎。産地ごとの個性を大切にした、深みのある一杯をお届けします。",
    href: "/kodawari",
  },
  {
    icon: "🍰",
    title: "手作りスイーツ",
    description:
      "毎日店内で手作りするケーキやスコーン。素材本来の甘みを活かしたやさしい味わいは、コーヒーとの相性も抜群です。",
    href: "/menu",
  },
  {
    icon: "🪑",
    title: "くつろぎの空間",
    description:
      "木のぬくもりにあふれた落ち着いた店内。日常の喧騒を忘れ、ゆったりとした時間をお過ごしいただけます。",
    href: "/",
  },
];

export default function Home() {
  return (
    <>
      {/* ヒーローセクション */}
      <section
        id="top"
        className="relative flex items-center justify-center min-h-[92vh] text-center px-6 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* オーバーレイ */}
        <div className="absolute inset-0 bg-stone-900/60" />

        <div className="relative z-10 max-w-2xl mx-auto">
          {/* デコレーションライン */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-amber-300/70" />
            <span className="text-amber-300/90 text-xs tracking-[0.3em] uppercase">Since 2018</span>
            <div className="w-12 h-px bg-amber-300/70" />
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-widest text-white mb-6 drop-shadow-lg">
            Café Kameme
          </h1>
          <p className="text-base sm:text-xl text-amber-100/90 tracking-widest mb-12">
            一杯のコーヒーで、特別なひとときを
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold tracking-widest px-8 py-3 rounded-full transition-colors"
            >
              メニューを見る
            </Link>
            <Link
              href="/kodawari"
              className="border border-amber-300/70 hover:border-amber-300 text-amber-100 hover:text-white text-sm font-semibold tracking-widest px-8 py-3 rounded-full transition-colors"
            >
              こだわりを知る
            </Link>
          </div>
        </div>

        {/* スクロールインジケーター */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-amber-200/60">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-amber-200/60 to-transparent" />
        </div>
      </section>

      {/* 特徴カードセクション */}
      <section id="commitment" className="max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-amber-600 text-xs tracking-[0.3em] uppercase mb-3">Our Story</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-700 tracking-wide">
            Café Kameme のこだわり
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-5">{feature.icon}</div>
              <h3 className="text-base font-bold text-stone-700 mb-3 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed">{feature.description}</p>
              <p className="mt-5 text-xs text-amber-600 tracking-widest group-hover:underline underline-offset-4">
                詳しく見る →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* カフェ雰囲気バナー */}
      <section
        className="relative py-28 px-6 text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-stone-900/55" />
        <div className="relative z-10 max-w-xl mx-auto">
          <p className="text-amber-300/80 text-xs tracking-[0.3em] uppercase mb-4">Menu</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-5 tracking-wide">
            素材にこだわった<br />本格コーヒーと手作りスイーツ
          </h2>
          <p className="text-amber-100/80 text-sm mb-8 leading-relaxed">
            旬の食材を使ったフードメニューも毎日ご用意しています。
          </p>
          <Link
            href="/menu"
            className="inline-block bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold tracking-widest px-8 py-3 rounded-full transition-colors"
          >
            メニュー一覧へ
          </Link>
        </div>
      </section>

      {/* アクセス情報セクション */}
      <section className="bg-amber-50 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-amber-600 text-xs tracking-[0.3em] uppercase mb-3">Access</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-700 tracking-wide">
              アクセス
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 items-stretch">
            {/* 店舗情報 */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm p-8">
              <dl className="space-y-6 text-sm text-stone-600">
                <div className="flex gap-4">
                  <dt className="w-20 shrink-0 font-bold text-stone-700">住所</dt>
                  <dd>東京都渋谷区〇〇1-2-3</dd>
                </div>
                <div className="w-full h-px bg-amber-100" />
                <div className="flex gap-4">
                  <dt className="w-20 shrink-0 font-bold text-stone-700">営業時間</dt>
                  <dd>9:00〜19:00</dd>
                </div>
                <div className="w-full h-px bg-amber-100" />
                <div className="flex gap-4">
                  <dt className="w-20 shrink-0 font-bold text-stone-700">定休日</dt>
                  <dd>水曜日</dd>
                </div>
              </dl>
            </div>

            {/* Google Maps 埋め込み */}
            <div className="flex-1 w-full rounded-2xl overflow-hidden shadow-sm min-h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.747995922862!2d139.6985!3d35.6585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b563b00109f%3A0x337328ef7bfbf6e1!2z5riL6LC35Yy65Y2X5Yy6!5e0!3m2!1sja!2sjp!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "260px" }}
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
