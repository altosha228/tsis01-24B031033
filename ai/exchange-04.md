Exchange #4: Debugging (Gemini Hydrogen, 2026-12-05)
Prompt:
Okay here is what the bolt generated.  By the way the KZ/RU language switch doesnt work for some reason

Response:
The `ҚАЗ / РУС` switch fails because of a JavaScript global scope mismatch between `i18n.js` and `app.js`:

* **Root cause:** In `i18n.js`, `const I18N = { ... }` creates a top-level lexical binding rather than a property on `window`, leaving `window.I18N` as `undefined`. When `app.js` runs `(window.I18N && window.I18N[lang]) || window.I18N[DEFAULT_LANG]`, the right-hand expression throws `TypeError: Cannot read properties of undefined (reading 'en')` and aborts execution. English appears to work only because it is hardcoded as fallback text in `index.html`.



---

### 1. Fix the Language Switcher (`i18n.js` & `app.js`)

1. **In `i18n.js**`, attach the dictionary explicitly to `window`:


```javascript
// Replace `const I18N = {` at line 4 with:
window.I18N = {

```


(Also remove the Node.js CommonJS line `if (typeof module !== "undefined" ...)` at the bottom of `i18n.js`, as this is a browser-only static site.)


2. **In `app.js**`, guard against missing keys with optional chaining in `applyLang()` and `setupCopyButton()`:


```javascript
function applyLang(lang) {
  const dict = window.I18N?.[lang] || window.I18N?.[DEFAULT_LANG];
  if (!dict) return;

```


And inside `setupCopyButton()` (`restore`):


```javascript
const restore = () => {
  const label = btn.querySelector("[data-i18n]");
  const currentLang = document.documentElement.lang || DEFAULT_LANG;
  if (label && window.I18N?.[currentLang]) {
    label.textContent = window.I18N[currentLang]["contact.copy"];
  }
};

```



*Verification:* Open the site, open browser DevTools (`F12` → Console), and click `ҚАЗ` and `РУС`. Zero `TypeError` logs should appear, all page text and `<html lang>` should switch immediately, and reloading the page should preserve the chosen language.

---

### 2. Other Defects Found in Bolt's Output (For Tasks #05, #06 & #07)

During inspection of the four generated files, several concrete issues surfaced that you should fix now and log in your report's **Defects & Agentic Code Review** sections:

1. **Kazakh & Russian translation typos (`i18n.js`):**
* `"contact.intro"` (`kk`): `"Менеп хабарласудың..."` → typo for **`"Менімен хабарласудың..."`**.


* `"proj.smps.title"` (`kk`): `"ЖҚМК диагностикамасы"` → typo for **`"ИҚК диагностикасы"`**.


* `"proj.lifepo4.desc"` (`kk`): `"күрделі қорғаныс (fuse)"` mistranslates electrical fusing as "complex protection" → replace with **`"сақтандырғыштар"`**.


* `"footer.privacy"` (`kk`): `"жинаспайды"` / `"жергілікті қойнауында"` → fix to **`"жинамайды"`** and **`"жергілікті жадында (localStorage)"`**.


* `"proj.lifepo4.desc"` (`ru`): `"интегрировцией"` → typo for **`"интеграцией"`**.


* `"hero.name"` (`ru` / `kk`): Bolt transliterated your handle to `"Альтурир"`, whereas the header brand stays `"Alturir"`. Keep `"Alturir"` consistent across all three languages.




2. **Broken `aria-labelledby` targets (`index.html`):**
* Sections `#education`, `#coursework`, `#projects`, and `#contact` reference `aria-labelledby="edu-title"`, `cw-title`, `proj-title`, and `contact-title`, but their `<h2>` tags omit those `id` attributes. Add the matching `id` to each `<h2>`.




3. **Missing `data-i18n-aria` attributes (`index.html`):**
* `i18n.js` defines `"a11y.sections"`, `"a11y.lang"`, and `"a11y.tags"`, and `app.js` binds `[data-i18n-aria]`, but `index.html` omitted `data-i18n-aria` on `<nav>`, `.lang-switch`, and `.tags`.




4. **Leftover generator metadata & unused lockfile:**
* Remove `<meta property="og:image" content="[https://bolt.new/](https://bolt.new/)...">` and the two `twitter:*` meta tags in `index.html`.


* Delete the empty `package-lock.json` file from the repository.





---

### 3. Corrected `i18n.js` (Ready to Paste)

Replace the contents of `site/i18n.js` with this cleaned version (fixes `window.I18N` and all Kazakh/Russian phrasing):

```javascript
/* Trilingual dictionary: Kazakh (kk), Russian (ru), English (en). */
"use strict";

window.I18N = {
  en: {
    "page.title": "Alturir — Portfolio",
    "skip": "Skip to content",
    "nav.about": "About",
    "nav.education": "Education",
    "nav.coursework": "Coursework",
    "nav.projects": "Projects",
    "nav.plans": "Plans",
    "nav.contact": "Contact",
    "lang.kk": "ҚАЗ",
    "lang.ru": "РУС",
    "lang.en": "ENG",
    "a11y.theme": "Toggle color theme",
    "a11y.lang": "Language",
    "a11y.sections": "Sections",
    "a11y.tags": "Technologies",
    "hero.name": "Alturir",
    "hero.subtitle": "Computer Hardware & Software Student at KBTU • Electronics & Systems Enthusiast",
    "hero.bio": "I am a student engineer bridging low-level hardware engineering, power electronics, and software development. From schematic capture and battery-management circuits to systems programming, I care about how computing works end to end — from electrons to code.",
    "hero.viewProjects": "View projects",
    "hero.contact": "Contact",
    "edu.title": "Education",
    "edu.kbtu.school": "Kazakh-British Technical University (KBTU)",
    "edu.kbtu.degree": "B.Sc. in Computer Hardware & Software",
    "edu.kbtu.status": "Current",
    "edu.lyceum.school": "Lyceum #90",
    "edu.lyceum.degree": "Secondary Education",
    "edu.lyceum.status": "Graduated",
    "cw.title": "Completed Subjects",
    "cw.circuits.title": "Electrical Circuit Analysis",
    "cw.circuits.desc": "Kirchhoff's laws, nodal/mesh analysis, RC/RL transients, AC phasors.",
    "cw.arch.title": "Computer Architecture",
    "cw.arch.desc": "RISC/CISC, pipelining, branch prediction, memory hierarchy.",
    "cw.ode.title": "Ordinary Differential Equations",
    "cw.ode.desc": "Analytical & numerical methods: Euler, Runge-Kutta, Laplace transforms.",
    "cw.se.title": "Software Engineering",
    "cw.se.desc": "Requirements traceability, UML modeling, unit & mutation testing, AI-assisted workflows.",
    "proj.title": "Engineering Projects",
    "proj.lifepo4.title": "12V LiFePO4 Backup Power System",
    "proj.lifepo4.desc": "Designed and assembled a 4S LiFePO4 battery pack with BMS protection, heavy-gauge copper wiring, fusing, and pure-sine inverter integration for uninterrupted workstation power.",
    "proj.lifepo4.tag1": "4S battery pack",
    "proj.lifepo4.tag2": "BMS protection",
    "proj.lifepo4.tag3": "Pure-sine inverter",
    "proj.hv.title": "Custom High-Voltage Transformer & Pulse Generator Study",
    "proj.hv.desc": "Wound multi-layer secondary coils with Mylar insulation to study step-up transformer physics, dielectric isolation, and pulse generation on a test bench (educational hardware study).",
    "proj.hv.tag1": "Coil winding",
    "proj.hv.tag2": "Dielectric isolation",
    "proj.hv.tag3": "Bench measurement",
    "proj.smps.title": "Consumer Electronics & SMPS Diagnostics",
    "proj.smps.desc": "Fault-tracing, schematic reverse-engineering, and component-level repair of switch-mode power supplies, laptop charging circuits, and audio peripherals.",
    "proj.smps.tag1": "Fault tracing",
    "proj.smps.tag2": "Schematic analysis",
    "proj.smps.tag3": "Component-level repair",
    "plans.title": "Hobbies & Future Plans",
    "plans.hobbies.title": "Extracurricular & Hobbies",
    "plans.hobbies.item1": "Component-level hardware repair",
    "plans.hobbies.item2": "Bodyweight strength training (calisthenics)",
    "plans.hobbies.item3": "Systems programming",
    "plans.future.title": "Future Plans",
    "plans.future.item1": "Specializing in embedded systems",
    "plans.future.item2": "Reliable power electronics",
    "plans.future.item3": "Hardware-software co-design",
    "contact.title": "Contact",
    "contact.intro": "The fastest way to reach me is Telegram. Concise, specific messages get the quickest reply.",
    "contact.label": "Telegram handle",
    "contact.copy": "Copy Handle",
    "contact.copied": "Copied!",
    "contact.open": "Open Telegram",
    "footer.privacy": "Privacy Statement: this site collects no personal identifiers and uses no tracking cookies. Your theme and language preferences are stored only in your browser's local storage.",
    "footer.license": "© 2026 Alturir. Source released under the MIT License."
  },

  ru: {
    "page.title": "Alturir — Портфолио",
    "skip": "Перейти к содержанию",
    "nav.about": "О себе",
    "nav.education": "Образование",
    "nav.coursework": "Дисциплины",
    "nav.projects": "Проекты",
    "nav.plans": "Планы",
    "nav.contact": "Контакты",
    "lang.kk": "ҚАЗ",
    "lang.ru": "РУС",
    "lang.en": "ENG",
    "a11y.theme": "Переключить тему оформления",
    "a11y.lang": "Язык",
    "a11y.sections": "Разделы",
    "a11y.tags": "Технологии",
    "hero.name": "Alturir",
    "hero.subtitle": "Студент KBTU по специальности «Компьютерное аппаратное и программное обеспечение» • Энтузиаст электроники и систем",
    "hero.bio": "Я студент-инженер, объединяющий низкоуровневую разработку аппаратуры, силовую электронику и программную инженерию. От проектирования схем и цепей управления батареями до системного программирования — мне важно, как вычисления работают от начала до конца: от электронов до кода.",
    "hero.viewProjects": "Посмотреть проекты",
    "hero.contact": "Связаться",
    "edu.title": "Образование",
    "edu.kbtu.school": "Казахстанско-Британский технический университет (KBTU)",
    "edu.kbtu.degree": "Бакалавриат по специальности «Компьютерное аппаратное и программное обеспечение»",
    "edu.kbtu.status": "Сейчас учусь",
    "edu.lyceum.school": "Лицей №90",
    "edu.lyceum.degree": "Среднее образование",
    "edu.lyceum.status": "Окончено",
    "cw.title": "Завершённые дисциплины",
    "cw.circuits.title": "Анализ электрических цепей",
    "cw.circuits.desc": "Законы Кирхгофа, метод узловых потенциалов и контурных токов, переходные процессы RC/RL, векторные диаграммы переменного тока.",
    "cw.arch.title": "Архитектура компьютеров",
    "cw.arch.desc": "RISC/CISC, конвейеризация, предсказание ветвлений, иерархия памяти.",
    "cw.ode.title": "Обыкновенные дифференциальные уравнения",
    "cw.ode.desc": "Аналитические и численные методы: Эйлер, Рунге — Кутта, преобразования Лапласа.",
    "cw.se.title": "Программная инженерия",
    "cw.se.desc": "Трассируемость требований, UML-моделирование, модульное и мутационное тестирование, рабочие процессы с ИИ.",
    "proj.title": "Инженерные проекты",
    "proj.lifepo4.title": "Резервная система питания 12 В на LiFePO4",
    "proj.lifepo4.desc": "Спроектировал и собрал аккумуляторную сборку 4S LiFePO4 с BMS-защитой, толстыми медными проводниками, предохранителями и интеграцией инвертора с чистым синусом для бесперебойного питания рабочей станции.",
    "proj.lifepo4.tag1": "Батарея 4S",
    "proj.lifepo4.tag2": "BMS-защита",
    "proj.lifepo4.tag3": "Инвертор с чистым синусом",
    "proj.hv.title": "Высоковольтный трансформатор и генератор импульсов",
    "proj.hv.desc": "Намотал многослойные вторичные катушки с изоляцией из майлара для исследования физики повышающих трансформаторов, диэлектрической изоляции и генерации импульсов на испытательном стенде (учебное исследование аппаратуры).",
    "proj.hv.tag1": "Намотка катушек",
    "proj.hv.tag2": "Диэлектрическая изоляция",
    "proj.hv.tag3": "Стендовые измерения",
    "proj.smps.title": "Диагностика бытовой электроники и ИИП",
    "proj.smps.desc": "Поиск неисправностей, обратная разработка схем и ремонт на уровне компонентов импульсных блоков питания, цепей зарядки ноутбуков и аудиопериферии.",
    "proj.smps.tag1": "Поиск неисправностей",
    "proj.smps.tag2": "Анализ схем",
    "proj.smps.tag3": "Компонентный ремонт",
    "plans.title": "Увлечения и планы",
    "plans.hobbies.title": "Внеучебные занятия и увлечения",
    "plans.hobbies.item1": "Ремонт электроники на уровне компонентов",
    "plans.hobbies.item2": "Силовая подготовка с собственным весом (калистеника)",
    "plans.hobbies.item3": "Системное программирование",
    "plans.future.title": "Планы на будущее",
    "plans.future.item1": "Специализация во встраиваемых системах",
    "plans.future.item2": "Надёжная силовая электроника",
    "plans.future.item3": "Совместное проектирование аппаратуры и ПО",
    "contact.title": "Контакты",
    "contact.intro": "Быстрее всего я отвечаю в Telegram. Краткие и конкретные сообщения получают самый быстрый ответ.",
    "contact.label": "Никнейм в Telegram",
    "contact.copy": "Скопировать ник",
    "contact.copied": "Скопировано!",
    "contact.open": "Открыть Telegram",
    "footer.privacy": "Заявление о конфиденциальности: сайт не собирает персональные данные и не использует отслеживающие cookie. Настройки темы и языка хранятся только в локальном хранилище вашего браузера.",
    "footer.license": "© 2026 Alturir. Исходный код — по лицензии MIT."
  },

  kk: {
    "page.title": "Alturir — Портфолио",
    "skip": "Негізгі мазмұнға өту",
    "nav.about": "Өзім туралы",
    "nav.education": "Білім",
    "nav.coursework": "Пәндер",
    "nav.projects": "Жобалар",
    "nav.plans": "Жоспарлар",
    "nav.contact": "Байланыс",
    "lang.kk": "ҚАЗ",
    "lang.ru": "РУС",
    "lang.en": "ENG",
    "a11y.theme": "Түс режимін ауыстыру",
    "a11y.lang": "Тіл",
    "a11y.sections": "Бөлімдер",
    "a11y.tags": "Технологиялар",
    "hero.name": "Alturir",
    "hero.subtitle": "KBTU «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының студенті • Электроника және жүйелер әуесқойы",
    "hero.bio": "Мен төменгі деңгейдегі аппараттық инженерияны, қуат электроникасын және бағдарламалық әзірлеуді біріктіретін студент-инженермін. Схема құрастыру мен батареяны басқару тізбектерінен бастап жүйелік бағдарламалауға дейін — есептеу техникасының электрондардан кодқа дейін қалай жұмыс істейтінін зерттеймін.",
    "hero.viewProjects": "Жобаларды көру",
    "hero.contact": "Хабарласу",
    "edu.title": "Білім",
    "edu.kbtu.school": "Қазақстан-Британ техникалық университеті (KBTU)",
    "edu.kbtu.degree": "«Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығы бойынша бакалавриат",
    "edu.kbtu.status": "Қазір оқимын",
    "edu.lyceum.school": "№90 лицей",
    "edu.lyceum.degree": "Орта білім",
    "edu.lyceum.status": "Бітірдім",
    "cw.title": "Аяқталған пәндер",
    "cw.circuits.title": "Электр тізбектерін талдау",
    "cw.circuits.desc": "Кирхгоф заңдары, түйіндік потенциалдар мен контурлық токтар әдістері, RC/RL өтпелі процестері, айнымалы ток векторлық диаграммалары.",
    "cw.arch.title": "Компьютер архитектурасы",
    "cw.arch.desc": "RISC/CISC, конвейерлеу, тармақталуды болжау, жад иерархиясы.",
    "cw.ode.title": "Қарапайым дифференциалдық теңдеулер",
    "cw.ode.desc": "Аналитикалық және сандық әдістер: Эйлер, Рунге — Кутта, Лаплас түрлендірулері.",
    "cw.se.title": "Бағдарламалық инженерия",
    "cw.se.desc": "Талаптарды қадағалау, UML модельдеу, модульдік және мутациялық тестілеу, ЖИ-көмегімен әзірлеу процестері.",
    "proj.title": "Инженерлік жобалар",
    "proj.lifepo4.title": "LiFePO4 негізіндегі 12 В резервтік қорек жүйесі",
    "proj.lifepo4.desc": "Жұмыс станциясын үздіксіз қоректендіру үшін BMS қорғанысы, жуан мыс сымдары, сақтандырғыштары және таза синусоидалы инверторы бар 4S LiFePO4 батарея жинағын жобалап, құрастырдым.",
    "proj.lifepo4.tag1": "4S батарея жинағы",
    "proj.lifepo4.tag2": "BMS қорғанысы",
    "proj.lifepo4.tag3": "Таза синус инверторы",
    "proj.hv.title": "Жоғары кернеулі трансформатор және импульс генераторы",
    "proj.hv.desc": "Көтергіш трансформатор физикасын, диэлектрлік оқшаулауды және импульс генерациясын сынақ стендінде зерттеу үшін майлар оқшаулағышымен көпқабатты екінші реттік орамдарды орадым (оқу-зерттеу жобасы).",
    "proj.hv.tag1": "Орам орау",
    "proj.hv.tag2": "Диэлектрлік оқшаулау",
    "proj.hv.tag3": "Стендтік өлшеулер",
    "proj.smps.title": "Тұрмыстық электроника және ИҚК диагностикасы",
    "proj.smps.desc": "Ақауларды іздеу, схемаларды кері талдау және импульстік қорек көздерін (ИҚК), ноутбук зарядтау тізбектері мен аудио құрылғыларды компонент деңгейінде жөндеу.",
    "proj.smps.tag1": "Ақауларды іздеу",
    "proj.smps.tag2": "Схеманы талдау",
    "proj.smps.tag3": "Компоненттік жөндеу",
    "plans.title": "Қызығушылықтар мен жоспарлар",
    "plans.hobbies.title": "Сабақтан тыс қызығушылықтар",
    "plans.hobbies.item1": "Электрониканы компонент деңгейінде жөндеу",
    "plans.hobbies.item2": "Дене салмағымен күш жаттығулары (калистеника)",
    "plans.hobbies.item3": "Жүйелік бағдарламалау",
    "plans.future.title": "Болашақ жоспарлар",
    "plans.future.item1": "Кірістірілген жүйелерге (embedded) мамандану",
    "plans.future.item2": "Сенімді қуат электроникасы",
    "plans.future.item3": "Аппараттық және бағдарламалық жүйелерді бірлесіп жобалау",
    "contact.title": "Байланыс",
    "contact.intro": "Менімен байланысудың ең жылдам жолы — Telegram. Қысқа әрі нақты хабарламаларға тезірек жауап беремін.",
    "contact.label": "Telegram никнеймі",
    "contact.copy": "Никті көшіру",
    "contact.copied": "Көшірілді!",
    "contact.open": "Telegram-ды ашу",
    "footer.privacy": "Құпиялық туралы мәлімдеме: бұл сайт жеке деректерді жинамайды және қадағалаушы cookie файлдарын қолданбайды. Тақырып пен тіл баптаулары тек браузеріңіздің жергілікті жадында (localStorage) сақталады.",
    "footer.license": "© 2026 Alturir. Бастапқы код MIT лицензиясы бойынша жарияланған."
  }
};

```

Once you apply those edits (and swap `@alturir_dev` in `index.html` to your real Telegram handle if needed), commit the fixes to GitHub — we can then move straight to **Task #06 (12+ tests & traceability table)**, **Task #07 (Agentic Code Review summary)**, and **Task #08 (InfinityFree HTTPS deployment & 400–600 word reflection)**.