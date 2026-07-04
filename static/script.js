(() => {
  const root = document.documentElement;

  // YEAR
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // LIVE SITE PULSE
  const liveClock = document.getElementById("liveClock");
  function updateLiveClock() {
    if (!liveClock) return;
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  updateLiveClock();
  if (liveClock) window.setInterval(updateLiveClock, 30000);

  // THEME
  const themeBtn = document.getElementById("themeToggle");
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "light";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  const themeSelect = document.getElementById("themeSelect");
  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute("content");
  const applyThemePreference = (value) => {
    if (value === "system") {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light");
      localStorage.setItem("themePreference", "system");
      return;
    }
    setTheme(value);
    localStorage.setItem("themePreference", value);
  };

  if (themeSelect) {
    themeSelect.addEventListener("change", async () => {
      const theme = themeSelect.value;
      applyThemePreference(theme);

      await fetch("/api/theme", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken || "",
        },
        body: JSON.stringify({ theme }),
      });
    });
  }

  // LANGUAGE SWITCHER
  const translations = {
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.pricing": "Pricing",
      "nav.quote": "Quote",
      "nav.request": "Project Request",
      "nav.projects": "Projects",
      "nav.dashboard": "Dashboard",
      "nav.admin": "Admin",
      "nav.allPages": "All Pages",
      "nav.testimonials": "Testimonials",
      "nav.caseStudies": "Case Studies",
      "nav.email": "Email Ahmed",
      "nav.profile": "Profile",
      "nav.settings": "Settings",
      "nav.logout": "Logout",
      "nav.login": "Login",
      "nav.signup": "Sign up",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "menu.pages": "Pages",
      "menu.organized": "Organized website links",
      "command.kicker": "Quick navigation",
      "command.title": "Where do you want to go?",
      "command.placeholder": "Search pages and actions",
      "command.home": "Portfolio overview",
      "command.projects": "Selected development work",
      "command.quote": "Estimate a project",
      "command.request": "Send a useful project brief",
      "command.pricing": "Compare starting packages",
      "command.about": "About Ahmed",
      "command.aboutSmall": "Skills and goals",
      "command.allPages": "Complete website directory",
      "footer.description": "Personal portfolio website for Flask, backend, and automation work.",
      "footer.links": "Links",
      "footer.contact": "Contact",
      "ask.title": "Ask Ahmed",
      "ask.subtitle": "Project help",
      "ask.message": "Message",
      "ask.placeholder": "Write your project question...",
      "ask.send": "Send Message",
      "ask.request": "Send brief",
      "ask.quote": "Build a quote",
      "ask.projects": "View projects",
      "ask.empty": "Write a message first.",
      "ask.opened": "Gmail opened. Press Send there.",
      "home.brandCopy": "A Flask portfolio built like a real product.",
      "home.heroSub": "Ahmed builds Flask apps that feel complete: login systems, dashboards, databases, and automation tools with Python.",
      "home.heroDesc": "This portfolio is built as a real Flask project: modular routes, services, database models, secure sessions, CSRF protection, tests, and responsive UI.",
      "home.github": "GitHub",
      "home.youtube": "YouTube",
      "home.tryDashboard": "Try Dashboard",
      "home.tech": "Python | Flask | SQLite | HTML | CSS | JavaScript | Pytest",
      "home.regression": "regression checks",
      "home.blueprints": "Flask blueprints",
      "home.portalFlow": "quote and portal flow",
      "home.controlCenter": "Codac Control Center",
      "home.online": "Online",
      "home.auth": "Auth",
      "home.authText": "Google, Facebook, Local",
      "home.mlQuote": "ML Quote",
      "home.mlQuoteText": "Price, time, risk",
      "home.adminText": "Visitors, logins, leads",
      "home.security": "Security",
      "home.securityText": "CSRF + headers",
      "home.portal": "Portal",
      "home.portalText": "Projects + files",
      "home.proof": "Proof",
      "home.export": "Export",
      "home.pdf": "PDF proposal",
      "home.systemKicker": "Built as a system",
      "home.systemTitle": "More than a profile page.",
      "home.systemSub": "The website now presents Ahmed as someone who can ship real web systems, not only static pages.",
      "home.clientPortal": "Client Portal",
      "home.clientPortalText": "Signup, login, saved quotes, tracked projects, notifications, and private project rooms.",
      "home.quoteEngine": "ML Quote Engine",
      "home.quoteEngineText": "Real prediction flow for project cost, delivery time, package level, and launch risk.",
      "home.adminDesk": "Admin Command Desk",
      "home.adminDeskText": "Visitor analytics, login counts, lead CRM, project status, and saved quote reports.",
      "home.projectProof": "Project proof",
      "home.projectProofText": "Regression coverage for pages, auth, CSRF, dashboard, quote prediction, PDF export, and admin analytics.",
      "home.protectedFlow": "Protected flow",
      "home.protectedFlowText": "Hashed passwords, session checks, CSRF tokens, security headers, and OAuth configuration checks.",
      "home.automation": "Automation",
      "home.mlEstimate": "ML estimate",
      "home.mlEstimateText": "Quote builder predicts package, price, timeline, risk, and success score using local project data.",
      "home.clientTools": "Client tools",
      "home.portalReady": "Portal ready",
      "home.portalReadyText": "Saved quotes, project rooms, milestones, files, messages, notifications, and admin lead tracking.",
      "home.demoKicker": "Live demo feeling",
      "home.demoTitle": "Show the project like a real app.",
      "home.demoText": "The website now has a darker product showcase section, proof blocks, a command-center hero, and a floating helper so visitors understand that this is a working Flask system.",
      "home.openDashboard": "Open Dashboard",
      "home.watchChannel": "Watch Channel",
      "home.whatBuild": "What I Build",
      "home.whatBuildSub": "Small projects, finished properly: UI, backend, validation, database, and tests.",
      "home.flaskApps": "Flask Web Apps",
      "home.flaskAppsText": "Multi-page apps with clean routes, templates, protected pages, forms, and reusable service logic.",
      "home.authDash": "Auth & Dashboards",
      "home.authDashText": "Signup, login, hashed passwords, sessions, account pages, settings, and user-friendly dashboard flows.",
      "home.automationTools": "Automation Tools",
      "home.automationToolsText": "Python scripts and small utilities for repetitive tasks, data cleanup, reports, and workflow shortcuts.",
      "home.featuredWork": "Featured Work",
      "home.featuredWorkSub": "Three focused projects that show frontend polish plus backend thinking.",
      "home.projectAuth": "Portfolio Auth System",
      "home.projectAuthText": "Flask account system with SQLite users, hashed passwords, CSRF tokens, dashboard, profile, and tests.",
      "home.caseStudy": "Case Study",
      "home.restaurant": "Restaurant Ordering App",
      "home.restaurantText": "Menu, cart, order summary, and admin-ready structure for a restaurant workflow built with Flask.",
      "home.automationKit": "Python Automation Kit",
      "home.automationKitText": "Command-line tools for file cleanup, Excel-style reports, and repeatable productivity tasks.",
      "home.howWork": "How I Work",
      "home.finishStrong": "Build Small, Finish Strong",
      "home.finishStrongText": "I focus on complete features: routes, validation, UI states, database behavior, and tests.",
      "home.learnPublic": "Learn in Public",
      "home.learnPublicText": "Every project becomes a better version of the last one: cleaner structure, clearer UI, and safer code.",
      "home.faq": "FAQ",
      "home.faqStrongQ": "What is your strongest skill right now?",
      "home.faqStrongA": "Python and Flask backend development, especially authentication, routes, database-backed pages, and practical tools.",
      "home.faqNextQ": "What are you improving next?",
      "home.faqNextA": "Real deployments, stronger project screenshots, CI, PostgreSQL, and deeper frontend polish.",
      "home.faqDeployQ": "Can this portfolio be deployed?",
      "home.faqDeployA": "Yes. It includes production notes, environment-based secrets, tests, and a WSGI server option for Windows.",
      "home.readyTitle": "Ready to build the next project.",
      "home.readyText": "Send a message, review the code, or open the dashboard demo to see the app flow.",
      "home.tryDemo": "Try Demo",
    },
    ar: {
      "nav.home": "الرئيسية",
      "nav.about": "عن أحمد",
      "nav.pricing": "الأسعار",
      "nav.quote": "تقدير مشروع",
      "nav.request": "طلب مشروع",
      "nav.projects": "المشاريع",
      "nav.dashboard": "لوحة التحكم",
      "nav.admin": "الإدارة",
      "nav.allPages": "كل الصفحات",
      "nav.testimonials": "آراء العملاء",
      "nav.caseStudies": "دراسات حالة",
      "nav.email": "راسل أحمد",
      "nav.profile": "الملف الشخصي",
      "nav.settings": "الإعدادات",
      "nav.logout": "تسجيل الخروج",
      "nav.login": "دخول",
      "nav.signup": "إنشاء حساب",
      "theme.light": "فاتح",
      "theme.dark": "داكن",
      "menu.pages": "الصفحات",
      "menu.organized": "روابط الموقع منظمة",
      "command.kicker": "تنقل سريع",
      "command.title": "إلى أين تريد الذهاب؟",
      "command.placeholder": "ابحث في الصفحات والإجراءات",
      "command.home": "نظرة عامة على البورتفوليو",
      "command.projects": "أعمال تطوير مختارة",
      "command.quote": "احسب تكلفة مشروع",
      "command.request": "أرسل ملخص مشروع مفيد",
      "command.pricing": "قارن الباقات",
      "command.about": "عن أحمد",
      "command.aboutSmall": "المهارات والأهداف",
      "command.allPages": "دليل كامل للموقع",
      "footer.description": "موقع بورتفوليو شخصي لأعمال Flask والباك إند والأتمتة.",
      "footer.links": "روابط",
      "footer.contact": "تواصل",
      "ask.title": "اسأل أحمد",
      "ask.subtitle": "مساعدة مشروع",
      "ask.message": "الرسالة",
      "ask.placeholder": "اكتب سؤال مشروعك...",
      "ask.send": "إرسال الرسالة",
      "ask.request": "أرسل ملخص",
      "ask.quote": "ابن تقدير سعر",
      "ask.projects": "شاهد المشاريع",
      "ask.empty": "اكتب رسالة أولاً.",
      "ask.opened": "تم فتح Gmail. اضغط إرسال هناك.",
      "home.brandCopy": "بورتفوليو Flask مبني كمنتج حقيقي.",
      "home.heroSub": "أحمد يبني تطبيقات Flask كاملة: تسجيل دخول، لوحات تحكم، قواعد بيانات، وأدوات أتمتة ببايثون.",
      "home.heroDesc": "هذا البورتفوليو مشروع Flask حقيقي: مسارات منظمة، خدمات، موديلات قاعدة بيانات، جلسات آمنة، CSRF، اختبارات، وواجهة متجاوبة.",
      "home.github": "جيت هب",
      "home.youtube": "يوتيوب",
      "home.tryDashboard": "جرب لوحة التحكم",
      "home.tech": "Python | Flask | SQLite | HTML | CSS | JavaScript | Pytest",
      "home.regression": "اختبارات رجوع",
      "home.blueprints": "Blueprints في Flask",
      "home.portalFlow": "تقدير ومتابعة مشروع",
      "home.controlCenter": "مركز تحكم Codac",
      "home.online": "متصل",
      "home.auth": "الحسابات",
      "home.authText": "Google, Facebook, Local",
      "home.mlQuote": "تقدير ML",
      "home.mlQuoteText": "السعر، الوقت، المخاطر",
      "home.adminText": "زوار، دخول، عملاء محتملين",
      "home.security": "الأمان",
      "home.securityText": "CSRF + Headers",
      "home.portal": "البوابة",
      "home.portalText": "مشاريع + ملفات",
      "home.proof": "إثبات",
      "home.export": "تصدير",
      "home.pdf": "عرض PDF",
      "home.systemKicker": "مبني كنظام",
      "home.systemTitle": "أكثر من صفحة شخصية.",
      "home.systemSub": "الموقع يعرض أحمد كشخص يقدر يبني أنظمة ويب حقيقية، وليس صفحات ثابتة فقط.",
      "home.clientPortal": "بوابة العملاء",
      "home.clientPortalText": "إنشاء حساب، دخول، عروض محفوظة، مشاريع متابعة، إشعارات، وغرف مشاريع خاصة.",
      "home.quoteEngine": "محرك تقدير ML",
      "home.quoteEngineText": "تدفق تقدير حقيقي لتكلفة المشروع، وقت التسليم، مستوى الباقة، ومخاطر الإطلاق.",
      "home.adminDesk": "مكتب إدارة قوي",
      "home.adminDeskText": "تحليلات الزوار، عدد الدخول، CRM للطلبات، حالة المشاريع، وتقارير العروض.",
      "home.projectProof": "إثبات المشروع",
      "home.projectProofText": "اختبارات تغطي الصفحات، الدخول، CSRF، لوحة التحكم، التقدير، PDF، وتحليلات الإدارة.",
      "home.protectedFlow": "تدفق محمي",
      "home.protectedFlowText": "كلمات مرور مشفرة، فحص جلسات، CSRF، هيدرز أمان، وفحص إعداد OAuth.",
      "home.automation": "الأتمتة",
      "home.mlEstimate": "تقدير ذكي",
      "home.mlEstimateText": "محرك التقدير يتوقع الباقة والسعر والمدة والمخاطر ونسبة النجاح من بيانات محلية.",
      "home.clientTools": "أدوات العملاء",
      "home.portalReady": "بوابة جاهزة",
      "home.portalReadyText": "عروض محفوظة، غرف مشاريع، مراحل، ملفات، رسائل، إشعارات، وتتبع عملاء.",
      "home.demoKicker": "إحساس ديمو حي",
      "home.demoTitle": "اعرض المشروع كتطبيق حقيقي.",
      "home.demoText": "الموقع الآن فيه عرض منتج داكن، بلوكات إثبات، هيرو يشبه مركز تحكم، ومساعد عائم يوضح أنه نظام Flask يعمل فعلاً.",
      "home.openDashboard": "افتح لوحة التحكم",
      "home.watchChannel": "شاهد القناة",
      "home.whatBuild": "ماذا أبني",
      "home.whatBuildSub": "مشاريع صغيرة مكتملة صح: واجهة، باك إند، تحقق، قاعدة بيانات، واختبارات.",
      "home.flaskApps": "تطبيقات Flask",
      "home.flaskAppsText": "تطبيقات متعددة الصفحات بمسارات نظيفة وقوالب وصفحات محمية ونماذج ومنطق خدمات قابل لإعادة الاستخدام.",
      "home.authDash": "تسجيل دخول ولوحات تحكم",
      "home.authDashText": "إنشاء حساب، دخول، تشفير كلمات مرور، جلسات، صفحات حساب، إعدادات، وتجربة لوحة تحكم واضحة.",
      "home.automationTools": "أدوات أتمتة",
      "home.automationToolsText": "سكريبتات بايثون وأدوات صغيرة للمهام المتكررة، تنظيف البيانات، التقارير، وتسريع العمل.",
      "home.featuredWork": "أعمال مميزة",
      "home.featuredWorkSub": "ثلاثة مشاريع مركزة تعرض قوة الواجهة مع تفكير باك إند حقيقي.",
      "home.projectAuth": "نظام حسابات للبورتفوليو",
      "home.projectAuthText": "نظام حسابات Flask مع مستخدمين SQLite، كلمات مرور مشفرة، CSRF، لوحة تحكم، ملف شخصي، واختبارات.",
      "home.caseStudy": "دراسة حالة",
      "home.restaurant": "تطبيق طلبات مطعم",
      "home.restaurantText": "قائمة، سلة، ملخص طلب، وهيكل جاهز للإدارة لتدفق مطعم مبني بـ Flask.",
      "home.automationKit": "حزمة أتمتة بايثون",
      "home.automationKitText": "أدوات سطر أوامر لتنظيف الملفات، تقارير شبيهة Excel، ومهام إنتاجية قابلة للتكرار.",
      "home.howWork": "طريقة العمل",
      "home.finishStrong": "ابن صغيراً وأنه بقوة",
      "home.finishStrongText": "أركز على ميزات كاملة: مسارات، تحقق، حالات واجهة، قاعدة بيانات، واختبارات.",
      "home.learnPublic": "تعلم علني",
      "home.learnPublicText": "كل مشروع يصبح نسخة أفضل من السابق: هيكل أنظف، واجهة أوضح، وكود أكثر أماناً.",
      "home.faq": "أسئلة شائعة",
      "home.faqStrongQ": "ما أقوى مهارة لديك الآن؟",
      "home.faqStrongA": "تطوير باك إند ببايثون وFlask، خصوصاً تسجيل الدخول، المسارات، صفحات قاعدة البيانات، والأدوات العملية.",
      "home.faqNextQ": "ما الذي تطوره بعد ذلك؟",
      "home.faqNextA": "النشر الحقيقي، صور أقوى للمشاريع، CI، PostgreSQL، وتحسينات أعمق للواجهة.",
      "home.faqDeployQ": "هل يمكن نشر هذا البورتفوليو؟",
      "home.faqDeployA": "نعم. يحتوي على ملاحظات إنتاج، أسرار من البيئة، اختبارات، وخيار WSGI على ويندوز.",
      "home.readyTitle": "جاهز نبني المشروع القادم.",
      "home.readyText": "أرسل رسالة، راجع الكود، أو افتح ديمو لوحة التحكم لترى تدفق التطبيق.",
      "home.tryDemo": "جرب الديمو",
    },
    fr: {
      "nav.home": "Accueil",
      "nav.about": "A propos",
      "nav.pricing": "Tarifs",
      "nav.quote": "Devis",
      "nav.request": "Demande projet",
      "nav.projects": "Projets",
      "nav.dashboard": "Tableau",
      "nav.admin": "Admin",
      "nav.allPages": "Toutes les pages",
      "nav.testimonials": "Avis",
      "nav.caseStudies": "Etudes de cas",
      "nav.email": "Ecrire a Ahmed",
      "nav.profile": "Profil",
      "nav.settings": "Parametres",
      "nav.logout": "Deconnexion",
      "nav.login": "Connexion",
      "nav.signup": "Inscription",
      "theme.light": "Clair",
      "theme.dark": "Sombre",
      "menu.pages": "Pages",
      "menu.organized": "Liens organises",
      "command.kicker": "Navigation rapide",
      "command.title": "Ou voulez-vous aller ?",
      "command.placeholder": "Chercher pages et actions",
      "command.home": "Vue du portfolio",
      "command.projects": "Travaux selectionnes",
      "command.quote": "Estimer un projet",
      "command.request": "Envoyer un brief utile",
      "command.pricing": "Comparer les packs",
      "command.about": "A propos d'Ahmed",
      "command.aboutSmall": "Competences et objectifs",
      "command.allPages": "Annuaire complet",
      "footer.description": "Portfolio personnel pour Flask, backend et automatisation.",
      "footer.links": "Liens",
      "footer.contact": "Contact",
      "ask.title": "Demander a Ahmed",
      "ask.subtitle": "Aide projet",
      "ask.message": "Message",
      "ask.placeholder": "Ecrivez votre question...",
      "ask.send": "Envoyer",
      "ask.request": "Envoyer un brief",
      "ask.quote": "Creer un devis",
      "ask.projects": "Voir les projets",
      "ask.empty": "Ecrivez d'abord un message.",
      "ask.opened": "Gmail est ouvert. Appuyez sur Envoyer.",
      "home.brandCopy": "Un portfolio Flask construit comme un vrai produit.",
      "home.heroSub": "Ahmed construit des apps Flask completes : login, dashboards, bases de donnees et outils Python.",
      "home.heroDesc": "Ce portfolio est un vrai projet Flask : routes modulaires, services, modeles, sessions securisees, CSRF, tests et UI responsive.",
      "home.github": "GitHub",
      "home.youtube": "YouTube",
      "home.tryDashboard": "Essayer le tableau",
      "home.tech": "Python | Flask | SQLite | HTML | CSS | JavaScript | Pytest",
      "home.regression": "tests de regression",
      "home.blueprints": "blueprints Flask",
      "home.portalFlow": "devis et portail",
      "home.controlCenter": "Centre de controle Codac",
      "home.online": "En ligne",
      "home.auth": "Auth",
      "home.authText": "Google, Facebook, Local",
      "home.mlQuote": "Devis ML",
      "home.mlQuoteText": "Prix, temps, risque",
      "home.adminText": "Visiteurs, logins, leads",
      "home.security": "Securite",
      "home.securityText": "CSRF + headers",
      "home.portal": "Portail",
      "home.portalText": "Projets + fichiers",
      "home.proof": "Preuve",
      "home.export": "Export",
      "home.pdf": "Proposition PDF",
      "home.systemKicker": "Construit comme un systeme",
      "home.systemTitle": "Plus qu'une page profil.",
      "home.systemSub": "Le site presente Ahmed comme quelqu'un qui livre de vrais systemes web, pas seulement des pages statiques.",
      "home.clientPortal": "Portail client",
      "home.clientPortalText": "Inscription, connexion, devis sauvegardes, projets suivis, notifications et espaces prives.",
      "home.quoteEngine": "Moteur de devis ML",
      "home.quoteEngineText": "Prediction du cout, delai, niveau du pack et risque de lancement.",
      "home.adminDesk": "Bureau admin",
      "home.adminDeskText": "Analytique visiteurs, logins, CRM leads, statuts projets et rapports de devis.",
      "home.projectProof": "Preuve projet",
      "home.projectProofText": "Tests pour pages, auth, CSRF, dashboard, devis, export PDF et admin analytics.",
      "home.protectedFlow": "Flux protege",
      "home.protectedFlowText": "Mots de passe haches, sessions, CSRF, headers securite et verifications OAuth.",
      "home.automation": "Automatisation",
      "home.mlEstimate": "Estimation ML",
      "home.mlEstimateText": "Le devis predit pack, prix, delai, risque et score de succes avec donnees locales.",
      "home.clientTools": "Outils client",
      "home.portalReady": "Portail pret",
      "home.portalReadyText": "Devis, salles projet, jalons, fichiers, messages, notifications et suivi leads.",
      "home.demoKicker": "Sensation demo live",
      "home.demoTitle": "Montrez le projet comme une vraie app.",
      "home.demoText": "Le site a maintenant une section produit sombre, des preuves, un hero centre de controle et une aide flottante.",
      "home.openDashboard": "Ouvrir le tableau",
      "home.watchChannel": "Voir la chaine",
      "home.whatBuild": "Ce que je construis",
      "home.whatBuildSub": "Petits projets bien finis : UI, backend, validation, base de donnees et tests.",
      "home.flaskApps": "Apps web Flask",
      "home.flaskAppsText": "Apps multi-pages avec routes propres, templates, pages protegees, formulaires et logique reutilisable.",
      "home.authDash": "Auth et dashboards",
      "home.authDashText": "Inscription, connexion, mots de passe haches, sessions, compte, parametres et dashboards simples.",
      "home.automationTools": "Outils d'automatisation",
      "home.automationToolsText": "Scripts Python et outils pour taches repetitives, nettoyage, rapports et productivite.",
      "home.featuredWork": "Travaux en vedette",
      "home.featuredWorkSub": "Trois projets qui montrent une UI soignee et une vraie pensee backend.",
      "home.projectAuth": "Systeme auth portfolio",
      "home.projectAuthText": "Systeme Flask avec utilisateurs SQLite, mots de passe haches, CSRF, dashboard, profil et tests.",
      "home.caseStudy": "Etude de cas",
      "home.restaurant": "App commande restaurant",
      "home.restaurantText": "Menu, panier, resume commande et structure admin-ready pour un workflow restaurant Flask.",
      "home.automationKit": "Kit automation Python",
      "home.automationKitText": "Outils CLI pour nettoyer les fichiers, creer des rapports et automatiser les taches.",
      "home.howWork": "Ma methode",
      "home.finishStrong": "Petit scope, forte finition",
      "home.finishStrongText": "Je termine les vraies fonctions : routes, validation, etats UI, donnees et tests.",
      "home.learnPublic": "Apprendre en public",
      "home.learnPublicText": "Chaque projet devient plus propre, plus clair et plus sur que le precedent.",
      "home.faq": "FAQ",
      "home.faqStrongQ": "Quelle est ta competence la plus forte ?",
      "home.faqStrongA": "Backend Python et Flask, surtout auth, routes, pages avec base de donnees et outils pratiques.",
      "home.faqNextQ": "Qu'est-ce que tu ameliores ensuite ?",
      "home.faqNextA": "Deploiements reels, meilleures captures, CI, PostgreSQL et polish frontend.",
      "home.faqDeployQ": "Ce portfolio peut-il etre deploye ?",
      "home.faqDeployA": "Oui. Il inclut notes production, secrets via environnement, tests et option WSGI Windows.",
      "home.readyTitle": "Pret a construire le prochain projet.",
      "home.readyText": "Envoyez un message, regardez le code ou ouvrez le dashboard demo pour voir le flux.",
      "home.tryDemo": "Essayer la demo",
    },
  };

  let activeLanguage = localStorage.getItem("siteLanguage") || "en";
  function translate(key) {
    return translations[activeLanguage]?.[key] || translations.en[key] || key;
  }

  function applyLanguage(language) {
    activeLanguage = translations[language] ? language : "en";
    root.lang = activeLanguage;
    root.dir = activeLanguage === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-lang", activeLanguage);
    localStorage.setItem("siteLanguage", activeLanguage);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      const value = translate(key);
      if (value) node.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      const value = translate(key);
      if (value) node.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.langOption === activeLanguage));
    });
  }

  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.langOption));
  });
  applyLanguage(activeLanguage);

  // DROPDOWNS
  const dotsBtn = document.getElementById("dotsBtn");
  const dotsMenu = document.getElementById("dotsMenu");
  const avatarBtn = document.getElementById("avatarBtn");
  const avatarMenu = document.getElementById("avatarMenu");

  function closeDropdowns() {
    if (dotsMenu) dotsMenu.classList.remove("open");
    if (avatarMenu) avatarMenu.classList.remove("open");
    dotsBtn?.setAttribute("aria-expanded", "false");
    avatarBtn?.setAttribute("aria-expanded", "false");
    dotsMenu?.setAttribute("aria-hidden", "true");
    avatarMenu?.setAttribute("aria-hidden", "true");
  }

  if (dotsBtn && dotsMenu) {
    dotsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dotsMenu.classList.toggle("open");
      if (open && avatarMenu) avatarMenu.classList.remove("open");
      dotsBtn.setAttribute("aria-expanded", String(open));
      dotsMenu.setAttribute("aria-hidden", String(!open));
      avatarBtn?.setAttribute("aria-expanded", "false");
      avatarMenu?.setAttribute("aria-hidden", "true");
    });
  }

  if (avatarBtn && avatarMenu) {
    avatarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = avatarMenu.classList.toggle("open");
      if (open && dotsMenu) dotsMenu.classList.remove("open");
      avatarBtn.setAttribute("aria-expanded", String(open));
      avatarMenu.setAttribute("aria-hidden", String(!open));
      dotsBtn?.setAttribute("aria-expanded", "false");
      dotsMenu?.setAttribute("aria-hidden", "true");
    });
  }

  document.addEventListener("click", closeDropdowns);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDropdowns();
  });

  // GLOBAL COMMAND PALETTE
  const commandBtn = document.getElementById("commandBtn");
  const commandPalette = document.getElementById("commandPalette");
  const commandInput = document.getElementById("commandInput");
  const commandEmpty = document.getElementById("commandEmpty");
  const commandItems = Array.from(document.querySelectorAll(".commandItem"));
  const commandGroupLabels = Array.from(document.querySelectorAll(".commandGroupLabel"));
  let activeCommandIndex = 0;

  function visibleCommandItems() {
    return commandItems.filter((item) => !item.hidden);
  }

  function highlightCommand(index) {
    const visible = visibleCommandItems();
    commandItems.forEach((item) => item.classList.remove("is-active"));
    if (!visible.length) return;
    activeCommandIndex = Math.max(0, Math.min(index, visible.length - 1));
    visible[activeCommandIndex].classList.add("is-active");
    visible[activeCommandIndex].scrollIntoView({ block: "nearest" });
  }

  function filterCommands() {
    const query = (commandInput?.value || "").trim().toLowerCase();
    commandItems.forEach((item) => {
      const searchable = `${item.textContent} ${item.dataset.commandKeywords || ""}`.toLowerCase();
      item.hidden = Boolean(query) && !searchable.includes(query);
    });
    commandGroupLabels.forEach((label) => {
      let hasVisibleItem = false;
      let node = label.nextElementSibling;
      while (node && !node.classList.contains("commandGroupLabel")) {
        if (node.classList.contains("commandItem") && !node.hidden) {
          hasVisibleItem = true;
          break;
        }
        node = node.nextElementSibling;
      }
      label.hidden = Boolean(query) && !hasVisibleItem;
    });
    if (commandEmpty) commandEmpty.hidden = visibleCommandItems().length > 0;
    activeCommandIndex = 0;
    highlightCommand(0);
  }

  function openCommandPalette() {
    if (!commandPalette) return;
    closeDropdowns();
    commandPalette.classList.add("is-open");
    commandPalette.setAttribute("aria-hidden", "false");
    commandBtn?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (commandInput) {
      commandInput.value = "";
      filterCommands();
      window.setTimeout(() => commandInput.focus(), 40);
    }
  }

  function closeCommandPalette() {
    if (!commandPalette) return;
    commandPalette.classList.remove("is-open");
    commandPalette.setAttribute("aria-hidden", "true");
    commandBtn?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    commandBtn?.focus();
  }

  commandBtn?.addEventListener("click", openCommandPalette);
  commandPalette?.querySelectorAll("[data-command-close]").forEach((button) => {
    button.addEventListener("click", closeCommandPalette);
  });
  commandItems.forEach((item) => item.addEventListener("click", closeCommandPalette));
  commandInput?.addEventListener("input", filterCommands);
  commandInput?.addEventListener("keydown", (event) => {
    const visible = visibleCommandItems();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      highlightCommand((activeCommandIndex + 1) % Math.max(visible.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      highlightCommand((activeCommandIndex - 1 + visible.length) % Math.max(visible.length, 1));
    } else if (event.key === "Enter" && visible[activeCommandIndex]) {
      event.preventDefault();
      visible[activeCommandIndex].click();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openCommandPalette();
    } else if (event.key === "Escape" && commandPalette?.classList.contains("is-open")) {
      closeCommandPalette();
    }
  });

  // MOBILE MENU (pages + close)
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = document.getElementById("closeMenu");

  function openMobile() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("isOpen");
    mobileMenu.setAttribute("aria-hidden", "false");
    if (hamburger) hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobile() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("isOpen");
    mobileMenu.setAttribute("aria-hidden", "true");
    if (hamburger) hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (hamburger) hamburger.addEventListener("click", openMobile);
  if (closeMenu) closeMenu.addEventListener("click", closeMobile);

  if (mobileMenu) {
    mobileMenu.addEventListener("click", (e) => {
      if (e.target === mobileMenu) closeMobile(); // click outside panel
    });

    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeMobile);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobile();
  });

  // BACK TO TOP
  const toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 450) toTop.classList.add("show");
      else toTop.classList.remove("show");
    });
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // FLOATING HELP
  const askHelper = document.getElementById("askHelper");
  const askHelperToggle = document.getElementById("askHelperToggle");
  const askHelperPanel = document.getElementById("askHelperPanel");
  const askHelperClose = document.getElementById("askHelperClose");
  const askHelperForm = document.getElementById("askHelperForm");
  const askHelperMessage = document.getElementById("askHelperMessage");
  const askHelperStatus = document.getElementById("askHelperStatus");
  if (askHelper && askHelperToggle && askHelperPanel) {
    function closeAskHelper() {
      askHelper.classList.remove("is-open");
      document.body.classList.remove("askHelperOpen");
      askHelperToggle.setAttribute("aria-expanded", "false");
      askHelperPanel.hidden = true;
      askHelperPanel.style.display = "none";
    }

    function openAskHelper() {
      askHelper.classList.add("is-open");
      document.body.classList.add("askHelperOpen");
      askHelperToggle.setAttribute("aria-expanded", "true");
      askHelperPanel.hidden = false;
      askHelperPanel.style.display = "";
    }

    askHelperToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const open = !askHelper.classList.contains("is-open");
      if (open) openAskHelper();
      else closeAskHelper();
    });

    askHelperPanel.addEventListener("click", (event) => {
      event.stopPropagation();
    });

    function handleAskHelperClose(event) {
      event.preventDefault();
      event.stopPropagation();
      closeAskHelper();
      askHelperToggle.focus();
    }

    askHelper.querySelectorAll("[data-ask-helper-close]").forEach((button) => {
      button.addEventListener("click", handleAskHelperClose);
    });

    askHelperClose?.addEventListener("pointerup", handleAskHelperClose);

    document.addEventListener(
      "click",
      (event) => {
        if (event.target.closest("[data-ask-helper-close]")) {
          handleAskHelperClose(event);
        }
      },
      true,
    );

    askHelperPanel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeAskHelper);
    });

    document.addEventListener("click", (event) => {
      if (!askHelper.contains(event.target)) closeAskHelper();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeAskHelper();
    });
  }

  if (askHelperForm && askHelperMessage) {
    askHelperForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = askHelperMessage.value.trim();
      if (!message) {
        if (askHelperStatus) askHelperStatus.textContent = translate("ask.empty");
        askHelperMessage.focus();
        return;
      }

      const body = [
        "Hi Ahmed,",
        "",
        message,
        "",
        `Page: ${window.location.href}`,
      ].join("\n");

      const params = new URLSearchParams({
        view: "cm",
        fs: "1",
        to: askHelperForm.dataset.contactEmail || "",
        su: "Project help request",
        body,
      });

      window.open(`https://mail.google.com/mail/?${params.toString()}`, "_blank", "noopener,noreferrer");
      if (askHelperStatus) askHelperStatus.textContent = translate("ask.opened");
    });
  }

  // SECRET OFFER
  const secretOfferForm = document.getElementById("secretOfferForm");
  const secretOfferCode = document.getElementById("secretOfferCode");
  const secretOfferResult = document.getElementById("secretOfferResult");
  if (secretOfferForm && secretOfferCode && secretOfferResult) {
    secretOfferForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      secretOfferResult.hidden = false;
      secretOfferResult.className = "secretOfferResult";
      secretOfferResult.textContent = "Checking code...";

      const response = await fetch("/api/secret-offer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken || "",
        },
        body: JSON.stringify({ code: secretOfferCode.value }),
      });

      const payload = await response.json();
      if (!payload.ok) {
        secretOfferResult.classList.add("secretOfferResult--error");
        secretOfferResult.textContent = payload.error || "Invalid secret code.";
        return;
      }

      const items = payload.offer.includes.map((item) => `<li>${item}</li>`).join("");
      secretOfferResult.classList.add("secretOfferResult--success");
      secretOfferResult.innerHTML = `
        <div class="secretOfferPrice">${payload.offer.price}</div>
        <strong>${payload.offer.name}</strong>
        <ul>${items}</ul>
      `;
    });
  }

  // PROJECT BLUEPRINT STUDIO
  const blueprintForm = document.getElementById("blueprintForm");
  const blueprintOutput = document.getElementById("blueprintOutput");
  const blueprintStatus = document.getElementById("blueprintStatus");

  function listMarkup(items) {
    return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  function renderBlueprint(blueprint) {
    if (!blueprintOutput) return;
    const roadmap = blueprint.roadmap
      .map((step, index) => `
        <div class="blueprintRoadmap__step">
          <span>${index + 1}</span>
          <div><strong>${step.phase}</strong><small>${step.work}</small></div>
        </div>
      `)
      .join("");
    const mailBody = [
      "Hi Ahmed,",
      "",
      "I generated this project blueprint:",
      blueprint.summary,
      "",
      `Project type: ${blueprint.project_type}`,
      `Score: ${blueprint.score}/100`,
      `Pages: ${blueprint.pages.join(", ")}`,
      `Features: ${blueprint.features.join(", ")}`,
      `Stack: ${blueprint.stack.join(", ")}`,
      "",
      "Roadmap:",
      ...blueprint.roadmap.map((step) => `- ${step.phase}: ${step.work}`),
    ].join("\n");
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: blueprintForm?.dataset.contactEmail || "",
      su: "Project blueprint request",
      body: mailBody,
    });

    blueprintOutput.innerHTML = `
      <div class="blueprintScore">
        <span>${blueprint.score}</span>
        <div>
          <strong>${blueprint.project_type}</strong>
          <small>${blueprint.summary}</small>
        </div>
      </div>

      <div class="blueprintColumns">
        <section><h3>Recommended pages</h3>${listMarkup(blueprint.pages)}</section>
        <section><h3>Core features</h3>${listMarkup(blueprint.features)}</section>
        <section><h3>Tech stack</h3>${listMarkup(blueprint.stack)}</section>
        <section><h3>Launch checklist</h3>${listMarkup(blueprint.launch_checklist)}</section>
      </div>

      <section class="blueprintRoadmap">
        <h3>Build roadmap</h3>
        ${roadmap}
      </section>

      <section class="blueprintRisks">
        <h3>Risks to watch</h3>
        ${listMarkup(blueprint.risks)}
      </section>

      <a class="btn btn--primary w100" href="https://mail.google.com/mail/?${params.toString()}" target="_blank" rel="noopener noreferrer">
        Send This Blueprint To Ahmed
      </a>
    `;
  }

  if (blueprintForm && blueprintOutput) {
    blueprintForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (blueprintStatus) blueprintStatus.textContent = "Generating blueprint...";
      const formData = new FormData(blueprintForm);
      const payload = Object.fromEntries(formData.entries());

      const response = await fetch("/api/project-blueprint", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken || "",
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!data.ok) {
        if (blueprintStatus) blueprintStatus.textContent = data.error || "Could not generate blueprint.";
        return;
      }
      if (blueprintStatus) blueprintStatus.textContent = "Blueprint ready.";
      renderBlueprint(data.blueprint);
    });
  }

  // FIRST-TIME DASHBOARD TOUR
  const tour = document.getElementById("onboardingTour");
  const tourTitle = document.getElementById("onboardingTitle");
  const tourBody = document.getElementById("onboardingBody");
  const tourCount = document.getElementById("onboardingCount");
  const tourBar = document.getElementById("onboardingBar");
  const tourBack = document.getElementById("onboardingBack");
  const tourNext = document.getElementById("onboardingNext");
  const tourSteps = [
    {
      target: "overview",
      title: "Welcome to your dashboard",
      body: "This is your home base after signup. You can return here to manage your account, find quick links, and unlock private website features.",
    },
    {
      target: "stats",
      title: "Quick profile summary",
      body: "These cards show a fast snapshot of the portfolio: projects, core skills, and active status.",
    },
    {
      target: "links",
      title: "Move around faster",
      body: "Quick links help you jump to public pages, settings, profile, and admin tools when your account has access.",
    },
    {
      target: "offer",
      title: "Private offer area",
      body: "Use the secret code feature to reveal a special package price. This is a demo of protected user-only functionality.",
    },
    {
      target: "actions",
      title: "Account actions",
      body: "Use these buttons to update your profile, open admin tools, or return to the project showcase.",
    },
  ];
  let tourIndex = 0;

  function clearTourFocus() {
    document.querySelectorAll(".tourFocus").forEach((node) => node.classList.remove("tourFocus"));
  }

  async function completeTour() {
    clearTourFocus();
    if (tour) {
      tour.classList.remove("isOpen");
      tour.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";

    await fetch("/api/onboarding/complete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": csrfToken || "",
      },
      body: "{}",
    }).catch(() => {});
  }

  function renderTourStep() {
    if (!tour || !tourTitle || !tourBody || !tourCount || !tourBar || !tourBack || !tourNext) return;
    const step = tourSteps[tourIndex];
    clearTourFocus();

    const target = document.querySelector(`[data-tour-target="${step.target}"]`);
    if (target) {
      target.classList.add("tourFocus");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    tourTitle.textContent = step.title;
    tourBody.textContent = step.body;
    tourCount.textContent = `${tourIndex + 1} of ${tourSteps.length}`;
    tourBar.style.width = `${((tourIndex + 1) / tourSteps.length) * 100}%`;
    tourBack.disabled = tourIndex === 0;
    tourNext.textContent = tourIndex === tourSteps.length - 1 ? "Finish" : "Next";
  }

  if (tour) {
    window.setTimeout(() => {
      tour.classList.add("isOpen");
      tour.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderTourStep();
    }, 450);

    if (tourBack) {
      tourBack.addEventListener("click", () => {
        tourIndex = Math.max(0, tourIndex - 1);
        renderTourStep();
      });
    }
    if (tourNext) {
      tourNext.addEventListener("click", () => {
        if (tourIndex >= tourSteps.length - 1) {
          completeTour();
          return;
        }
        tourIndex += 1;
        renderTourStep();
      });
    }
    tour.querySelectorAll("[data-tour-close]").forEach((button) => {
      button.addEventListener("click", completeTour);
    });
  }

  // PROJECT QUOTE BUILDER
  const quoteForm = document.getElementById("quoteForm");
  const quotePrice = document.getElementById("quotePrice");
  const quoteTime = document.getElementById("quoteTime");
  const quoteStack = document.getElementById("quoteStack");
  const quoteIncludes = document.getElementById("quoteIncludes");
  const quoteComplexity = document.getElementById("quoteComplexity");
  const quoteEmail = document.getElementById("quoteEmail");
  const quoteReset = document.getElementById("quoteReset");
  const quoteBudget = document.getElementById("quoteBudget");
  const proposalDownload = document.getElementById("proposalDownload");
  const mlPredict = document.getElementById("mlPredict");
  const saveQuote = document.getElementById("saveQuote");
  const saveQuoteStatus = document.getElementById("saveQuoteStatus");
  const mlSuccessScore = document.getElementById("mlSuccessScore");
  const mlPackage = document.getElementById("mlPackage");
  const mlRisk = document.getElementById("mlRisk");
  const mlModel = document.getElementById("mlModel");
  const mlAdvice = document.getElementById("mlAdvice");
  const roadmapTotal = document.getElementById("roadmapTotal");
  const roadmapTimeline = document.getElementById("roadmapTimeline");
  const roadmapChecklist = document.getElementById("roadmapChecklist");
  let latestMlPrediction = null;
  let latestPredictionId = null;
  let mlTimer = null;

  const quoteTypes = {
    portfolio: {
      label: "Portfolio website",
      min: 35,
      max: 60,
      daysMin: 2,
      daysMax: 4,
      stack: "HTML, CSS, JavaScript, Flask",
      includes: ["Responsive portfolio layout", "Projects section", "Contact buttons"],
    },
    business: {
      label: "Business website",
      min: 60,
      max: 100,
      daysMin: 3,
      daysMax: 5,
      stack: "HTML, CSS, JavaScript, Flask",
      includes: ["Services pages", "Contact section", "Trust-focused layout"],
    },
    store: {
      label: "Store website",
      min: 90,
      max: 160,
      daysMin: 5,
      daysMax: 8,
      stack: "Flask, SQLite, HTML, CSS, JavaScript",
      includes: ["Product cards", "Order flow", "Basic store structure"],
    },
    dashboard: {
      label: "Dashboard app",
      min: 110,
      max: 220,
      daysMin: 6,
      daysMax: 10,
      stack: "Python, Flask, SQLite, HTML, CSS, JavaScript",
      includes: ["Protected dashboard", "User flow", "Data screens"],
    },
  };

  const quoteFeatures = {
    contact: { label: "Contact form and social buttons", min: 10, max: 20, days: 1 },
    auth: { label: "Login and signup system", min: 25, max: 45, days: 2 },
    socialAuth: { label: "Google or Facebook login", min: 30, max: 60, days: 2 },
    admin: { label: "Admin dashboard", min: 45, max: 90, days: 3 },
    database: { label: "Database setup", min: 25, max: 55, days: 2 },
    payments: { label: "Payment page setup", min: 45, max: 100, days: 3 },
  };

  function selectedQuoteFeatures() {
    return Array.from(quoteForm.querySelectorAll('input[name="features"]:checked')).map((input) => input.value);
  }

  function formatRange(min, max, prefix = "", suffix = "") {
    return `${prefix}${min}${suffix} - ${prefix}${max}${suffix}`;
  }

  function expandedFeatureSet(payload) {
    const features = new Set(payload.features || []);
    if (features.has("socialAuth")) features.add("auth");
    if (["store", "dashboard"].includes(payload.projectType)) features.add("database");
    return features;
  }

  function buildRoadmap(payload, prediction) {
    const type = quoteTypes[payload.projectType] || quoteTypes.portfolio;
    const features = expandedFeatureSet(payload);
    const predictedMax = Number(prediction?.days_max || 0);
    const typeMax = type.daysMax + Math.max(Math.ceil((payload.pages - 3) / 2), 0);
    const targetDays = Math.max(predictedMax || typeMax, 5);

    const phases = [
      {
        title: "Discovery",
        detail: `Confirm ${type.label} goals, pages, content, and success target.`,
        weight: 1,
      },
      {
        title: "UI Design",
        detail: "Design the main screens, responsive layout, buttons, and visual style.",
        weight: payload.pages >= 5 ? 2 : 1,
      },
      {
        title: "Frontend Build",
        detail: "Build polished pages, forms, interactions, and mobile behavior.",
        weight: Math.max(1, Math.ceil(payload.pages / 3)),
      },
    ];

    if (features.has("auth")) {
      phases.push({
        title: "Account System",
        detail: "Add signup, login, logout, sessions, validation, and protected pages.",
        weight: 2,
      });
    }

    if (features.has("socialAuth")) {
      phases.push({
        title: "OAuth Setup",
        detail: "Connect Google/Facebook login, callback URLs, and real provider settings.",
        weight: 2,
      });
    }

    if (features.has("database")) {
      phases.push({
        title: "Data Layer",
        detail: "Create database tables, save important actions, and prepare admin data.",
        weight: 2,
      });
    }

    if (features.has("admin")) {
      phases.push({
        title: "Admin Panel",
        detail: "Add owner-only stats, recent activity, controls, and clean dashboards.",
        weight: 2,
      });
    }

    if (features.has("payments")) {
      phases.push({
        title: "Payment Flow",
        detail: "Prepare checkout screens, order states, and payment safety checks.",
        weight: 2,
      });
    }

    phases.push(
      {
        title: "Testing",
        detail: "Test forms, login, mobile screens, broken links, and main user paths.",
        weight: payload.deadline === "urgent" ? 1 : 2,
      },
      {
        title: "Launch",
        detail: "Deploy, check live URLs, prepare handoff notes, and confirm analytics.",
        weight: 1,
      }
    );

    const totalWeight = phases.reduce((sum, phase) => sum + phase.weight, 0);
    let usedDays = 0;

    return phases.map((phase, index) => {
      const remainingPhases = phases.length - index;
      const remainingDays = Math.max(remainingPhases, targetDays - usedDays);
      const maxForThisPhase = Math.max(1, remainingDays - (remainingPhases - 1));
      const suggestedDays = Math.max(1, Math.round((phase.weight / totalWeight) * targetDays));
      const duration = index === phases.length - 1 ? remainingDays : Math.min(maxForThisPhase, suggestedDays);
      const start = usedDays + 1;
      usedDays += duration;
      const end = usedDays;

      return {
        ...phase,
        range: start === end ? `Day ${start}` : `Days ${start}-${end}`,
      };
    });
  }

  function buildLaunchChecklist(payload) {
    const features = expandedFeatureSet(payload);
    const items = [
      "Final text, images, links, and brand name are ready.",
      "Test the full website on phone, tablet, and desktop.",
      "Check every contact, GitHub, YouTube, and email link.",
    ];

    if (features.has("auth")) {
      items.push("Create a real test account and check logout/session behavior.");
    }
    if (features.has("socialAuth")) {
      items.push("Add the final public OAuth redirect URLs before deployment.");
    }
    if (features.has("database") || features.has("admin")) {
      items.push("Create the owner admin account and test saved data.");
    }
    if (features.has("payments")) {
      items.push("Use sandbox payments first, then enable live keys only after testing.");
    }
    if (payload.deadline === "urgent") {
      items.push("Freeze new features before launch so testing stays clean.");
    }

    return items.slice(0, 7);
  }

  function renderRoadmap(payload) {
    if (!roadmapTimeline || !roadmapChecklist) return [];

    const roadmap = buildRoadmap(payload, latestMlPrediction);

    if (roadmapTotal) {
      roadmapTotal.textContent = latestMlPrediction
        ? `${latestMlPrediction.days_min}-${latestMlPrediction.days_max} day ML plan`
        : "Auto plan";
    }

    roadmapTimeline.innerHTML = roadmap.map((phase, index) => `
      <div class="roadmapStep">
        <div class="roadmapStep__marker">${index + 1}</div>
        <div class="roadmapStep__body">
          <span>${phase.range}</span>
          <strong>${phase.title}</strong>
          <p>${phase.detail}</p>
        </div>
      </div>
    `).join("");

    roadmapChecklist.innerHTML = buildLaunchChecklist(payload).map((item) => `<li>${item}</li>`).join("");
    return roadmap;
  }

  function updateQuote() {
    if (!quoteForm || !quotePrice || !quoteTime || !quoteStack || !quoteIncludes || !quoteEmail) return;

    const typeValue = quoteForm.querySelector('input[name="projectType"]:checked')?.value || "portfolio";
    const type = quoteTypes[typeValue];
    const pages = Number(document.getElementById("quotePages")?.value || 3);
    const deadline = document.getElementById("quoteDeadline")?.value || "normal";
    const budget = quoteBudget?.value || "medium";
    const features = selectedQuoteFeatures();
    const effectiveFeatures = new Set(features);

    if (features.includes("socialAuth")) {
      effectiveFeatures.add("auth");
    }
    if (["store", "dashboard"].includes(typeValue)) {
      effectiveFeatures.add("database");
    }

    let min = type.min + Math.max(pages - 1, 0) * 8;
    let max = type.max + Math.max(pages - 1, 0) * 14;
    let daysMin = type.daysMin + Math.max(Math.ceil((pages - 3) / 2), 0);
    let daysMax = type.daysMax + Math.max(Math.ceil((pages - 3) / 2), 0);
    const includes = [...type.includes];

    effectiveFeatures.forEach((featureKey) => {
      const feature = quoteFeatures[featureKey];
      if (!feature) return;
      min += feature.min;
      max += feature.max;
      daysMax += feature.days;
      includes.push(feature.label);
    });

    if (deadline === "fast") {
      min = Math.round(min * 1.18);
      max = Math.round(max * 1.25);
      daysMin = Math.max(1, daysMin - 1);
      daysMax = Math.max(daysMin + 1, daysMax - 2);
    }

    if (deadline === "urgent") {
      min = Math.round(min * 1.35);
      max = Math.round(max * 1.5);
      daysMin = Math.max(1, daysMin - 2);
      daysMax = Math.max(daysMin + 1, daysMax - 3);
    }

    const complexity = max >= 250 ? "Advanced" : max >= 130 ? "Medium" : "Starter";
    const uniqueIncludes = [...new Set(includes)].slice(0, 8);

    quotePrice.textContent = formatRange(min, max, "$");
    quoteTime.textContent = formatRange(daysMin, daysMax, "", " days");
    quoteStack.textContent = type.stack;
    if (quoteComplexity) quoteComplexity.textContent = complexity;
    quoteIncludes.innerHTML = uniqueIncludes.map((item) => `<li>${item}</li>`).join("");
    const roadmap = renderRoadmap({ projectType: typeValue, pages, deadline, budget, features });

    const body = [
      "Hi Ahmed,",
      "",
      "I used your Project Quote Builder and I want to discuss this project:",
      "",
      `Project type: ${type.label}`,
      `Pages: ${pages}`,
      `Budget: ${budget}`,
      `Features: ${uniqueIncludes.join(", ")}`,
      `Estimated price: ${quotePrice.textContent}`,
      `Estimated time: ${quoteTime.textContent}`,
      `Recommended stack: ${type.stack}`,
      latestMlPrediction ? `ML package: ${latestMlPrediction.package}` : "",
      latestMlPrediction ? `ML success score: ${latestMlPrediction.success_score}/100` : "",
      latestMlPrediction ? `ML risk: ${latestMlPrediction.risk}` : "",
      roadmap.length ? `Roadmap: ${roadmap.map((phase) => `${phase.range} ${phase.title}`).join(" | ")}` : "",
      "",
      "Can we talk about the details?",
    ].filter(Boolean).join("\n");

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: quoteForm.dataset.contactEmail || "",
      su: "Project quote request",
      body,
    });
    quoteEmail.href = `https://mail.google.com/mail/?${params.toString()}`;

    if (proposalDownload) {
      const proposalParams = new URLSearchParams({
        projectType: typeValue,
        pages: String(pages),
        deadline,
        budget,
      });
      features.forEach((feature) => proposalParams.append("features", feature));
      proposalDownload.href = `/quote/proposal.pdf?${proposalParams.toString()}`;
    }
  }

  function quotePayload() {
    return {
      projectType: quoteForm.querySelector('input[name="projectType"]:checked')?.value || "portfolio",
      pages: Number(document.getElementById("quotePages")?.value || 3),
      deadline: document.getElementById("quoteDeadline")?.value || "normal",
      budget: quoteBudget?.value || "medium",
      features: selectedQuoteFeatures(),
    };
  }

  function setMlLoading() {
    if (!mlSuccessScore || !mlPackage || !mlRisk || !mlModel || !mlAdvice) return;
    mlSuccessScore.textContent = "...";
    mlPackage.textContent = "Calculating";
    mlRisk.textContent = "--";
    mlModel.textContent = "Running local ML model...";
    mlAdvice.innerHTML = "<li>Reading project details and predicting the result.</li>";
  }

  async function runMlPrediction() {
    if (!quoteForm || !mlSuccessScore || !mlPackage || !mlRisk || !mlModel || !mlAdvice) return;
    setMlLoading();

    try {
      const response = await fetch("/api/project-prediction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken || "",
        },
        body: JSON.stringify(quotePayload()),
      });
      const payload = await response.json();
      if (!payload.ok) throw new Error("Prediction failed");

      latestMlPrediction = payload.prediction;
      latestPredictionId = payload.prediction_id;
      mlSuccessScore.textContent = latestMlPrediction.success_score;
      mlPackage.textContent = latestMlPrediction.package;
      mlRisk.textContent = latestMlPrediction.risk;
      mlModel.textContent = latestMlPrediction.model_engine;
      mlAdvice.innerHTML = latestMlPrediction.advice.map((item) => `<li>${item}</li>`).join("");
      if (saveQuoteStatus) saveQuoteStatus.textContent = "";
      updateQuote();
    } catch (_error) {
      latestMlPrediction = null;
      latestPredictionId = null;
      mlSuccessScore.textContent = "--";
      mlPackage.textContent = "Unavailable";
      mlRisk.textContent = "--";
      mlModel.textContent = "Could not run ML prediction.";
      mlAdvice.innerHTML = "<li>Try again after restarting the Flask server.</li>";
      updateQuote();
    }
  }

  async function saveCurrentQuote() {
    if (!saveQuote || !saveQuoteStatus) return;
    if (saveQuote.dataset.authenticated !== "true") {
      saveQuoteStatus.textContent = "Login first to save this quote.";
      window.location.href = saveQuote.dataset.loginUrl || "/login";
      return;
    }
    if (!latestPredictionId) {
      saveQuoteStatus.textContent = "Run the ML prediction first.";
      return;
    }

    saveQuote.disabled = true;
    saveQuoteStatus.textContent = "Saving quote...";
    try {
      const response = await fetch("/api/quotes/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken || "",
        },
        body: JSON.stringify({ prediction_id: latestPredictionId }),
      });
      const payload = await response.json();
      if (!payload.ok) throw new Error(payload.error || "Could not save quote.");
      saveQuoteStatus.textContent = payload.message || "Quote saved.";
    } catch (error) {
      saveQuoteStatus.textContent = error.message || "Could not save quote.";
    } finally {
      saveQuote.disabled = false;
    }
  }

  function scheduleMlPrediction() {
    if (!quoteForm) return;
    window.clearTimeout(mlTimer);
    mlTimer = window.setTimeout(runMlPrediction, 350);
  }

  if (quoteForm) {
    quoteForm.addEventListener("input", () => {
      updateQuote();
      scheduleMlPrediction();
    });
    if (quoteReset) {
      quoteReset.addEventListener("click", () => {
        quoteForm.reset();
        updateQuote();
        scheduleMlPrediction();
      });
    }
    if (mlPredict) mlPredict.addEventListener("click", runMlPrediction);
    if (saveQuote) saveQuote.addEventListener("click", saveCurrentQuote);
    updateQuote();
    runMlPrediction();
  }

  // WEBSITE SCORE AUDIT
  const auditForm = document.getElementById("auditForm");
  const auditScore = document.getElementById("auditScore");
  const auditGrade = document.getElementById("auditGrade");
  const auditTitle = document.getElementById("auditTitle");
  const auditSummary = document.getElementById("auditSummary");
  const auditTips = document.getElementById("auditTips");
  const auditEmail = document.getElementById("auditEmail");

  const auditItems = {
    mobile: {
      points: 16,
      label: "Mobile responsive layout",
      tip: "Improve mobile spacing, touch targets, and small-screen layout.",
    },
    speed: {
      points: 13,
      label: "Fast loading",
      tip: "Compress images, reduce unused scripts, and keep pages lightweight.",
    },
    contact: {
      points: 12,
      label: "Clear contact buttons",
      tip: "Make email, GitHub, and social links visible in key sections.",
    },
    screenshots: {
      points: 14,
      label: "Real screenshots or demos",
      tip: "Add real screenshots, video demos, or live project previews.",
    },
    pricing: {
      points: 11,
      label: "Pricing or quote flow",
      tip: "Show packages, quote builder, or proposal download options.",
    },
    seo: {
      points: 12,
      label: "SEO basics",
      tip: "Add focused page titles, descriptions, canonical URLs, and sitemap links.",
    },
    trust: {
      points: 10,
      label: "Trust signals",
      tip: "Add testimonials, case-study proof, ratings, or measurable results.",
    },
    dashboard: {
      points: 12,
      label: "Interactive demo",
      tip: "Keep the login/dashboard demo easy to try and clearly explained.",
    },
  };

  function selectedAuditValues() {
    if (!auditForm) return [];
    return Array.from(auditForm.querySelectorAll('input[name="audit"]:checked')).map((input) => input.value);
  }

  function renderAudit() {
    if (!auditForm || !auditScore || !auditGrade || !auditTitle || !auditSummary || !auditTips || !auditEmail) return;
    const selected = selectedAuditValues();
    const score = selected.reduce((total, key) => total + (auditItems[key]?.points || 0), 0);
    const missing = Object.keys(auditItems).filter((key) => !selected.includes(key));
    const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 55 ? "C" : "D";

    auditScore.textContent = score;
    auditGrade.textContent = `Grade ${grade}`;
    auditTitle.textContent = score >= 85 ? "Strong website" : score >= 70 ? "Good foundation" : "Needs focused upgrades";
    auditSummary.textContent = score >= 85
      ? "This website already has strong trust, usability, and conversion basics."
      : score >= 70
        ? "The website is solid, but a few upgrades can make it feel more professional."
        : "Focus on mobile, proof, contact clarity, and SEO before adding more features.";

    const tips = missing.length
      ? missing.slice(0, 5).map((key) => auditItems[key].tip)
      : ["Everything important is covered. Next step: add more real proof and improve polish."];

    auditTips.innerHTML = tips.map((tip) => `<li>${tip}</li>`).join("");

    const body = [
      "Hi Ahmed,",
      "",
      "I used your Website Score Audit.",
      `Score: ${score}/100`,
      `Grade: ${grade}`,
      `Strong points: ${selected.map((key) => auditItems[key].label).join(", ") || "None selected"}`,
      `Improve next: ${tips.join(" | ")}`,
      "",
      "Can you help me improve this website?",
    ].join("\n");

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: auditForm.dataset.contactEmail || "",
      su: "Website audit improvement request",
      body,
    });
    auditEmail.href = `https://mail.google.com/mail/?${params.toString()}`;
  }

  if (auditForm) {
    auditForm.addEventListener("input", renderAudit);
    renderAudit();
  }
})();
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const targetId = btn.getAttribute("data-target");
      const input = document.getElementById(targetId);
      if (!input) return;

      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";

      // optional: change icon style
      btn.classList.toggle("active", isHidden);
    });
  });
});
