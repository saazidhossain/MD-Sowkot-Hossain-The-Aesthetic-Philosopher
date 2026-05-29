// simple benchmark for the useMemo improvement
const iterations = 1000000;
const bookData = [
  { en: "Translation of Plato's Dialogue: Ion", bn: "প্লেটোর সংলাপ: আয়ন", pub: "Oitiho", yr: 2025, cat: "Translation" },
  { en: "Philosophy of Literature: East & West", bn: "সাহিত্যদর্শন: প্রচ্য ও প্রতীচ্য", pub: "Jatiya Sahitya Prokash", yr: 2021, cat: "Aesthetics" },
  { en: "The Philosophy of Consolation", bn: "দর্শনের সান্তনা", pub: "Jatiya Sahitya Prokash", yr: 2022, cat: "Philosophy" },
  { en: "Aesthetics (Nandanatattva)", bn: "নন্দনতত্ত্ব", pub: "Tithi Publication", yr: 2017, cat: "Aesthetics" },
  { en: "History of Western Philosophy", bn: "পাশ্চাত্য দর্শনের ইতিহাস", pub: "Tithi Publication", yr: 2005, cat: "History" },
  { en: "Muslim Philosophy: Al-Farabi, Al-Ghazali & Ibn Rushd", bn: "মুসলীম দর্শন", pub: "Tithi Publication", yr: 2013, cat: "Islamic" },
  { en: "Plato's Theory of Love (Symposium)", bn: "প্লেটোর প্রেমতত্ত্ব", pub: "Tithi Publication", yr: 2007, cat: "Translation" },
  { en: "Classical Greek Philosophy: Plato & Aristotle", bn: "চিরায়ক গ্রীকদর্শন", pub: "Tithi Publication", yr: 2013, cat: "History" },
  { en: "Bertrand Russell's Philosophy", bn: "বার্ট্রান্ড রাসেলের দর্শন", pub: "Books Fair", yr: 2015, cat: "Philosophy" },
  { en: "G.E. Moore's Philosophy", bn: "জর্জ এডওয়ার্ড ম্যুরের দর্শন", pub: "Books Fair", yr: 2017, cat: "Philosophy" },
  { en: "Classical Muslim Philosophers (co-author)", bn: "চিরায়ত মুসলীম দার্শনিকবৃন্দ", pub: "Jatiya Sahitya Prokash", yr: 2023, cat: "Islamic" },
  { en: "Logic for Higher Secondary — Deduction", bn: "উচ্চ মাধ্যমিক যুক্তিবিদ্যা: অবরোহ", pub: "Akshorpatra [NCTB]", yr: 2015, cat: "Textbook" },
];

function benchmarkNoMemo() {
  const filter = "Aesthetics";
  let result;
  for (let i = 0; i < iterations; i++) {
    result = filter === "All" ? bookData : bookData.filter(b => b.cat === filter);
  }
  return result;
}

function benchmarkMemo() {
  const filter = "Aesthetics";
  let result;
  // useMemo caches the result across renders, so if the dependency hasn't changed,
  // it just returns the cached result.
  let cachedResult = filter === "All" ? bookData : bookData.filter(b => b.cat === filter);
  for (let i = 0; i < iterations; i++) {
    result = cachedResult;
  }
  return result;
}

const start1 = performance.now();
benchmarkNoMemo();
const end1 = performance.now();
console.log(`Without memoization: ${end1 - start1} ms`);

const start2 = performance.now();
benchmarkMemo();
const end2 = performance.now();
console.log(`With memoization (simulated cached return): ${end2 - start2} ms`);
