// src/BookingPage.js
import React, { useState } from "react";
import { motion } from "framer-motion";

// ===== i18n (AR/EN) =====
const I18N = {
  ar: {
    brand: "وكالة عند الأجاويد",
    title: "احجز رحلتك الجوية بسهولة",
    subtitle: "ابحث عن رحلات ذهاب وعودة أو ذهاب فقط مع أفضل العروض.",
    nav: { book: "الحجز", manage: "إدارة الحجز", contact: "اتصل بنا", lang: "English" },
    form: {
      from: "من",
      to: "إلى",
      depart: "تاريخ الذهاب",
      return: "تاريخ العودة",
      oneWay: "ذهاب فقط",
      passengers: "المسافرون",
      cabin: "الدرجة",
      economy: "السياحية",
      business: "رجال الأعمال",
      first: "الأولى",
      search: "بحث عن رحلات",
      swap: "تبديل الوجهات",
      promo: "رمز العرض (اختياري)",
      recentSearches: "عمليات البحث الأخيرة",
      terms: "بالضغط على بحث أنت توافق على الشروط وسياسة الخصوصية",
    },
    footer: { rights: "جميع الحقوق محفوظة", privacy: "الخصوصية", terms: "الشروط" },
  },
  en: {
    brand: "Ind Elajaweed Agency",
    title: "Book your flight with ease",
    subtitle: "Search one-way or round-trip flights with great fares.",
    nav: { book: "Book", manage: "Manage", contact: "Contact", lang: "العربية" },
    form: {
      from: "From",
      to: "To",
      depart: "Departure date",
      return: "Return date",
      oneWay: "One-way",
      passengers: "Passengers",
      cabin: "Cabin",
      economy: "Economy",
      business: "Business",
      first: "First",
      search: "Search flights",
      swap: "Swap",
      promo: "Promo code (optional)",
      recentSearches: "Recent searches",
      terms: "By searching you agree to the Terms and Privacy Policy",
    },
    footer: { rights: "All rights reserved", privacy: "Privacy", terms: "Terms" },
  },
};

const airports = [
  { code: "KRT", name: "Khartoum International (KRT)" },
  { code: "JED", name: "Jeddah (JED)" },
  { code: "RUH", name: "Riyadh (RUH)" },
  { code: "CAI", name: "Cairo (CAI)" },
  { code: "DXB", name: "Dubai (DXB)" },
  { code: "DOH", name: "Doha (DOH)" },
];

// ===== small UI helpers =====
function Select({ label, value, onChange, options, id }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-gray-800">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border px-3 py-2 outline-none ring-black/10 focus:ring"
      >
        {options.map((o) => (
          <option key={o.value ?? o.code} value={o.value ?? o.code}>
            {o.label ?? `${o.code} — ${o.name}`}
          </option>
        ))}
      </select>
    </label>
  );
}

function NumberInput({ label, value, onChange, min = 1, max = 9 }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-gray-800">{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value || "1", 10))}
        className="mt-1 w-full rounded-xl border px-3 py-2 outline-none ring-black/10 focus:ring"
      />
    </label>
  );
}

function DateInput({ label, value, onChange, disabled }) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-gray-800">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="mt-1 w-full rounded-xl border px-3 py-2 outline-none ring-black/10 focus:ring disabled:bg-gray-100"
      />
    </label>
  );
}

// ===== sections =====
const Navbar = ({ t, lang, setLang }) => (
  <header className="fixed inset-x-0 top-0 z-50 border-b bg-white/80 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-2xl bg-black" />
        <span className="text-lg font-bold tracking-tight">{t.brand}</span>
      </div>
      <nav className="hidden items-center gap-6 md:flex text-sm">
        <a href="#book" className="text-gray-700 hover:text-black">
          {t.nav.book}
        </a>
        <a href="#manage" className="text-gray-700 hover:text-black">
          {t.nav.manage}
        </a>
        <a href="#contact" className="text-gray-700 hover:text-black">
          {t.nav.contact}
        </a>
        <button
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          className="rounded-xl border px-3 py-2"
        >
          {t.nav.lang}
        </button>
      </nav>
    </div>
  </header>
);

const Hero = ({ t }) => (
  <section className="bg-gradient-to-b from-white to-gray-50 pt-28">
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 md:grid-cols-2">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold tracking-tight md:text-5xl"
        >
          {t.title}
        </motion.h1>
        <p className="mt-4 max-w-xl text-lg text-gray-600">{t.subtitle}</p>
        <ul className="mt-6 space-y-2 text-sm text-gray-600">
          <li>• مرونة في اختيار الوجهات والتواريخ</li>
          <li>• أسعار شفافة بدون رسوم مخفية</li>
          <li>• دعم عملاء سريع</li>
        </ul>
      </div>
      <div className="relative">
        <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border shadow-sm">
          <img
            alt="Flight"
            className="h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=1600&auto=format&fit=crop"
          />
        </div>
      </div>
    </div>
  </section>
);

