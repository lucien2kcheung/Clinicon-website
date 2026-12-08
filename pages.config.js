/* Settings for the hand-written bilingual pages that build-pages.js splits into
   one English URL and one Chinese URL each.  Also read by build-products.js (sitemap + zh links).

   slug        URL path (/faq) and the name of the master file in src/pages/<slug>.html
   en.desc     English meta description  (build fails if longer than 155 characters)
   zh          null = the page stays English-only (no /zh twin, no hreflang).
   zh.title    Chinese <title>   (also used for og:title)
   zh.desc     Chinese meta description (also used for og:description; max 155 characters)
   zh.ld       English -> Chinese text for strings in the JSON-LD that do not appear in the visible
               page. Strings that DO appear in the page are translated automatically from the page's
               own Chinese text; the build fails and lists any string it cannot translate.
*/
module.exports = [
  {
    slug: "faq",
    en: { desc: "Ordering medical supplies in Hong Kong: lead times, free delivery over HK$500, payment terms, equipment servicing, tenders and returns." },
    zh: {
      title: "常見問題：訂購、送貨及退貨 | 健力醫療器材有限公司",
      desc: "香港醫療用品訂購常見問題：交貨期、滿HK$500免費送貨、付款方式、設備保養、政府招標及無菌產品退貨安排。",
      ld: {
        "Frequently Asked Questions | Clinicon Medical Ltd.": "常見問題 | 健力醫療器材有限公司",
        "Home": "主頁"
      }
    }
  },
  {
    slug: "services",
    en: { desc: "Department of Health-aligned servicing, calibration and validation for autoclaves, vaccine fridges, ECG machines and operating tables across Hong Kong." },
    zh: {
      title: "醫療設備保養及校準服務 | 健力醫療器材有限公司",
      desc: "符合衞生署要求的醫療設備保養、校準及驗證服務，涵蓋消毒爐、疫苗雪櫃、心電圖機及手術床，合資格工程師提供全港服務。",
      ld: {
        "Medical Equipment Servicing & Maintenance": "醫療設備保養及維修",
        "Medical equipment servicing, calibration and validation": "醫療設備保養、校準及驗證",
        "Servicing, calibration and validation for autoclaves, vaccine fridges, ECG machines, operating tables and other medical equipment in Hong Kong.":
          "為香港的消毒爐、疫苗雪櫃、心電圖機、手術床及其他醫療設備提供保養、校準及驗證服務。",
        "Hong Kong": "香港",
        "Home": "主頁"
      }
    }
  },
  {
    slug: "how-to-order",
    en: { desc: "How to order medical supplies from Clinicon: quote the product code by WhatsApp, email or phone and we confirm price, stock and delivery. Free over HK$500." },
    zh: {
      title: "如何訂購醫療用品 | 健力醫療器材有限公司",
      desc: "如何向健力訂購醫療用品：提供產品編號，以 WhatsApp、電郵或電話下單，我們確認價格、存貨及送貨安排，滿HK$500免費送貨。",
      ld: {
        "How to Order": "如何訂購",
        "How to order medical supplies from Clinicon in Hong Kong": "如何向健力（香港）訂購醫療用品",
        "Home": "主頁"
      }
    }
  },
  {
    slug: "clinic-packages",
    en: { desc: "Equipment for opening a new clinic in Hong Kong: autoclaves, operating tables, surgical lights, AEDs, refrigerators and more. Request a quote via WhatsApp." },
    zh: {
      title: "新診所開業設備套餐 | 健力醫療器材有限公司",
      desc: "香港新診所開業設備：消毒爐、手術床、手術燈、AED 除顫器、醫療雪櫃等，歡迎透過 WhatsApp 或電郵索取報價。",
      ld: {
        "New Clinic Setup Packages": "新診所開業設備套餐",
        "Clinic packages": "診所設備套餐",
        "Home": "主頁"
      }
    }
  },
  /* Content Sharing guides (/guides and /guides/<topic>): source masters in src/pages/guides*. */
  {
    slug: "guides",
    en: { desc: "Plain-language guides on blood pressure monitors, glucose meters, ventilators, vaccine fridges and autoclaves, including what Hong Kong authorities expect." },
    zh: { title: "有用資訊分享：醫療設備選購及使用指南 | 健力醫療器材有限公司", desc: "以淺白文字介紹血壓計、血糖機、呼吸機、疫苗雪櫃及消毒爐的選購、使用及保養，並說明香港有關部門的要求，供診所及家庭參考。", ld: {} }
  },
  {
    slug: "guides/blood-pressure-monitor",
    en: { desc: "A plain-language guide to blood pressure monitors: types, how to measure at home, a buying checklist and Hong Kong rules on medical devices and mercury." },
    zh: { title: "血壓計使用指南：種類及量度方法 | 健力醫療器材有限公司", desc: "血壓計入門指南：種類比較、家居正確量度步驟、選購清單，以及香港對醫療器械及含汞產品的相關規管，協助您安心選購及使用。", ld: {} }
  },
  {
    slug: "guides/blood-glucose-meter",
    en: { desc: "How blood glucose meters work, how to test correctly, what to check when choosing one, and Hong Kong guidance on medical devices and used lancets." },
    zh: { title: "血糖機使用指南：原理及測試步驟 | 健力醫療器材有限公司", desc: "血糖機入門指南：量度原理、正確測試步驟、選購須知，以及香港對醫療器械及用過採血針的相關指引，協助糖尿病患者安全使用。", ld: {} }
  },
  {
    slug: "guides/ventilator-cpap",
    en: { desc: "CPAP, auto-CPAP and BiPAP explained: what these breathing machines do, how they are used at home and in clinics, what to watch for, and HK guidance." },
    zh: { title: "呼吸機入門指南：CPAP 及 BiPAP | 健力醫療器材有限公司", desc: "認識 CPAP、自動 CPAP 及雙水平（BiPAP）呼吸機：用途、家居及診所的使用方法、清潔保養、注意事項，以及香港相關的規管和指引。", ld: {} }
  },
  {
    slug: "guides/vaccine-fridge",
    en: { desc: "Why vaccines need a 2–8°C fridge, what the Department of Health looks for, how to monitor and record temperatures, and how to maintain a vaccine fridge." },
    zh: { title: "疫苗雪櫃使用指南：衞生署要求及溫度記錄 | 健力醫療器材有限公司", desc: "疫苗為何須存放於 2–8°C 雪櫃、衞生署的關注重點、如何監察及記錄溫度、使用與保養疫苗雪櫃，協助診所確保疫苗效力。", ld: {} }
  },
  {
    slug: "guides/autoclave",
    en: { desc: "Autoclave types (Class N, S, B), the daily workflow, indicators and spore tests to prove each cycle, maintenance and what Hong Kong clinics should check." },
    zh: { title: "消毒爐使用指南：種類、操作及驗證 | 健力醫療器材有限公司", desc: "認識消毒爐 N、S、B 級分別、日常操作流程、化學及生物指示劑驗證、保養，以及香港診所須留意的法規與指引。", ld: {} }
  },
  /* The Terms body exists in English only (the Chinese header/footer on the old page were the
     only Chinese). A Chinese legal text needs a proper translation, so this page stays English-only. */
  { slug: "terms-and-conditions", en: {}, zh: null }
];
