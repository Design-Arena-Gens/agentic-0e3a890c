const quickWins = [
  {
    title: "কল এক্সটেনশন যুক্ত করুন",
    description:
      "কল এক্সটেনশন ছাড়া বিজ্ঞাপনে সরাসরি কল করা যায় না। গুগল অ্যাডসে Extensions → Call এ গিয়ে সৌদি নম্বর যোগ করুন।",
  },
  {
    title: "লোকেশন ও কীওয়ার্ড সংকীর্ণ করুন",
    description:
      "রিয়াদের নির্দিষ্ট এলাকাগুলোর জন্য আলাদা অ্যাড গ্রুপ তৈরি করুন এবং 'পরদা ইনস্টলেশন', 'কার্টেন ফিটিং' এর মত স্থানীয় কীওয়ার্ড ব্যবহার করুন।",
  },
  {
    title: "ল্যান্ডিং পেজে আরবি ও বাংলা বিবরণ",
    description:
      "দ্বিভাষিক ল্যান্ডিং পেজ সম্ভাব্য গ্রাহকদের আস্থা বাড়ায়। পরিষেবা, কাস্টম ডিজাইন ও দ্রুত ডেলিভারি স্পষ্টভাবে দেখান।",
  },
];

const actionPlan = [
  {
    step: "১. কল ট্র্যাকিং সেটআপ",
    detail:
      "গুগল মাই বিজনেস ও গুগল অ্যাডস দুটিতেই কল রিপোর্টিং চালু করুন। কাস্টমার সাপোর্ট নম্বর যাচাই করে নিশ্চিত হন যে সেটি বিজ্ঞাপন ও প্রোফাইলে একই আছে।",
  },
  {
    step: "২. অফার ভিত্তিক বিজ্ঞাপন",
    detail:
      "'৭২ ঘণ্টায় ইনস্টলেশন', 'ফ্রি পরামর্শ', অথবা 'থোক কিনলে ডিসকাউন্ট' এর মত স্পষ্ট অফার শিরোনামে যুক্ত করুন এবং Description-এ ডেলিভারি টাইম উল্লেখ করুন।",
  },
  {
    step: "৩. প্রাসঙ্গিক ছবি ও ভিডিও",
    detail:
      "প্রোফাইলে হাই-রেজুলেশন কার্টেন ইনস্টলেশনের ছবি দিন, সম্ভব হলে ১৫ সেকেন্ডের রিল স্টাইল ভিডিও আপলোড করুন যাতে আপনার দলের কাজ বোঝা যায়।",
  },
  {
    step: "৪. রিভিউ ক্যাম্পেইন",
    detail:
      "প্রতিটি ইনস্টলেশন শেষ হওয়ার পর গ্রাহকদেরকে একটি সংক্ষিপ্ত আরবি + বাংলা এসএমএস লিংক পাঠিয়ে রিভিউ দিতে বলুন। বেশি রিভিউ মানে বেশি ট্রাস্ট ও কল।",
  },
  {
    step: "৫. পারফরম্যান্স মনিটর",
    detail:
      "সাপ্তাহিক রিপোর্টে CTR, Cost per Call, এবং Search Terms রিপোর্ট বিশ্লেষণ করুন। বাজেট সেই অ্যাড গ্রুপে শিফট করুন যেখানে ‘কল’ বেশি আসছে।",
  },
];

const troubleshooting = [
  {
    issue: "ক্লিক হলেও কল নেই",
    fix: "বিজ্ঞাপনের শিরোনামে সরাসরি কল টু অ্যাকশন ব্যবহার করুন যেমন ‘এখনই কল করুন’, এবং এক্সটেনশনে WhatsApp নম্বর যোগ করুন।",
  },
  {
    issue: "অপ্রাসঙ্গিক অনুসন্ধান",
    fix: "Negative keywords এ 'সস্তা', 'ফ্রি', 'DIY' যোগ করুন এবং Phrase match কীওয়ার্ড ব্যবহার করুন।",
  },
  {
    issue: "প্রতিযোগীর তুলনায় কম রিভিউ",
    fix: "রিভিউ অনুরোধকে বিক্রয় প্রক্রিয়ার অংশ করে নিন; প্রস্তুত করা টেমপ্লেট পাঠান এবং প্রতিটি রিভিউতে ২৪ ঘণ্টার মধ্যে রিপ্লাই দিন।",
  },
];