const BookingCard = ({ t, lang }) => {
  const [from, setFrom] = useState("KRT");
  const [to, setTo] = useState("JED");
  const [depart, setDepart] = useState("");
  const [ret, setRet] = useState("");
  const [oneWay, setOneWay] = useState(false);
  const [pax, setPax] = useState(1);
  const [cabin, setCabin] = useState("economy");
  const [promo, setPromo] = useState("");
  const [result, setResult] = useState(null);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const search = (e) => {
    e.preventDefault();
    setResult({
      route: `${from} → ${to}`,
      dates: oneWay ? `${depart}` : `${depart} — ${ret}`,
      pax,
      cabin,
    });
  };

  const cabinOptions = [
    { value: "economy", label: t.form.economy },
    { value: "business", label: t.form.business },
    { value: "first", label: t.form.first },
  ];

  return (
    <section id="book" className="relative -mt-8 pb-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <form onSubmit={search} className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-4">
              <Select
                label={t.form.from}
                value={from}
                onChange={setFrom}
                options={airports.map((a) => ({ code: a.code, name: a.name }))}
              />
            </div>
            <div className="flex items-end md:col-span-1">
              <button
                type="button"
                onClick={swap}
                className="mb-0.5 w-full rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
              >
                {t.form.swap}
              </button>
            </div>
            <div className="md:col-span-4">
              <Select
                label={t.form.to}
                value={to}
                onChange={setTo}
                options={airports.map((a) => ({ code: a.code, name: a.name }))}
              />
            </div>
            <div className="md:col-span-3 flex items-center justify-end gap-2">
              <label className="mt-6 inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={oneWay}
                  onChange={(e) => setOneWay(e.target.checked)}
                />
                <span>{t.form.oneWay}</span>
              </label>
            </div>

            <div className="md:col-span-3">
              <DateInput label={t.form.depart} value={depart} onChange={setDepart} />
            </div>
            <div className="md:col-span-3">
              <DateInput label={t.form.return} value={ret} onChange={setRet} disabled={oneWay} />
            </div>

            <div className="md:col-span-2">
              <NumberInput label={t.form.passengers} value={pax} onChange={setPax} />
            </div>
            <div className="md:col-span-2">
              <Select label={t.form.cabin} value={cabin} onChange={setCabin} options={cabinOptions} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm">
                <span className="font-medium text-gray-800">{t.form.promo}</span>
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  className="mt-1 w-full rounded-xl border px-3 py-2 outline-none ring-black/10 focus:ring"
                />
              </label>
            </div>

            <div className="md:col-span-12 flex justify-end">
              <button className="rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-black/10 hover:shadow">
                {t.form.search}
              </button>
            </div>
          </form>

          {result && (
            <div className="mt-6 rounded-2xl border p-4 text-sm text-gray-700">
              <div className="mb-2 font-semibold">{t.form.recentSearches}</div>
              <div className="flex flex-wrap gap-4">
                <div className="rounded-xl border px-3 py-2">
                  {result.route} · {result.dates} · {result.pax} {lang === "ar" ? "مسافر" : "pax"} ·{" "}
                  {cabinOptions.find((c) => c.value === result.cabin)?.label}
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-500">{t.form.terms}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ t }) => (
  <footer className="border-t bg-white py-10">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-xl bg-black" />
        <span className="text-sm font-semibold">{t.brand}</span>
      </div>
      <p className="text-center text-xs text-gray-500 md:text-left">
        © {new Date().getFullYear()} {t.brand}. {t.footer.rights}.
      </p>
      <div className="flex items-center gap-4 text-sm">
        <a href="#!" className="text-gray-600 hover:text-black">
          {t.footer.privacy}
        </a>
        <a href="#!" className="text-gray-600 hover:text-black">
          {t.footer.terms}
        </a>
      </div>
    </div>
  </footer>
);

// ===== page root =====
export default function BookingPage() {
  const [lang, setLang] = useState("ar");
  const t = I18N[lang];
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className="font-sans antialiased text-gray-900">
      <Navbar t={t} lang={lang} setLang={setLang} />
      <Hero t={t} />
      <BookingCard t={t} lang={lang} />
      <section id="contact" className="bg-gray-50 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">{lang === "ar" ? "معلومات التواصل" : "Contact details"}</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li>
                <strong>{lang === "ar" ? "الهاتف" : "Phone"}:</strong> +15109347772
              </li>
              <li>
                <strong>Email:</strong> othmanalialamin@gmail.com
              </li>
              <li>
                <strong>{lang === "ar" ? "العنوان" : "Address"}:</strong> Allauta, Aljazeera, Sudan
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border p-6 shadow-sm md:col-span-2">
            <h3 className="text-lg font-semibold">{lang === "ar" ? "نبذة سريعة" : "About us"}</h3>
            <p className="mt-3 text-sm text-gray-600">
              {lang === "ar"
                ? "وكالة عند الأجاويد — حجوزات طيران، تنظيم رحلات، وخدمة عملاء موثوقة."
                : "Ind Elajaweed Agency — flight bookings, trip coordination, and reliable customer service."}
            </p>
            <div className="mt-4 aspect-[16/9] overflow-hidden rounded-xl border">
              <img
                className="h-full w-full object-cover"
                alt="Air"
                src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1600&auto=format&fit=crop"
              />
            </div>
          </div>
        </div>
      </section>
      <Footer t={t} />
    </div>
  );
}
