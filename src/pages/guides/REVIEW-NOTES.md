# Content Sharing guides: review notes (draft, 8 Dec 2026)

This file is NOT published (`src/` is excluded from the deploy). It lists what to check before the guides go live.

## How the pages are built
- Masters: `src/pages/guides.html` (hub) and `src/pages/guides/<topic>.html`. Every phrase is an English + Chinese pair, like the FAQ and Services pages.
- Registered in `pages.config.js`; `node build-pages.js` writes `/guides/...` (English) and `/zh/guides/...` (Chinese), then `node build-products.js` updates the sitemap.
- The masters are generated from a content script that is not in the repo. Edit the masters directly from now on.
- Top menu: "Opportunities" is replaced by "Content Sharing" / "有用資訊分享" on the homepage, `/zh` and the FAQ, Services, How to order, Clinic packages and Terms pages. The Opportunities section on the homepage and its footer link are unchanged. Product, brand and guide pages use a shorter menu that never had Opportunities.

## Statements I could NOT fully confirm (please verify, or ask me to soften or remove)
1. **Vaccine storage: what the Department of Health (DH) formally requires.** I did not find a DH/CHP document that sets out the rules (for example how often the temperature must be recorded). The page therefore says "commonly used practice" and "your licence conditions and DH/CHP guidance take priority". What IS sourced: DH press releases (2016, 2017, 2018) where clinics with out-of-range fridge records were told to stop using the vaccines and to inform patients.
2. **Code of Practice for Clinics (Cap. 633).** Licensing in force since 13 October 2025 and the Code (gazetted 23 May 2025) are sourced to a Government press release. I did NOT read the Code itself, so the pages only say "check the Code for storage of medicines and vaccines / sterilising reusable instruments". Please read the Code (Office for Regulation of Private Healthcare Facilities) and tell me the exact requirements to quote.
3. **Media statement:** "Media reports have described DH checks on private clinics after vaccines were found in domestic freezers" rests on a South China Morning Post headline; I did not read the article.
4. **Mercury (blood pressure page).** The Mercury Control Ordinance (Cap. 640) and the 1 December 2024 supply offence are sourced to the EPD. I could NOT confirm that mercury sphygmomanometers are on the Schedule 3 list, so the page says to check with EPD.
5. **Medical device law.** MDACS is voluntary and the Government has announced plans for a statutory regime (DH/Government press releases, Jan 2026). Because it is December 2026, please check whether a bill or the new Centre for Medical Products Regulation has changed this.
6. **Blood pressure numbers.** 140/90 (clinic) comes from the Hong Kong hypertension reference framework. The home threshold 135/85, the measuring steps and the 180/120 emergency example are standard international/Asian guidance and general practice, NOT quoted from a Hong Kong document.
7. **Diabetes numbers.** HbA1c under 7%, fasting 4-7 and two hours after a meal 5-10 mmol/L come from the Primary Healthcare Office patient leaflet (framework revised 2022; the leaflet may be older). ISO 15197:2013 wording is from general knowledge.
8. **Clinical waste.** The Group 1 sharps rule for healthcare providers and "home self-injection syringes are municipal waste" come from the EPD FAQ. The advice to put home lancets in a rigid lidded container is general good practice, not EPD wording.
9. **Ventilators.** I found no Hong Kong rule on buying CPAP without a prescription, so the page only advises seeing a doctor. "Sleep studies and CPAP set-up are available through public hospitals and private specialists" is general.
10. **Autoclaves.** EN 13060 class descriptions are standard. The testing frequencies (Bowie-Dick daily, spore test at least weekly) are common practice, not quoted from a Hong Kong rule. Whether a small benchtop autoclave falls under the Boilers and Pressure Vessels Ordinance (Cap. 56) is not confirmed, so the page says to ask the Labour Department.
11. **Clinicon claims:** "supplied Hong Kong clinics since 1980" and the servicing link come from the existing site text.

## Sources used (all linked on the pages unless noted)
- DH Medical Device Division: https://www.dh.gov.hk/english/main/main_mdd/main_mdd.html
- Government press release, 5 Jan 2026: https://www.info.gov.hk/gia/general/202601/05/P2026010500427.htm
- EPD Mercury Control Ordinance: https://www.epd.gov.hk/epd/english/international_conventions/mercury/mco.html
- EPD clinical waste FAQ: https://www.epd.gov.hk/epd/clinicalwaste/en/faq.html
- Primary Healthcare Office, hypertension and diabetes frameworks: https://healthbureau.gov.hk/pho/rfs/english/reference_framework/hypertension_care.html and .../diabetes_care.html
- DH press releases on vaccine fridge temperatures: 2018 https://www.info.gov.hk/gia/general/201801/26/P2018012600768.htm, 2017 .../201701/27/P2017012700690.htm, 2016 .../201604/22/P201604220897_print.htm
- Clinic licensing press release, 21 May 2025: https://www.info.gov.hk/gia/general/202505/21/P2025052100424.htm

## Not included yet
- Other topics you mentioned (for example the Elderly Care / 樂齡 fund application guide) are not written.
- No Clinicon glucose meters are listed on the site, so that guide has no product links.
- Draft pages have no images (icons only).
