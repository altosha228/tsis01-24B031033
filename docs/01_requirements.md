Functional Requirements:
FR-01: Provide complete translations of all UI labels, metadata, and content in Kazakh, Russian and English.
FR-02: Display a persistent language switcher on every view that updates text immediately without page reaload.
FR-03: Present the author’s handle (Alturir), KBTU affiliation, and short engineering bio in the hero section.
FR-04: display chronological education entries for KBTU (Major: Computer hardware & Software) and Lyceum #90
FR-05: List completed university subjects (Foundation of Electrical Engineering, Computer Architecture, Differential Equations, Software Engineering) with accurate summaries.
FR-06: Showcase three hardware projects: 12V LiFePO4 Backup power, High-voltage transformer & Pulse study and Electronics/SMPS Repair.
FR-07: Include sections for hobbies & extracurriculars and future career plans in embedded systems and software development.
FR-08: provide a privacy-safe Telegram contact-link and handle copy-button without exposing a phone number.

Non-functional reqiremennts:
NFR-01 (Responsiveness): Adapt cleanly to desktop and mobile viewpoerts with zero horizontal scroll.
NFR-02 (Usability): Reach any section and switch language within 1 click via sticky navigation.
NFR-03 (Accessiblity): Use semantic HTML-5 landmarks, dynamic <html tag>, visible keyboard shortcuts and WCAG AA contrast 
NFR-04 (Privacy & Security): Omit all PII(real name, address, Phone, ID, Grades); serve strictly over HTTPS with rel=”noopener noreferrer”
NFR-05 (Performance): Keep total page weight under 100 KB with zero external frameworks for sub-second loading.
NFR-06 (Mainainability): Decouple all KK/RU/EN text to l18n.js separate from HTML structure.

User stories & Acceptance Criteria:
US-01 (Language switch): As a visitor, I want to switch between RU, KZ and EN so I can read in my preferred language.
•	AC-01: Given the site is open, when I click KZ, RU or ENG, Then all visible text and <html lang> update immediately and persist in localStorage.
US-02 (Academic profile): As an instructor, I want to verify the student’s university, high school and subjects.
•	AC-02 Given any selected language, When I view Education and Coursework, Then KBTU (Computer Hardware & Software), Lyceum #90, and 4 subjects appear accurately.
US-03 (Project Portfolio): As a recruiter, I want to inspect the author’s practical hardware projects.
•	AC-03: Given the Projects section is visible, When I read the cards, Then technical summaries for LiFePO4 backup power, HV transformer testing, and device repair are displayed.
US-04 (Mobile layout): As a mobile user, I want the layout to fit a phone screen without zoomin.
•	AC-04: Given a 360X800 px viewport, When scrolling all sections, Then scrollwidth <= innerWidth and no elements overlap.
US-05 (Safe contact): As a visitor, I want to reach the author safely without private data leaks.
•	AC-05: Given the contact section, when I click Telegram or copy Handle, then t.me opens safely and zero phone numbers exist in DOM.
US-06 (UTF-8 & Keyboard access): As a user, I want a proper Cyrillic/Kazakh rendering and keyboard navigation.
•	AC-06: Given kz or ru is active, when navigating with tab, than Kazakh letters render cleany and buttons show focus rings.