const faqs = [
  {
    question: "কত বাজেট রাখলে ফল ভালো আসে?",
    answer:
      "রিয়াদে কার্টেন ইনস্টলেশন সার্ভিসের প্রতি কলের গড় খরচ ২০-৩৫ SAR। প্রতিদিন অন্তত ১৫০-২০০ SAR বাজেট রাখলে পর্যাপ্ত ডেটা জোগাড় হয়।",
  },
  {
    question: "গুগল মাই বিজনেস পোস্ট কত বার আপডেট করবো?",
    answer:
      "সপ্তাহে ২-৩ বার নতুন কাজের ছবি, অফার কিংবা গ্রাহক স্টোরি পোস্ট করুন। নিয়মিত আপডেট GMB প্রোফাইলকে ইনসাইটে শীর্ষে রাখে।",
  },
  {
    question: "ওয়েবসাইট ছাড়া কি কল বাড়বে?",
    answer:
      "ওয়েবসাইট থাকলে সত্যিই কাজ সহজ হয়। কিন্তু শুরুতে Business Profile-এর সার্ভিস সেকশন পূর্ণ করুন এবং মেসেজিং চালু রাখুন।",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-zinc-100 via-white to-zinc-200">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 pb-24 pt-20 md:px-12">
        <section className="grid gap-10 rounded-3xl bg-white/80 p-10 shadow-xl shadow-zinc-200 backdrop-blur">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-800">
              রিয়াদ কার্টেন সার্ভিস • ক্যাম্পেইন রেসকিউ প্ল্যান
            </span>
            <h1 className="text-3xl font-bold leading-snug text-zinc-900 md:text-5xl">
              গুগল অ্যাডসে টাকা খরচ হচ্ছে কিন্তু কল আসছে না? এখানে ধাপে ধাপে সমাধান।
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 md:text-xl">
              এই গাইডটি শুধু রিয়াদের জন্য কাস্টমাইজড; সৌদি আরবের ডিজিটাল আচরণ, ভাষা এবং কল-ড্রাইভিং বিজ্ঞাপন কৌশল মাথায় রেখে প্রস্তুত। এখনই নিচের দ্রুত পদক্ষেপগুলো নিন এবং ৭-১০ দিনের মধ্যে প্রকৃত কলের সংখ্যা বাড়াতে শুরু করুন।
            </p>
            <div className="flex flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
                সর্বশেষ আপডেট • {new Date().toLocaleDateString("bn-BD")}
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-500" aria-hidden />
                ৩ মিনিটে পড়া যাবে
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {quickWins.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-3 rounded-2xl border border-zinc-100 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="text-xl font-semibold text-zinc-900">{item.title}</h2>
              <p className="text-sm leading-relaxed text-zinc-600">{item.description}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-8 rounded-3xl bg-white/90 p-10 shadow-lg">
          <header className="flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-zinc-900 md:text-3xl">
              ৫ ধাপের পুনর্গঠন প্ল্যান
            </h2>
            <p className="text-base text-zinc-600 md:text-lg">
              প্রত্যেক ধাপ বাস্তবায়ন করলে আপনার বিজ্ঞাপন কল-ফোকাসড হয়ে যাবে এবং বাজেট অপচয় কমবে। নিচের তালিকা এক সপ্তাহের কাজের সূচি হিসেবেও ব্যবহার করতে পারেন।
            </p>
          </header>
          <ol className="grid gap-6">
            {actionPlan.map((item) => (
              <li
                key={item.step}
                className="flex flex-col gap-2 rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/60 p-6"
              >
                <h3 className="text-lg font-semibold text-emerald-900">{item.step}</h3>
                <p className="text-sm leading-relaxed text-emerald-800">{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-3xl border border-zinc-100 bg-white/90 p-8 shadow-md">
            <h2 className="text-2xl font-semibold text-zinc-900">সম্ভাব্য সমস্যা ও সমাধান</h2>
            <p className="text-sm text-zinc-600">
              নিচের সমস্যাগুলোর মধ্যে কোনটি আপনার ক্ষেত্রে মিলে যাচ্ছে দেখুন এবং সঙ্গে সঙ্গে সঠিক করণীয় প্রয়োগ করুন।
            </p>
            <div className="flex flex-col gap-4">
              {troubleshooting.map((item) => (
                <div key={item.issue} className="rounded-2xl bg-zinc-50 p-5">
                  <p className="text-sm font-semibold text-zinc-800">{item.issue}</p>
                  <p className="text-sm text-zinc-600">{item.fix}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-500 p-8 text-white shadow-lg">
            <h2 className="text-2xl font-semibold">ডেটা মনিটরিং ক্যালেন্ডার</h2>
            <ul className="flex flex-col gap-4 text-sm leading-relaxed">
              <li>
                <span className="font-semibold">দৈনিক:</span> কল এক্সটেনশন কাজ করছে কিনা চেক করুন, মিসড কল নোট রাখুন।
              </li>
              <li>
                <span className="font-semibold">মধ্য-সাপ্তাহিক:</span> সার্চ টার্ম রিপোর্ট থেকে অপ্রাসঙ্গিক কিওয়ার্ড বাদ দিন এবং বেটার পারফর্মিং অ্যাড কপি ডুপ্লিকেট করুন।
              </li>
              <li>
                <span className="font-semibold">সাপ্তাহিক:</span> কনভার্সন রিপোর্টে ফোন কলের সংখ্যা লগ করুন, বাজেট শিফটের সিদ্ধান্ত নিন।
              </li>
            </ul>
            <div className="rounded-2xl bg-white/15 p-6 text-sm">
              <p className="font-semibold">Analytics Checklist</p>
              <ul className="mt-2 space-y-1 text-white/90">
                <li>☑ Call conversion tracking সক্রিয়</li>
                <li>☑ Ad schedule এ ৯am-১০pm সময় ফোকাস</li>
                <li>☑ Audience signal এ রিয়াদ expats + পরিবার</li>
              </ul>
            </div>
          </aside>
        </section>

        <section className="grid gap-6 rounded-3xl bg-white/90 p-10 shadow-lg">
          <h2 className="text-2xl font-bold text-zinc-900 md:text-3xl">প্রায়-জিজ্ঞাসিত প্রশ্ন</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6">
                <p className="text-sm font-semibold text-zinc-800">{faq.question}</p>
                <p className="mt-2 text-sm text-zinc-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-600 p-12 text-white shadow-xl">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold md:text-4xl">৭ দিনের মধ্যে কল দ্বিগুণ করার জন্য প্রস্তুত?</h2>
            <p className="max-w-3xl text-sm md:text-base">
              এই পরিকল্পনা অনুসরণ করলে বিজ্ঞাপনের কাঠামো, কপির বার্তা এবং প্রোফাইলের কন্টেন্ট মিলিয়ে একটি সুষম লিড জেনারেশন ইঞ্জিন দাঁড়াবে। আপনার যদি আরও কাস্টম স্ট্র্যাটেজি দরকার হয়, নিচের ফর্মে তথ্য দিন।
            </p>
          </div>
          <form className="grid gap-4 md:grid-cols-2" action="#">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-semibold">
                নাম
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="আপনার নাম"
                className="h-12 rounded-xl border border-white/40 bg-white/15 px-4 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-sm font-semibold">
                ফোন / WhatsApp
              </label>
              <input
                id="phone"
                name="phone"
                required
                placeholder="সৌদি নম্বর"
                className="h-12 rounded-xl border border-white/40 bg-white/15 px-4 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2 flex flex-col gap-2">
              <label htmlFor="notes" className="text-sm font-semibold">
                নির্দিষ্ট সমস্যা
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                placeholder="যেমন: লিড আসে কিন্তু ডিল ক্লোজ হয় না"
                className="rounded-xl border border-white/40 bg-white/15 px-4 py-3 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="md:col-span-2 h-12 rounded-xl bg-white text-emerald-600 font-semibold transition hover:bg-emerald-100"
            >
              কাস্টম স্ট্র্যাটেজি অনুরোধ করুন
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
