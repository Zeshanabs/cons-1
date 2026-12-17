import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// ─────────────────────────────────────────────────────────────
// Language toggle (English / اردو). Only the key interface strings
// (navigation, top bar, hero, main buttons) are translated. Add keys here.
// ─────────────────────────────────────────────────────────────
const STRINGS = {
  en: {
    home: 'Home', about: 'About', properties: 'Properties', construction: 'Construction', govt: 'Govt. Projects', gallery: 'Gallery', contact: 'Contact', blog: 'Journal',
    tenders: 'Tenders', careers: 'Careers', bookVisit: 'Book a Site Visit', menu: 'Menu', close: 'Close',
    heroEyebrow: 'Real Estate · Construction · Contracting',
    heroL1: 'Where Vision', heroL2: 'Becomes', heroL3: 'Landmark',
    heroText: "Premium homes, trusted construction and public-sector projects, delivered with integrity by Kharal's Ventures, Islamabad.",
    exploreProps: 'Explore Properties', ourProjects: 'Our Projects',
    buy: 'Buy', sell: 'Sell', rent: 'Rent', quote: 'Construction Quote', search: 'Search',
  },
  ur: {
    home: 'ہوم', about: 'ہمارے بارے میں', properties: 'پراپرٹیز', construction: 'تعمیرات', govt: 'سرکاری منصوبے', gallery: 'گیلری', contact: 'رابطہ', blog: 'بلاگ',
    tenders: 'ٹینڈرز', careers: 'ملازمتیں', bookVisit: 'سائٹ وزٹ بک کریں', menu: 'مینو', close: 'بند کریں',
    heroEyebrow: 'رئیل اسٹیٹ · تعمیرات · ٹھیکیداری',
    heroL1: 'جہاں خواب', heroL2: 'بنتے ہیں', heroL3: 'شاہکار',
    heroText: 'پریمیم گھر، قابلِ اعتماد تعمیرات اور سرکاری منصوبے: دیانت داری کے ساتھ، کھرلز وینچرز اسلام آباد کی جانب سے۔',
    exploreProps: 'پراپرٹیز دیکھیں', ourProjects: 'ہمارے منصوبے',
    buy: 'خریدیں', sell: 'فروخت', rent: 'کرایہ', quote: 'تعمیراتی کوٹیشن', search: 'تلاش',
  },
}

const LangContext = createContext({ lang: 'en', t: (k) => STRINGS.en[k] ?? k, toggle: () => {} })

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('kv-lang') || 'en' } catch { return 'en' }
  })
  useEffect(() => {
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en'
    document.documentElement.classList.toggle('lang-ur', lang === 'ur')
    try { localStorage.setItem('kv-lang', lang) } catch { /* ignore */ }
  }, [lang])
  const value = useMemo(
    () => ({
      lang,
      isUr: lang === 'ur',
      t: (k) => STRINGS[lang][k] ?? STRINGS.en[k] ?? k,
      toggle: () => setLang((l) => (l === 'en' ? 'ur' : 'en')),
    }),
    [lang]
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
