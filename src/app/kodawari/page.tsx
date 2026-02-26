const origins = [
  {
    region: "エチオピア イルガチェフェ",
    flavor: "ベリー・フローラル・柑橘",
    description:
      "コーヒー発祥の地とも言われるエチオピア。イルガチェフェ産の豆はブルーベリーを思わせる果実味と花のような香りが特徴で、浅煎りで丁寧に仕上げています。",
  },
  {
    region: "コロンビア ウイラ",
    flavor: "キャラメル・ナッツ・マイルド",
    description:
      "標高1,800m超の高地で育ったウォッシュドプロセスの豆。キャラメルのような甘みとナッツの余韻が心地よく、ミルクとの相性も抜群です。",
  },
  {
    region: "グアテマラ アンティグア",
    flavor: "チョコレート・スモーキー・コク",
    description:
      "火山性土壌で育ったグアテマラ産は、深みのあるチョコレートフレーバーが魅力。ハウスブレンドのベースとして欠かせない存在です。",
  },
];

const roastingSteps = [
  {
    step: "01",
    title: "生豆の選別",
    description:
      "入荷した生豆は一粒ずつ目視と手作業で欠点豆を除去します。この地道な作業が、クリーンで雑味のない味わいの基礎になります。",
  },
  {
    step: "02",
    title: "水分量の測定",
    description:
      "生豆の水分量を計測し、その日の気温・湿度に合わせて焙煎プロファイルを調整します。同じ豆でも季節によって微妙に焼き方を変えるのが Café Kameme 流です。",
  },
  {
    step: "03",
    title: "小ロット焙煎",
    description:
      "一度に焙煎する量は最大 1kg。少量ずつ丁寧に焼き上げることで、豆の個性を最大限に引き出します。焙煎中はドラムの音と色・香りを頼りに仕上がりを見極めます。",
  },
  {
    step: "04",
    title: "エイジングと提供",
    description:
      "焙煎直後はガスが多く味が安定しないため、2〜4日間休ませてから提供します。この「エイジング」によって、まろやかでバランスのとれた風味が完成します。",
  },
];

export default function KodawariPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-stone-700 tracking-widest mb-4">
        こだわり
      </h1>
      <p className="text-center text-stone-500 text-sm mb-20">
        一杯に込めた、私たちの想いとこだわり
      </p>

      {/* コーヒー豆へのこだわり */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-700 tracking-wide whitespace-nowrap">
            ☕ コーヒー豆へのこだわり
          </h2>
          <div className="flex-1 h-px bg-amber-200" />
        </div>

        <p className="text-stone-600 leading-relaxed mb-10">
          Café Kameme では、スペシャルティコーヒーの基準を満たした豆のみを使用しています。
          産地・農園・精製方法にまでこだわり、生産者との直接取引によって鮮度の高い生豆を安定的に仕入れています。
          豆ごとに異なる個性を活かすため、ブレンドとシングルオリジンの両方を取り揃えています。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {origins.map((origin) => (
            <div
              key={origin.region}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <p className="text-xs font-semibold text-amber-600 mb-1 uppercase tracking-wider">
                Origin
              </p>
              <h3 className="font-bold text-stone-700 text-base mb-2 leading-snug">
                {origin.region}
              </h3>
              <p className="text-xs bg-amber-50 text-amber-700 rounded-full px-3 py-1 inline-block mb-3">
                {origin.flavor}
              </p>
              <p className="text-sm text-stone-500 leading-relaxed">{origin.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 焙煎へのこだわり */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-700 tracking-wide whitespace-nowrap">
            🔥 焙煎へのこだわり
          </h2>
          <div className="flex-1 h-px bg-amber-200" />
        </div>

        <p className="text-stone-600 leading-relaxed mb-10">
          店内に設置した小型焙煎機で、毎週少量ずつ自家焙煎を行っています。
          焙煎士であるオーナー自らが豆と向き合い、一バッチごとに温度・時間・火力を細かく調整。
          「その豆が一番おいしくなる焼き方」を追い求め続けています。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {roastingSteps.map((item) => (
            <div key={item.step} className="bg-white rounded-2xl shadow-sm p-6 flex gap-5 hover:shadow-md transition-shadow">
              <span className="text-3xl font-bold text-amber-200 leading-none select-none">
                {item.step}
              </span>
              <div>
                <h3 className="font-bold text-stone-700 mb-2">{item.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* オーナーの想い */}
      <section>
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-xl sm:text-2xl font-bold text-stone-700 tracking-wide whitespace-nowrap">
            🫶 オーナーの想い
          </h2>
          <div className="flex-1 h-px bg-amber-200" />
        </div>

        <div className="bg-amber-50 rounded-2xl p-8 sm:p-10">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            <div className="w-24 h-24 rounded-full bg-stone-200 flex items-center justify-center text-4xl shrink-0 mx-auto sm:mx-0">
              👤
            </div>
            <div className="space-y-5 text-stone-600 leading-relaxed text-sm sm:text-base">
              <p>
                もともとコーヒーが大好きで、会社員時代は休日のたびに東京中のカフェを巡っていました。
                「こんなに奥深い飲み物を、もっと多くの人に知ってほしい」という想いが、
                このお店を始めたきっかけです。
              </p>
              <p>
                開業前は京都の老舗焙煎所で2年間修業し、豆の選定から焙煎・抽出まで一から学びました。
                帰京後、生まれ育った渋谷に小さな一坪焙煎所を構えたのが Café Kameme の始まりです。
              </p>
              <p>
                私が大切にしているのは、「コーヒーを飲む時間そのものを豊かにすること」。
                忙しい日常の中でも、ここに来ればほっと一息つける。そんな場所でありたいと思っています。
                一杯一杯、心を込めてお淹れしますので、どうぞゆっくりとお過ごしください。
              </p>
              <p className="text-right font-semibold text-stone-700 pt-2">
                Café Kameme オーナー　亀目 薫
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
