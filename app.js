/**
 * Aghili Labs — interactive catalog, sandbox preview, tracks, i18n, and resilient telemetry.
 */
const BASE = "https://alisadeghiaghili.github.io";

const CATEGORIES = {
  languages: {
    title: "زبان‌های برنامه‌نویسی",
    blurb: "پایه‌های محکم برای هر مسیر فنی",
    courses: [
      {
        slug: "learn-python",
        title: "پایتون",
        en: "Python",
        desc: "از اتوماسیون ساده تا هوش مصنوعی، همه‌چیز از پایتون شروع می‌شود. مدل حافظه، ساختارهای داده و حل چالش‌های الگوریتمی قدم‌به‌قدم.",
        logo: "python",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-r",
        title: "زبان R",
        en: "R",
        desc: "وقتی تحلیل آماری اولویت اول باشد، R بهترین انتخاب است. کار با داده در tidyverse، رسم نمودار با ggplot2 و شبیه‌سازی آماری.",
        logo: "r",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-cpp",
        title: "C++",
        en: "C++",
        desc: "کنترل مستقیم حافظه و سخت‌افزار برای نوشتن برنامه‌هایی با بیشترین سرعت ممکن. اشاره‌گرها، مدیریت منابع و الگوهای شیءگرا.",
        logo: "cpp",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-rust",
        title: "راست",
        en: "Rust",
        desc: "ایمنی حافظه بدون Garbage Collector و بدون هزینه اضافی در زمان اجرا. سیستم مالکیت، قرض‌گیری و همروندی بدون رقابت داده.",
        logo: "rust",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-go",
        title: "گو",
        en: "Go",
        desc: "ساده، سریع و ساخته‌شده برای سرویس‌های ابری. همروندی سبک با Goroutine و کانال‌ها، کامپایل سریع و باینری تک‌فایل آماده استقرار.",
        logo: "go",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-julia",
        title: "جولیا",
        en: "Julia",
        desc: "سرعت C با خوانایی پایتون، بدون نیاز به بازنویسی کد. چندریختی پویا (Multiple Dispatch)، محاسبات عددی و جبر خطی بومی.",
        logo: "julia",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-java",
        title: "جاوا",
        en: "Java",
        desc: "پایه زیرساخت‌های سازمانی از Hadoop تا Kafka. رفتار JVM، مدل حافظه، همروندی و اکوسیستم بزرگ کلان‌داده.",
        logo: "java",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-scala",
        title: "اسکالا",
        en: "Scala",
        desc: "زبان بومی Apache Spark برای پردازش کلان‌داده. ترکیب پارادایم تابعی و شیءگرا با سیستم نوع قوی و Pattern Matching.",
        logo: "scala",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-fp",
        title: "برنامه‌نویسی تابعی",
        en: "Functional Programming",
        desc: "یک شیوه متفاوت حل مسئله که کدتان را قابل‌پیش‌بینی‌تر می‌کند. تغییرناپذیری، توابع خالص، ترکیب‌پذیری و Monadها.",
        logo: "functional",
        status: "near_complete",
        contentLanguages: ["en"],
      },
    ],
  },
  systems: {
    title: "شل، سیستم و ابزار",
    blurb: "کنترل واقعی بر ماشین و جریان کار",
    courses: [
      {
        slug: "learn-bash",
        title: "بش",
        en: "Bash",
        desc: "زبان مشترک همه سرورهای لینوکسی و پایپ‌لاین‌های CI/CD. جریان‌های ورودی/خروجی، پایپ‌ها و پردازش متن با sed و awk.",
        logo: "bash",
        status: "in_development",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-powershell",
        title: "پاورشل",
        en: "PowerShell",
        desc: "برخلاف شل‌های معمولی، هر خروجی یک شیء ساختاریافته است. خط‌لوله اشیاء، مدیریت ریموت و خودکارسازی ویندوز و لینوکس.",
        logo: "powershell",
        status: "near_complete",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-cmd",
        title: "CMD ویندوز",
        en: "Windows CMD",
        desc: "هنوز هم ساده‌ترین راه برای خودکارسازی سریع در ویندوز. دستورات فایل‌سیستم، متغیرهای محیطی و نوشتن اسکریپت‌های Batch.",
        logo: "cmd",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-linux",
        title: "لینوکس",
        en: "Linux / Ubuntu",
        desc: "بیش از ۹۰٪ سرورهای دنیا لینوکس اجرا می‌کنند. معماری هسته، مدیریت فرآیندها، مجوزهای دسترسی و فایل‌سیستم.",
        logo: "linux",
        status: "near_complete",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-git",
        title: "گیت",
        en: "Git",
        desc: "بدون تسلط بر Git، همکاری تیمی روی کد غیرممکن است. شاخه‌بندی، Rebase، حل تعارض و بازیابی تغییرات گم‌شده.",
        logo: "git",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-networking",
        title: "شبکه",
        en: "Networking",
        desc: "وقتی سرویس‌تان جواب نمی‌دهد باید بدانید از کجا شروع کنید. TCP/IP، مدل لایه‌ای OSI، DNS، مسیریابی و عیب‌یابی عملی.",
        logo: "networking",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-cryptography",
        title: "رمزنگاری کاربردی",
        en: "Applied Cryptography",
        desc: "پشت هر اتصال امن و هر امضای دیجیتال، رمزنگاری ایستاده. توابع هش، رمزنگاری متقارن و نامتقارن، امضا و زنجیره گواهی‌ها.",
        logo: "cryptography",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
  architecture: {
    title: "معماری، متدولوژی و مهندسی",
    blurb: "اصول طراحی، کیفیت نرم‌افزار، متدولوژی و فرآیندهای مهندسی",
    courses: [
      {
        slug: "learn-software-design",
        title: "طراحی نرم‌افزار و کد تمیز",
        en: "Software Design & Clean Code",
        desc: "کدی که امروز می‌نویسید، فردا باید قابل تغییر باشد. اصول SOLID، الگوهای طراحی GoF، معماری لایه‌ای و بازآرایی عملی کد.",
        logo: "softwaredesign",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-testing",
        title: "تست‌نویسی و کیفیت نرم‌افزار",
        en: "Testing & Quality Engineering",
        desc: "تنها راه اطمینان از درستی کد، تست کردن آن است. توسعه آزمون‌محور (TDD)، تست واحد و یکپارچه‌سازی با pytest و اعتبارسنجی کیفیت داده.",
        logo: "testing",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-technical-docs",
        title: "مستندسازی فنی و معماری",
        en: "Technical Docs & ADRs",
        desc: "تصمیمات معماری که مستند نشوند، فراموش و تکرار می‌شوند. ثبت ADRها، تدوین RFC، مشخصات API و مدیریت دانش تیم مهندسی.",
        logo: "technicaldocs",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-ddd",
        title: "طراحی دامنه‌محور (DDD)",
        en: "Domain-Driven Design in Data & AI",
        desc: "وقتی پیچیدگی کسب‌وکار از پیچیدگی فنی بیشتر می‌شود. زبان مشترک تیم، مرزهای دامنه، Aggregateها و کاربرد در معماری Data Mesh.",
        logo: "ddd",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-sdd",
        title: "توسعه مشخصات‌محور (SDD)",
        en: "Spec-Driven Development (SDD)",
        desc: "نوشتن مشخصات دقیق، قراردادها و نیازمندی‌ها پیش از تولید کد یا ورودی به مدل‌های هوش مصنوعی. طراحی با OpenAPI، AsyncAPI، قراردادهای داده و چرخه Spec-First.",
        logo: "sdd",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-bpmn",
        title: "مدل‌سازی فرآیندها با BPMN",
        en: "Business Process Modeling (BPMN)",
        desc: "قبل از خودکارسازی هر فرآیند، باید بتوانید آن را دقیق مدل کنید. استاندارد BPMN 2.0، گیت‌وی‌های تصمیم، استخرها و اتصال به موتورهای اجرا.",
        logo: "bpmn",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-scientific-writing",
        title: "نگارش علمی و پژوهشی",
        en: "Scientific Writing & Research",
        desc: "تحقیقی که بد نوشته شود، خوانده نمی‌شود. ساختار IMRAD، طراحی متدولوژی، تکرارپذیری آزمایش‌ها و آماده‌سازی برای داوری همتا.",
        logo: "scientificwriting",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-tech-interviews",
        title: "آمادگی مصاحبه‌های فنی",
        en: "Technical Interviewing for Data & Systems",
        desc: "دانستن جواب کافی نیست؛ باید بتوانید فکرتان را بلند بیان کنید. System Design، لایوکدینگ الگوریتم و SQL و دفاع از تصمیمات معماری.",
        logo: "techinterviews",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-ai-pm",
        title: "مدیریت پروژه و اقتصاد هوش مصنوعی",
        en: "AI Project Management & ROI",
        desc: "هدایت پروژه‌های داده و پیش‌بینی بازگشت سرمایه بدون غرق شدن در ابهامات. متدولوژی چابک برای مدل‌های احتمالاتی، چرخه عمر CRISP-DM، محاسبه TCO و توجیه اقتصادی استنتاج.",
        logo: "aipm",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-licensing",
        title: "لایسنسینگ و حقوق نرم‌افزار، داده و مدل",
        en: "Software, Data & AI Licensing",
        desc: "استفاده از یک کتابخانه یا وزن مدل با لایسنس اشتباه می‌تواند کل محصول را با ریسک حقوقی مواجه کند. لایسنس‌های متن‌باز، شرایط استفاده تجاری از وزن مدل‌ها، کپی‌رایت دیتاست‌ها و الزامات قانونی تجاری‌سازی.",
        logo: "licensing",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-distributed-systems",
        title: "معماری سیستم‌های توزیع‌شده",
        en: "Distributed Systems Architecture",
        desc: "اصول مهندسی سیستم‌هایی که روی صدها ماشین اجرا می‌شوند و نباید از کار بیفتند. قضیه CAP، الگوریتم‌های اجماع Raft و Paxos، شاردینگ، همگام‌سازی داده و الگوهای رویدادمحور.",
        logo: "distributedsystems",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
  platforms: {
    title: "ابر، پلتفرم و عملیات",
    blurb: "زیرساختی که مدل‌ها و داده روی آن می‌نشیند",
    courses: [
      {
        slug: "learn-docker",
        title: "داکر",
        en: "Docker",
        desc: "«روی سیستم من کار می‌کنه» را برای همیشه تمام کنید. لایه‌بندی ایمیج‌ها، مدیریت شبکه و حجم کانتینرها، Dockerfile و Docker Compose.",
        logo: "docker",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-aws",
        title: "AWS",
        en: "Amazon Web Services",
        desc: "بزرگ‌ترین اکوسیستم ابری جهان از دید یک مهندس داده. S3، EC2، Lambda، IAM و الگوهای معماری داده‌محور در ابر.",
        logo: "aws",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-azure",
        title: "Azure",
        en: "Microsoft Azure",
        desc: "انتخاب اول سازمان‌هایی که اکوسیستم مایکروسافت دارند. Data Factory، دریاچه داده ADLS Gen2، Synapse Analytics و مدیریت منابع.",
        logo: "azure",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-databricks",
        title: "دیتابریکس",
        en: "Databricks",
        desc: "ادغام انبار داده و دریاچه داده در یک معماری واحد. پلتفرم Lakehouse، پردازش با Spark، مدیریت Delta Lake و بهینه‌سازی کوئری‌ها.",
        logo: "databricks",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-snowflake",
        title: "اسنوفلیک",
        en: "Snowflake",
        desc: "پردازش و ذخیره‌سازی مستقل از هم، یعنی هزینه و سرعت را جداگانه کنترل کنید. SQL مقیاس‌پذیر، Time Travel، Clone بدون کپی و اشتراک داده.",
        logo: "snowflake",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-grafana",
        title: "گرافانا",
        en: "Grafana",
        desc: "قبل از اینکه کاربر مشکل را گزارش کند، شما باید ببینیدش. داشبوردهای زنده، اتصال به منابع متریک متنوع و تنظیم هشدارها.",
        logo: "grafana",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-pkgm",
        title: "مدیریت بسته",
        en: "pip, conda, uv",
        desc: "تعارض وابستگی‌ها رایج‌ترین علت خرابی محیط توسعه است. مقایسه pip، conda و uv، محیط‌های مجازی و بیلدهای تکرارپذیر.",
        logo: "pkgm",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
        keywords: ["package", "pakage", "package manager", "پکیج", "مدیریت پکیج"],
      },
      {
        slug: "learn-kibana",
        title: "کیبانا",
        en: "Kibana",
        desc: "رابط بصری استک Elastic برای کاوش در میلیون‌ها رکورد لاگ. جستجو در Discover، ساخت داشبوردهای تحلیلی و مانیتورینگ توزیع‌شده.",
        logo: "kibana",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-logstash",
        title: "لاگ‌استش",
        en: "Logstash",
        desc: "لاگ‌ها از ده‌ها منبع مختلف می‌آیند و باید یک‌جا جمع و یکدست شوند. دریافت بلادرنگ، پارس با الگوهای Grok و ارسال به Elasticsearch.",
        logo: "logstash",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-splunk",
        title: "اسپلانک",
        en: "Splunk",
        desc: "تحلیل حجم انبوه لاگ‌های ماشینی و شناسایی تهدیدات امنیتی. مدیریت رویدادهای امنیتی (SIEM)، گزارش‌گیری و تسلط بر زبان SPL.",
        logo: "splunk",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-kubernetes",
        title: "کوبرنتیز",
        en: "Kubernetes",
        desc: "استاندارد جهانی مدیریت و اجرای خودکار کانتینرها در مقیاس ابری. معماری کلاستر، پادها، سرویس‌ها، مدیریت وضعیت با StatefulSet و استقرار خودکار برنامه‌ها.",
        logo: "kubernetes",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-gcp",
        title: "GCP",
        en: "Google Cloud Platform",
        desc: "پلتفرم ابری پیشرو در کلان‌داده و هوش مصنوعی مدرن. ذخیره‌سازی ابری GCS، کوئری‌های مقیاس‌پذیر در BigQuery، سرویس‌های بدون سرور Cloud Run و اکوسیستم Vertex AI.",
        logo: "gcp",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-terraform",
        title: "ترافورم",
        en: "Terraform & IaC",
        desc: "مدیریت و ایجاد زیرساخت‌های ابری به صورت کد تکرارپذیر. ساختار HCL، چرخه حیات منابع، مدیریت State، ماژول‌نویسی و استقرار امن بر روی ابرها.",
        logo: "terraform",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
  data: {
    title: "داده و تحلیل",
    blurb: "از SQL تا دریاچه‌های داده",
    courses: [
      {
        slug: "learn-sql",
        title: "SQL",
        en: "SQL",
        desc: "هر مهندس داده‌ای، هر روز SQL می‌نویسد. کوئری‌های تودرتو، توابع پنجره‌ای، CTEها، ایندکس‌گذاری و بهینه‌سازی اجرا در سندباکس زنده.",
        logo: "sql",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-dax",
        title: "DAX",
        en: "DAX",
        desc: "اگر با Power BI کار می‌کنید، بدون DAX در سطح می‌مانید. Filter Context، Row Context، تابع CALCULATE و ساخت معیارهای سفارشی.",
        logo: "dax",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-m",
        title: "Power Query M",
        en: "M",
        desc: "داده‌های خام را قبل از رسیدن به مدل داده پاک‌سازی و شکل بدهید. پایپ‌لاین ETL در Power Query، فرمول‌های سفارشی M و ادغام منابع مختلف.",
        logo: "m",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-spark",
        title: "اسپارک",
        en: "Apache Spark",
        desc: "وقتی داده‌ها در یک ماشین جا نمی‌شوند. پردازش توزیع‌شده با DataFrames، بهینه‌ساز Catalyst و پردازش سریع حافظه‌محور.",
        logo: "spark",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-hadoop",
        title: "هدوپ",
        en: "Hadoop",
        desc: "بنیان‌گذار انقلاب کلان‌داده که هنوز زیرساخت بسیاری از سیستم‌هاست. فایل‌سیستم توزیع‌شده HDFS، مدل MapReduce و مدیریت منابع YARN.",
        logo: "hadoop",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-mongodb",
        title: "مانگودی‌بی",
        en: "MongoDB",
        desc: "وقتی ساختار داده‌ها از پیش مشخص نیست یا مرتب تغییر می‌کند. مدل‌سازی اسناد JSON/BSON، ایندکس‌گذاری و Aggregation Pipeline.",
        logo: "mongodb",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-elasticsearch",
        title: "الستیک‌سرچ",
        en: "Elasticsearch",
        desc: "جستجوی میلی‌ثانیه‌ای در میلیاردها سند. ایندکس معکوس، رتبه‌بندی BM25، جستجوی فازی و تحلیل‌گرهای متنی سفارشی.",
        logo: "elasticsearch",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-data-storytelling",
        title: "مصورسازی و روایت‌گری داده",
        en: "Data Storytelling & Visualization",
        desc: "نمودار زیبا کافی نیست؛ باید داستانی بگوید که تصمیم‌ساز را قانع کند. اصول گشتالت، کاهش شلوغی بصری و روایت‌گری داده‌محور.",
        logo: "datastorytelling",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-data-modeling",
        title: "مدل‌سازی و معماری انبار داده",
        en: "Data Modeling & Dimensional Design",
        desc: "طراحی اشتباه مدل داده، عملکرد کل سیستم را زمین می‌زند. ERD، نرمال‌سازی، متدولوژی کیمبال، اسکیمای ستاره‌ای و تفاوت OLTP با OLAP.",
        logo: "datamodeling",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-data-governance",
        title: "حاکمیت و کیفیت داده",
        en: "Data Governance & Quality",
        desc: "مدل ML شما به اندازه داده‌ای که می‌خورد خوب است. قراردادهای داده، ردیابی تبار داده، کاتالوگ متادیتا، حفاظت PII و قواعد کیفیت.",
        logo: "datagovernance",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-dashboard-kpi",
        title: "طراحی داشبورد و شاخص‌های KPI",
        en: "Dashboard Design & KPI Strategy",
        desc: "داشبوردی که همه‌چیز را نشان بدهد، هیچ‌چیز نمی‌گوید. انتخاب شاخص‌های کلیدی، سنجه‌های پیشرو و پسرو، چیدمان بصری و مهار خستگی هشدار.",
        logo: "dashboardkpi",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-duckdb",
        title: "داک‌دی‌بی و پردازش مدرن داده",
        en: "DuckDB & Modern In-Process Analytics",
        desc: "اجرای کوئری‌های تحلیلی پرسرعت روی سیستم محلی بدون نیاز به راه‌اندازی سرورهای سنگین. موتور ستونی برداری، پردازش موازی، کار با فایل‌های Parquet و جایگزینی پرسرعت برای Pandas.",
        logo: "duckdb",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
  mlops: {
    title: "MLOps و پایپ‌لاین",
    blurb: "چرخهٔ عمر مدل، داده و جریان رویداد",
    courses: [
      {
        slug: "learn-dvc",
        title: "DVC",
        en: "Data Version Control",
        desc: "Git فایل‌های حجیم را نمی‌فهمد؛ DVC این خلأ را پر می‌کند. نسخه‌بندی دیتاست‌ها و مدل‌ها، کش محلی و ریموت و بازتولید دقیق آزمایش‌ها.",
        logo: "dvc",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-dbt",
        title: "dbt",
        en: "dbt",
        desc: "اصول مهندسی نرم‌افزار را به دنیای SQL بیاورید. مدل‌سازی ماژولار، گراف وابستگی، تست خودکار داده، مستندسازی و تحول داده درون انبار.",
        logo: "dbt",
        status: "published",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-airflow",
        title: "ایرفلو",
        en: "Apache Airflow",
        desc: "مطمئن شوید هر مرحله از پایپ‌لاین داده در زمان و ترتیب درست اجرا می‌شود. تعریف DAG با پایتون، زمان‌بندی، مانیتورینگ و مدیریت خطا.",
        logo: "airflow",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-kafka",
        title: "کافکا",
        en: "Apache Kafka",
        desc: "وقتی داده‌ها باید لحظه‌ای جریان پیدا کنند، نه دسته‌ای. معماری Topic و Partition، تولیدکننده و مصرف‌کننده، تضمین تحویل و مقیاس‌پذیری افقی.",
        logo: "kafka",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-mlflow",
        title: "ام‌ال‌فلو",
        en: "MLflow",
        desc: "بدون ردیابی آزمایش‌ها، تکرارپذیری فقط یک آرزوست. ثبت پارامترها و معیارها، بسته‌بندی مدل، رجیستری و استقرار در پروداکشن.",
        logo: "mlflow",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-dataops",
        title: "دیتاآپس",
        en: "DataOps",
        desc: "اعمال اصول چابک و مهندسی نرم‌افزار بر خطوط لوله داده. یکپارچه‌سازی و تحویل مداوم (CI/CD)، تست خودکار کیفیت داده، رصد سلامت پایپ‌لاین و کاهش زمان تحویل ارزش تجاری.",
        logo: "dataops",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-mlops",
        title: "ام‌ال‌آپس",
        en: "MLOps",
        desc: "پل ارتباطی میان مدل‌های تجربی علم داده و سیستم‌های پایدار عملیاتی. آموزش مداوم (CT)، خودکارسازی استقرار، پایش رانش داده و مفهوم (Drift) و مدیریت چرخه عمر مدل در پروداکشن.",
        logo: "mlops",
        status: "near_complete",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-llmops",
        title: "ال‌ال‌ام‌آپس و استنتاج مدل",
        en: "LLMOps & Model Serving",
        desc: "مدیریت، استقرار و بهینه‌سازی مدل‌های زبانی در مقیاس بالا. موتورهای استنتاج فوق‌سریع مانند vLLM و Triton، کشینگ معنایی، فریمورک‌های گاردریل، و پایش هزینه و تاخیر توکن‌ها.",
        logo: "llmops",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-mlsecops",
        title: "ام‌ال‌سک‌آپس و امنیت هوش مصنوعی",
        en: "MLSecOps & AI Security",
        desc: "حفاظت از پایپ‌لاین‌ها، داده‌ها و مدل‌های هوش مصنوعی در برابر حملات سایبری جدید. مقابله با تزریق پرامپت (Prompt Injection)، مسموم‌سازی دیتا، سرقت وزن مدل‌ها و ایمن‌سازی زنجیره تامین یادگیری ماشین.",
        logo: "mlsecops",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
  ml: {
    title: "یادگیری ماشین و هوش مصنوعی",
    blurb: "از آمار و ریاضی تا یادگیری عمیق",
    courses: [
      {
        slug: "learn-ml",
        title: "یادگیری ماشین",
        en: "Machine Learning",
        desc: "از فرضیه تا مدلی که واقعاً قابل ارزیابی باشد. رگرسیون، دسته‌بندی، خوشه‌بندی، اعتبارسنجی متقاطع و مهندسی ویژگی با scikit-learn.",
        logo: "ml",
        status: "near_complete",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-mlmath",
        title: "ریاضی ML",
        en: "ML Math",
        desc: "بدون ریاضی، مدل ML یک جعبه سیاه باقی می‌ماند. جبر خطی، مشتق‌گیری ماتریسی، بهینه‌سازی گرادیانی و شهود هندسی فضاهای برداری.",
        logo: "mlmath",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-mlstats",
        title: "آمار ML",
        en: "ML Statistics",
        desc: "تفاوت بین «به نظر کار می‌کند» و «اثبات آماری دارد». آزمون فرض، استنباط بیزی، توزیع‌های احتمال، فاصله اطمینان و تحلیل واریانس.",
        logo: "mlstats",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-ts",
        title: "تحلیل و پیش‌بینی سری‌های زمانی",
        en: "Time Series & Forecasting",
        desc: "فروش فردا، ترافیک هفته آینده، تقاضای فصل بعد. تجزیه روند و فصلی‌بودن، آزمون مانایی، مدل‌های ARIMA و Prophet و پیش‌بینی با شبکه‌های عصبی.",
        logo: "timeseries",
        status: "near_complete",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-dl",
        title: "یادگیری عمیق",
        en: "Deep Learning",
        desc: "از پرسپترون ساده تا شبکه‌هایی که خودشان ویژگی استخراج می‌کنند. توابع فعال‌ساز، پس‌انتشار خطا و آموزش عملی مدل با PyTorch.",
        logo: "dl",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-rl",
        title: "یادگیری تقویتی",
        en: "Reinforcement Learning",
        desc: "عاملی که با آزمون و خطا یاد می‌گیرد بهترین تصمیم را بگیرد. فرآیندهای مارکوف، Q-Learning، Deep Q-Networks و روش‌های Policy Gradient.",
        logo: "rl",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-nlp",
        title: "پردازش زبان طبیعی",
        en: "NLP",
        desc: "به ماشین بیاموزید متن انسانی را بخواند، بفهمد و تولید کند. توکن‌سازی، بازنمایی برداری، مدل‌های توالی و تحلیل معنایی.",
        logo: "nlp",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-cv",
        title: "بینایی ماشین",
        en: "Computer Vision",
        desc: "به ماشین بیاموزید تصاویر را ببیند و تفسیر کند. شبکه‌های پیچشی (CNN)، آشکارسازی اشیاء، تقسیم‌بندی تصویر و استخراج ویژگی‌های بصری.",
        logo: "cv",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-datastructure",
        title: "ساختمان داده",
        en: "Data Structures",
        desc: "انتخاب ساختار داده نادرست، الگوریتم درست را هم کند می‌کند. آرایه، لیست پیوندی، پشته، صف، هش‌مپ، درخت، هرم و گراف در سندباکس تعاملی.",
        logo: "datastructure",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-algorithm",
        title: "الگوریتم",
        en: "Algorithms",
        desc: "تفاوت بین راه‌حلی که فقط کار می‌کند و راه‌حلی که مقیاس می‌شود. تحلیل Big-O، جستجو، مرتب‌سازی، برنامه‌نویسی پویا و الگوریتم‌های گراف.",
        logo: "algorithm",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-llm",
        title: "مدل‌های زبانی بزرگ",
        en: "Large Language Models",
        desc: "درکی عمیق از فناوری‌ای که صنعت را متحول کرده. مکانیزم توجه، معماری ترنسفورمر، مهندسی پرامپت، روش‌های تطبیق وزن‌ها (LoRA) و ترازسازی مدل.",
        logo: "llm",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-ml-patterns",
        title: "الگوهای طراحی ML",
        en: "ML Design Patterns",
        desc: "راه‌حل‌های اثبات‌شده برای مسائل تکراری در مسیر آزمایشگاه تا پروداکشن. بازنمایی ویژگی، Cascade، Checkpoint، Feature Store و استقرار تاب‌آور.",
        logo: "mlpatterns",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-critical-thinking",
        title: "تفکر نقاد در تحلیل و AI",
        en: "Critical Thinking in Data & AI",
        desc: "همبستگی علیت نیست و هر عدد معنادار، لزوماً معنادار نیست. شناسایی همبستگی‌های کاذب، پارادوکس سیمپسون، سوگیری داده و خطرات p-hacking.",
        logo: "criticalthinking",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-rag",
        title: "سیستم‌های RAG و دیتابیس‌های برداری",
        en: "RAG & Vector Databases",
        desc: "پیوند مدل‌های زبانی به پایگاه‌های دانش اختصاصی بدون نیاز به آموزش پرهزینه مجدد. امبدینگ‌ها، الگوریتم‌های جستجوی برداری HNSW، پایگاه‌های داده برداری، رتبه‌بندی مجدد و ساخت پایپ‌لاین‌های پیشرفته بازیابی.",
        logo: "rag",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-agents",
        title: "عامل‌های هوشمند و سیستم‌های چندعاملی",
        en: "AI Agents & Multi-Agent Systems",
        desc: "گذار از چت‌بات‌های متنی ساده به سیستم‌های مستقلی که می‌توانند ابزارها را اجرا کنند و برنامه‌ریزی نمایند. الگوی ReAct، پروتکل باز MCP، حافظه و برنامه‌ریزی، و هماهنگ‌سازی چندین عامل همکار.",
        logo: "agents",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-optimization",
        title: "تحقیق در عملیات و بهینه‌سازی ریاضی",
        en: "Operations Research & Optimization",
        desc: "حل دقیق مسائل پیچیده تصمیم‌گیری، زمان‌بندی و زنجیره تامین که با یادگیری ماشین سنتی حل نمی‌شوند. برنامه‌ریزی خطی، عدد صحیح و الگوریتم‌های بهینه‌سازی با پایتون و OR-Tools.",
        logo: "optimization",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
  web: {
    title: "وب و اپلیکیشن",
    blurb: "ساخت، انتشار و تعامل با داده در وب",
    courses: [
      {
        slug: "learn-web-fundamentals",
        title: "مبانی وب و معماری مرورگر",
        en: "Web Fundamentals & DOM Architecture",
        desc: "درک عمیق از نحوه کارکرد وب‌سرورها، پروتکل HTTP و ساختار درختی DOM در مرورگر. تگ‌های HTML، سلکتورهای کاربردی CSS، رندرینگ کلاینت (CSR/SSR) و مبانی تعامل با صفحه از طریق جاوااسکریپت.",
        logo: "webfundamentals",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-django",
        title: "جنگو",
        en: "Django",
        desc: "همه‌چیز از پنل مدیریت تا ORM و احراز هویت، از پیش آماده است. معماری MTV، سیستم مهاجرت و ساخت سریع سامانه‌های داده‌محور.",
        logo: "django",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-flask",
        title: "فلسک",
        en: "Flask",
        desc: "فقط آنچه نیاز دارید، نه بیشتر. چرخه درخواست HTTP، مسیریابی، قالب‌سازی Jinja و ساخت APIها و سرویس‌های سبک.",
        logo: "flask",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-streamlit",
        title: "استریملیت",
        en: "Streamlit",
        desc: "فرانت‌اند بلد نیستید؟ فقط پایتون بنویسید. ویجت‌های تعاملی، کش داده، نمودارهای زنده و ساخت داشبوردهای ML در دقایق.",
        logo: "streamlit",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-shiny",
        title: "شاینی",
        en: "Shiny",
        desc: "تحلیل آماری R یا پایتون‌تان را مستقیماً تبدیل به اپلیکیشن وب کنید. برنامه‌نویسی واکنش‌گرا، ویجت‌های تعاملی و نمودارهای پویا.",
        logo: "shiny",
        status: "in_development",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-api",
        title: "API",
        en: "API",
        desc: "مدل ML شما بدون API قابل استفاده نیست. اصول REST، اعتبارسنجی با Pydantic، مستندسازی خودکار OpenAPI و پیاده‌سازی با FastAPI.",
        logo: "api",
        status: "near_complete",
        contentLanguages: ["fa", "en", "de"],
      },
      {
        slug: "learn-scraping",
        title: "وب‌اسکرپینگ",
        en: "Web Scraping",
        desc: "داده‌ای که نیاز دارید همیشه API ندارد. پروتکل HTTP، پارس HTML با BeautifulSoup، اتوماسیون مرورگر با Selenium و الگوهای کراولر صنعتی.",
        logo: "scraping",
        status: "in_development",
        contentLanguages: ["en"],
      },
    ],
  },
  iot: {
    title: "اینترنت اشیاء، سخت‌افزار و لبه",
    blurb: "پیوند دنیای فیزیکی، سنسورها و پردازش داده در لبه",
    courses: [
      {
        slug: "learn-arduino",
        title: "آردوینو",
        en: "Arduino",
        desc: "دنیای فیزیکی را با کد کنترل کنید. خواندن سنسورها، فرمان دادن به موتورها، پروتکل‌های I2C و SPI و پروژه‌های عملی IoT.",
        logo: "arduino",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-raspberrypi",
        title: "رزبری پای",
        en: "Raspberry Pi",
        desc: "یک کامپیوتر کامل لینوکسی در کف دست شما. برنامه‌نویسی GPIO، پردازش داده در لبه شبکه، مانیتورینگ خطوط تولید و اتصال به ابر.",
        logo: "raspberrypi",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-enterprise-blockchain",
        title: "بلاکچین سازمانی و DLT",
        en: "Enterprise Blockchain",
        desc: "وقتی اعتماد بین طرف‌ها باید با فناوری تضمین شود، نه قرارداد کاغذی. رهگیری تغییرناپذیر زنجیره تأمین، قراردادهای هوشمند و Hyperledger Fabric.",
        logo: "blockchain",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-iiot",
        title: "اینترنت اشیاء صنعتی و پروتکل‌های لبه",
        en: "Industrial IoT & Edge Protocols",
        desc: "پل ارتباطی میان تجهیزات صنعتی در کارخانه‌ها و پلتفرم‌های تحلیل داده ابری. پروتکل‌های ارتباطی استانداردی چون MQTT و OPC-UA، پردازش تله‌متری بلادرنگ و امنیت داده در لبه شبکه.",
        logo: "iiot",
        status: "planned",
        contentLanguages: ["en"],
      },
      {
        slug: "learn-tinyml",
        title: "هوش مصنوعی در لبه (TinyML)",
        en: "TinyML & Embedded AI",
        desc: "اجرای مدل‌های یادگیری عمیق روی میکروکنترلرهای کوچک با مصرف انرژی در حد میلی‌وات. فشرده‌سازی و کوانتیزاسیون وزن‌ها، کار با TensorFlow Lite for Microcontrollers و بینایی ماشین سبک در سخت‌افزارهای امبدد.",
        logo: "tinyml",
        status: "planned",
        contentLanguages: ["en"],
      },
    ],
  },
};

const FILTERS = [
  { id: "all", label: "همه" },
  { id: "languages", label: "زبان‌ها" },
  { id: "systems", label: "شل و سیستم" },
  { id: "architecture", label: "معماری و مهندسی" },
  { id: "platforms", label: "ابر و پلتفرم" },
  { id: "data", label: "داده" },
  { id: "mlops", label: "MLOps" },
  { id: "ml", label: "ML / AI" },
  { id: "web", label: "وب" },
  { id: "iot", label: "اینترنت اشیاء و لبه" },
];

const COURSE_DESC_EN = {
  "learn-python": "From simple automation to machine learning. Memory model, data structures, and algorithmic challenges step-by-step.",
  "learn-r": "Statistical computing, data manipulation in the tidyverse, publication-ready graphics with ggplot2, and simulation.",
  "learn-cpp": "Direct memory and hardware control for maximum performance. Pointers, resource management (RAII), and modern C++.",
  "learn-rust": "Memory safety without garbage collection. Ownership, borrowing lifetimes, and fearless concurrency.",
  "learn-go": "Built for cloud scale and concurrent systems. Lightweight goroutines, channels, fast compilation, and single-binary deployments.",
  "learn-julia": "C speed with Python expressiveness for numerical computing, multiple dispatch, and scientific machine learning.",
  "learn-java": "Enterprise infrastructure backbone from Hadoop to Kafka. JVM internals, memory model, concurrency, and big data architecture.",
  "learn-scala": "Apache Spark's native language for big data processing. Combining functional and object-oriented paradigms with strong typing.",
  "learn-fp": "Predictable, maintainable code through immutability, pure functions, composition, and monadic structures.",
  "learn-bash": "The universal language of Linux servers and CI/CD pipelines. I/O streams, pipes, and text processing with sed and awk.",
  "learn-powershell": "Structured object pipelines, remote system administration, and automation for Windows and cross-platform environments.",
  "learn-cmd": "Fast automation in Windows environments. File system commands, environment variables, and batch scripting.",
  "learn-linux": "The foundation powering over 90% of global servers. Kernel architecture, process management, permissions, and file systems.",
  "learn-git": "Essential version control for engineering teams. Branching models, rebasing, merge conflict resolution, and history recovery.",
  "learn-networking": "Practical networking for software engineers. TCP/IP, OSI layers, DNS, routing, and real-world network troubleshooting.",
  "learn-cryptography": "Security foundations behind digital signatures and TLS. Cryptographic hashes, symmetric and asymmetric ciphers, and PKI.",
  "learn-software-design": "Writing maintainable, evolvable code. SOLID principles, GoF design patterns, layered architecture, and refactoring.",
  "learn-testing": "Test-driven development (TDD), unit and integration testing with pytest, mocking, and data validation pipelines.",
  "learn-technical-docs": "Architecture decision records (ADRs), RFCs, API specifications, and sustainable engineering knowledge management.",
  "learn-ddd": "Tackling domain complexity with strategic design, ubiquitous language, bounded contexts, aggregates, and Data Mesh.",
  "learn-sdd": "Specification-first engineering, OpenAPI and AsyncAPI contracts, schema-driven design, and AI-assisted development workflows.",
  "learn-bpmn": "End-to-end business process modeling with BPMN 2.0 standards, decision gateways, pools, and execution engines.",
  "learn-scientific-writing": "Rigorous technical reporting, IMRAD structure, reproducible experiments, and peer-review publication readiness.",
  "learn-tech-interviews": "Mastering technical interviews. System design, live algorithmic coding, SQL challenges, and architecture defense.",
  "learn-ai-pm": "Managing AI and data initiatives. Agile for probabilistic systems, CRISP-DM lifecycle, TCO, and ROI estimation.",
  "learn-licensing": "Legal requirements in open source, foundation model weights, dataset copyrights, and commercial compliance.",
  "learn-distributed-systems": "Engineering resilient distributed architectures. CAP theorem, Raft and Paxos consensus, sharding, and event-driven patterns.",
  "learn-docker": "Containerization essentials. Multi-stage image builds, container networking, volume persistence, and Docker Compose.",
  "learn-aws": "Core AWS cloud services for data engineers. S3, EC2, Lambda, IAM, and cloud-native data architectures.",
  "learn-azure": "Microsoft enterprise cloud ecosystem. Azure Data Factory, ADLS Gen2, Synapse Analytics, and cloud resource management.",
  "learn-databricks": "Unified lakehouse platform. Distributed Spark computing, Delta Lake architecture, and query optimization.",
  "learn-snowflake": "Decoupled compute and storage in modern data warehousing. Scalable SQL, Time Travel, zero-copy cloning, and data sharing.",
  "learn-grafana": "Real-time observability and dashboarding. Connecting metrics sources, writing PromQL queries, and proactive alerting.",
  "learn-pkgm": "Modern Python dependency management. Comparing pip, conda, and uv with virtual environments and reproducible builds.",
  "learn-kibana": "Visual analytics for Elastic Stack. Exploring log data in Discover, dashboard creation, and distributed monitoring.",
  "learn-logstash": "Centralized log ingestion and transformation. Real-time pipelines, Grok parsing, and routing to Elasticsearch.",
  "learn-splunk": "Enterprise machine data analytics and SIEM. Security monitoring, incident investigation, and SPL query mastery.",
  "learn-kubernetes": "Production container orchestration. Cluster architecture, Pods, Deployments, Services, and StatefulSets at scale.",
  "learn-gcp": "Google Cloud for big data and AI. Cloud Storage, scalable analytics with BigQuery, serverless Cloud Run, and Vertex AI.",
  "learn-terraform": "Infrastructure as Code (IaC). Declarative HCL syntax, resource lifecycles, state management, and modular cloud provisioning.",
  "learn-sql": "The definitive data language. Window functions, CTEs, subqueries, indexing strategies, and query plan optimization.",
  "learn-dax": "Advanced analytics in Power BI. Evaluation contexts, row and filter context, CALCULATE internals, and time intelligence.",
  "learn-m": "Power Query data transformation language. Ingesting, cleaning, and shaping heterogeneous data sources for reporting models.",
  "learn-spark": "Large-scale distributed data processing. Spark DataFrames, Catalyst optimizer, partitioning, and in-memory execution.",
  "learn-hadoop": "Distributed storage and processing fundamentals. HDFS architecture, MapReduce paradigms, and YARN resource negotiation.",
  "learn-mongodb": "Document database modeling. Flexible JSON/BSON schemas, compound indexing, and aggregation pipelines.",
  "learn-elasticsearch": "Sub-second search across billions of documents. Inverted indexes, BM25 scoring, fuzzy matching, and text analyzers.",
  "learn-data-storytelling": "Transforming numbers into persuasive narratives. Gestalt design principles, reducing visual cognitive load, and executive reporting.",
  "learn-data-modeling": "Designing reliable data schemas. ER diagrams, normalization, Kimball dimensional modeling, star schemas, and OLTP vs OLAP.",
  "learn-data-governance": "Ensuring data quality and compliance. Data contracts, lineage tracking, metadata catalogs, PII privacy, and auditing.",
  "learn-dashboard-kpi": "Designing actionable executive dashboards. Leading vs lagging indicators, information hierarchy, and cognitive ergonomics.",
  "learn-duckdb": "Fast in-process analytical SQL. Columnar vectorized execution, zero-copy Parquet reading, and serverless analytics.",
  "learn-dvc": "Version control for data and machine learning models. Git-like dataset tracking, remote storage caching, and reproducible pipelines.",
  "learn-dbt": "Software engineering best practices applied to SQL transformations. Modular models, DAG lineage, automated testing, and documentation.",
  "learn-airflow": "Authoring and orchestrating complex data workflows. Python DAG definitions, task dependencies, sensor triggers, and failure recovery.",
  "learn-kafka": "High-throughput distributed event streaming. Topics, partitions, producer/consumer patterns, and exactly-once processing semantics.",
  "learn-mlflow": "End-to-end machine learning lifecycle management. Experiment tracking, model packaging, registry governance, and serving.",
  "learn-dataops": "Agile principles for data engineering. Continuous integration and delivery (CI/CD), automated quality checks, and pipeline observability.",
  "learn-mlops": "Bridging machine learning prototypes to reliable production systems. Continuous training (CT), model monitoring, drift detection, and automated deployment.",
  "learn-llmops": "Deploying and managing large language models at scale. High-throughput inference engines (vLLM, Triton), prompt routing, semantic caching, and cost monitoring.",
  "learn-mlsecops": "Defending AI pipelines and models against novel cyber threats. Prompt injection defense, data poisoning detection, weight extraction mitigation, and model provenance.",
  "learn-ml": "Applied machine learning from hypothesis to evaluation. Regression, classification, clustering, cross-validation, and feature engineering with scikit-learn.",
  "learn-mlmath": "Mathematical foundations of machine learning. Linear algebra, matrix calculus, multivariate gradients, and vector space geometry.",
  "learn-mlstats": "Statistical rigor for data science. Hypothesis testing, Bayesian inference, probability distributions, confidence intervals, and ANOVA.",
  "learn-ts": "Time series forecasting and analysis. Trend and seasonality decomposition, stationarity tests, ARIMA, Prophet, and neural network forecasting.",
  "learn-dl": "Deep learning from perceptrons to modern neural architectures. Activation functions, backpropagation, and hands-on PyTorch modeling.",
  "learn-rl": "Reinforcement learning and autonomous decision agents. Markov decision processes, Q-learning, deep Q-networks (DQN), and policy gradients.",
  "learn-nlp": "Natural language processing foundations. Tokenization, word and sentence embeddings, sequence models, transformers, and semantic parsing.",
  "learn-cv": "Computer vision and image analysis. Convolutional neural networks (CNNs), object detection, semantic segmentation, and visual feature extraction.",
  "learn-datastructure": "Essential data structures for software engineers. Arrays, linked lists, stacks, queues, hash tables, trees, heaps, and graphs.",
  "learn-algorithm": "Designing and analyzing scalable algorithms. Big-O complexity, search algorithms, sorting, dynamic programming, and graph algorithms.",
  "learn-llm": "Deep dive into Large Language Models. Self-attention mechanisms, Transformer architectures, prompt engineering, LoRA fine-tuning, and alignment.",
  "learn-ml-patterns": "Battle-tested architectural patterns in machine learning. Feature stores, cascading models, checkpointing, and resilient serving topologies.",
  "learn-critical-thinking": "Analytical defense against faulty reasoning. Correlation vs causation, Simpson's paradox, selection bias, and avoiding p-hacking pitfalls.",
  "learn-rag": "Retrieval-Augmented Generation for enterprise knowledge. Vector databases, dense embeddings, HNSW indexing, reranking, and semantic retrieval.",
  "learn-agents": "Autonomous agent architectures. ReAct patterns, Model Context Protocol (MCP), tool execution, working memory, and multi-agent coordination.",
  "learn-optimization": "Mathematical programming and combinatorial optimization. Linear programming, integer programming, and constraint solving with Google OR-Tools.",
  "learn-web-fundamentals": "Core web architecture. HTTP protocols, client-server models, DOM tree manipulation, semantic HTML, responsive CSS, and modern JavaScript.",
  "learn-django": "Batteries-included Python web framework. MTV architecture, built-in ORM, automated migrations, authentication, and secure admin interfaces.",
  "learn-flask": "Lightweight Python microframework. HTTP request lifecycles, routing, Jinja templating, and building modular microservices.",
  "learn-streamlit": "Rapid data app development in pure Python. Interactive widgets, data caching, live visualization, and deploying machine learning prototypes.",
  "learn-shiny": "Reactive web applications for R and Python. Reactive graphs, dynamic inputs, statistical dashboards, and interactive visual analytics.",
  "learn-api": "Designing reliable web APIs. RESTful principles, Pydantic data validation, automated OpenAPI documentation, and async FastAPI services.",
  "learn-scraping": "Web data extraction and harvesting. HTTP requests, HTML parsing with BeautifulSoup, browser automation with Selenium, and resilient scrapers.",
  "learn-arduino": "Embedded programming and physical computing. Microcontroller I/O, analog/digital sensors, actuator control, and I2C/SPI communication.",
  "learn-raspberrypi": "Single-board computing for Industry 4.0. Linux on ARM, GPIO programming, edge telemetry, industrial sensor gateways, and cloud sync.",
  "learn-enterprise-blockchain": "Permissioned distributed ledgers for Industry 4.0. Immutable supply chain tracking, smart contracts, and Hyperledger Fabric.",
  "learn-iiot": "Industrial Internet of Things architecture. Connecting operational technology (OT) to cloud platforms with MQTT, OPC-UA, and edge telemetry processing.",
  "learn-tinyml": "Machine learning on ultra-low-power microcontrollers. Quantization, model compression, TensorFlow Lite for Microcontrollers, and edge sensor inference."
};

const COURSE_DESC_DE = {
  "learn-python": "Von einfacher Automatisierung bis Machine Learning. Speichermodell, Datenstrukturen und algorithmische Aufgaben Schritt für Schritt.",
  "learn-r": "Statistische Datenanalyse, Datenbereinigung im tidyverse, publikationsreife Grafiken mit ggplot2 und Simulationen.",
  "learn-cpp": "Direkte Speicher- und Hardwarekontrolle für maximale Ausführungsgeschwindigkeit. Zeiger, Ressourcenmanagement (RAII) und modernes C++.",
  "learn-rust": "Speichersicherheit ohne Garbage Collector. Ownership-System, Borrowing-Lifetimes und daten-rennfreie Nebenläufigkeit.",
  "learn-go": "Entwickelt für Cloud-Dienste und skalierbare Systeme. Leichtgewichtige Goroutinen, Kanäle, schnelle Kompilierung und Single-Binary-Deployments.",
  "learn-julia": "C-Geschwindigkeit mit Python-Lesbarkeit für numerische Berechnungen, Multiple Dispatch und wissenschaftliches Rechnen.",
  "learn-java": "Das Rückgrat moderner Unternehmenssysteme von Hadoop bis Kafka. JVM-Interna, Speichermodell, Nebenläufigkeit und Big-Data-Architektur.",
  "learn-scala": "Die native Sprache von Apache Spark für verteilte Datenverarbeitung. Funktionale und objektorientierte Paradigmen mit starkem Typsystem.",
  "learn-fp": "Vorhersehbarer, wartbarer Code durch Unveränderlichkeit, reine Funktionen, Komposition und monadische Strukturen.",
  "learn-bash": "Die universelle Sprache von Linux-Servern und CI/CD-Pipelines. E/A-Datenströme, Pipes und Textverarbeitung mit sed und awk.",
  "learn-powershell": "Strukturierte Objekt-Pipelines, Remote-Systemadministration und plattformübergreifende Automatisierung für Windows und Linux.",
  "learn-cmd": "Schnelle Automatisierung in Windows-Umgebungen. Dateisystembefehle, Umgebungsvariablen und Batch-Skripte.",
  "learn-linux": "Das Fundament von über 90 % aller weltweiten Server. Kernel-Architektur, Prozessverwaltung, Zugriffsrechte und Dateisysteme.",
  "learn-git": "Unverzichtbare Versionskontrolle für Entwicklungsteams. Verzweigungsmodelle, Rebase, Konfliktlösung und Versionshistorie.",
  "learn-networking": "Praxisnahe Netzwerkgrundlagen für Software-Engineers. TCP/IP, OSI-Schichten, DNS, Routing und Fehlerdiagnose in realen Systemen.",
  "learn-cryptography": "Sicherheitsfundamente digitaler Signaturen und Verschlüsselung. Kryptografische Hashes, symmetrische und asymmetrische Verfahren und PKI.",
  "learn-software-design": "Wartbaren, zukunftssicheren Code schreiben. SOLID-Prinzipien, GoF-Entwurfsmuster, Schichtenarchitektur und Refactoring.",
  "learn-testing": "Testgetriebene Entwicklung (TDD), Unit- und Integrationstests mit pytest, Mocking und Validierung von Datenpipelines.",
  "learn-technical-docs": "Architektur-Entscheidungsprotokolle (ADRs), RFCs, API-Spezifikationen und nachhaltiges Wissensmanagement im Team.",
  "learn-ddd": "Beherrschung fachlicher Komplexität mit Domain-Driven Design, Ubiquitous Language, Bounded Contexts und Data-Mesh-Architekturen.",
  "learn-sdd": "Spezifikationsgetriebene Entwicklung (SDD), OpenAPI- und AsyncAPI-Verträge, Schema-First-Design und KI-gestützte Entwicklungs-Workflows.",
  "learn-bpmn": "End-to-End-Geschäftsprozessmodellierung nach BPMN 2.0-Standards, Entscheidungsgateways, Pools und Anbindung an Ausführungs-Engines.",
  "learn-scientific-writing": "Präzise wissenschaftliche Dokumentation, IMRAD-Struktur, reproduzierbare Experimente und Vorbereitung auf Peer-Reviews.",
  "learn-tech-interviews": "Erfolgreich in technischen Interviews. System Design, Live-Coding von Algorithmen, komplexe SQL-Aufgaben und Architekturentscheidungen.",
  "learn-ai-pm": "Steuerung von KI- und Datenprojekten. Agile Methoden für probabilistische Systeme, CRISP-DM, TCO-Berechnung und ROI-Ermittlung.",
  "learn-licensing": "Rechtliche Grundlagen bei Open-Source-Lizenzen, Modellgewichten, Urheberrechten an Datensätzen und kommerzieller Nutzung.",
  "learn-distributed-systems": "Entwicklung hochverfügbarer verteilter Systeme. CAP-Theorem, Raft- und Paxos-Konsens, Sharding und ereignisgesteuerte Architekturen.",
  "learn-docker": "Praktische Containerisierung. Mehrstufige Builds, Container-Netzwerke, Datenvolumen und Multi-Container-Orchestrierung mit Docker Compose.",
  "learn-aws": "Zentrale AWS-Cloud-Dienste für Data Engineers. S3, EC2, Lambda, IAM und moderne cloud-native Datenarchitekturen.",
  "learn-azure": "Das Microsoft-Cloud-Ökosystem für Unternehmen. Azure Data Factory, ADLS Gen2, Synapse Analytics und Cloud-Ressourcenverwaltung.",
  "learn-databricks": "Integrierte Lakehouse-Plattform. Verteilte Berechnungen mit Spark, Delta-Lake-Architektur und Query-Optimierung.",
  "learn-snowflake": "Entkoppelte Rechen- und Speicherkapazitäten im modernen Data Warehousing. Skalierbares SQL, Time Travel und Zero-Copy Cloning.",
  "learn-grafana": "Echtzeit-Monitoring und Observability. Anbindung verschiedener Datenquellen, Schreiben von PromQL-Abfragen und Alarmsysteme.",
  "learn-pkgm": "Modernes Python-Paketmanagement. Vergleich von pip, conda und uv mit virtuellen Umgebungen und reproduzierbaren Builds.",
  "learn-kibana": "Visuelle Datenanalyse im Elastic Stack. Erkundung von Logdaten in Discover, interaktive Dashboards und Systemüberwachung.",
  "learn-logstash": "Zentrale Log-Erfassung und Transformation. Echtzeit-Pipelines, Grok-Muster für Parsing und Weiterleitung an Elasticsearch.",
  "learn-splunk": "Analyse großer Mengen an Maschinendaten und SIEM. Sicherheitsüberwachung, Ereignisanalyse und SPL-Abfragen.",
  "learn-kubernetes": "Container-Orchestrierung im Produktivbetrieb. Cluster-Architektur, Pods, Deployments, Services und StatefulSets.",
  "learn-gcp": "Google Cloud für Big Data und künstliche Intelligenz. Cloud Storage, Analysen mit BigQuery, Cloud Run und Vertex AI.",
  "learn-terraform": "Infrastructure as Code (IaC). Deklarative HCL-Syntax, Ressourcen-Lebenszyklen, Statusverwaltung und Cloud-Bereitstellung.",
  "learn-sql": "Die fundamentale Datensprache. Fensterfunktionen, CTEs, Unterabfragen, Indexierung und Ausführungsplan-Optimierung.",
  "learn-dax": "Fortgeschrittene Datenanalyse in Power BI. Filter- und Zeilenkontexte, CALCULATE-Funktion und Zeitintelligenz-Kennzahlen.",
  "learn-m": "Power-Query-Transformationssprache. Bereinigung, Strukturierung und Zusammenführung heterogener Datenquellen.",
  "learn-spark": "Verteilte Datenverarbeitung im großen Maßstab. Spark DataFrames, Catalyst-Optimierer, Partitionierung und In-Memory-Berechnungen.",
  "learn-hadoop": "Grundlagen verteilter Datenspeicherung und -verarbeitung. HDFS-Architektur, MapReduce-Paradigmen und YARN-Ressourcenverwaltung.",
  "learn-mongodb": "Dokumentenorientierte Datenbanken. Flexible JSON/BSON-Schemas, zusammengesetzte Indizes und Aggregation Pipelines.",
  "learn-elasticsearch": "Volltextsuche im Millisekundenbereich in Milliarden Dokumenten. Invertierte Indizes, BM25-Relevanz, unscharfe Suche und Textanalyse.",
  "learn-data-storytelling": "Daten in überzeugende Berichte verwandeln. Gestaltgesetze der visuellen Wahrnehmung und datengestützte Entscheidungsfindung.",
  "learn-data-modeling": "Solide Datenschemata entwerfen. ER-Diagramme, Normalisierung, Kimball-Dimensionierung, Sternschemata und OLTP vs OLAP.",
  "learn-data-governance": "Datenqualität und Compliance sicherstellen. Datenverträge, Lineage-Tracking, Metadatenkataloge und Datenschutz.",
  "learn-dashboard-kpi": "Effektive Management-Dashboards gestalten. Früh- und Spätindikatoren, Informationshierarchie und Benutzeroberflächen.",
  "learn-duckdb": "Schnelles In-Process Analytical SQL. Spaltenbasierte vektorisierte Ausführung, Parquet-Direktabfragen und Ad-hoc-Analytik.",
  "learn-dvc": "Versionskontrolle für Daten und Machine-Learning-Modelle. Datensatz-Tracking, Remote-Storage-Caching und reproduzierbare Pipelines.",
  "learn-dbt": "Software-Engineering-Best-Practices für SQL. Modulare Transformationsmodelle, DAG-Abhängigkeiten, automatisierte Tests und Dokumentation.",
  "learn-airflow": "Orchestrierung komplexer Daten-Workflows. Python-DAG-Definitionen, Aufgabenabhängigkeiten, Sensoren und Fehlerbehandlung.",
  "learn-kafka": "Verteilte Event-Streaming-Plattform. Topics, Partitionen, Producer- und Consumer-Muster und Exactly-Once-Verarbeitung.",
  "learn-mlflow": "Ganzheitliches Management des ML-Lebenszyklus. Experiment-Tracking, Modell-Packaging, Registry und Deployment.",
  "learn-dataops": "Agile Methoden für Daten-Pipelines. Kontinuierliche Integration und Bereitstellung (CI/CD), Datenqualitätsprüfungen und Monitoring.",
  "learn-mlops": "Von experimentellen Modellen zu stabilen Produktionssystemen. Kontinuierliches Training (CT), Modellüberwachung und Drift-Erkennung.",
  "learn-llmops": "Skalierung und Betrieb großer Sprachmodelle. Hochleistungs-Inferenz-Engines (vLLM, Triton), Prompt-Routing und Kostenkontrolle.",
  "learn-mlsecops": "Sicherheit für KI-Pipelines. Schutz vor Prompt-Injections, Erkennung von Data Poisoning und Absicherung der ML-Lieferkette.",
  "learn-ml": "Angewandtes Machine Learning von der Hypothese zur Evaluation. Regression, Klassifikation, Clustering und Feature-Engineering mit scikit-learn.",
  "learn-mlmath": "Mathematische Grundlagen des maschinellen Lernens. Lineare Algebra, Matrix-Kalkül, Gradientenoptimierung und Vektorräume.",
  "learn-mlstats": "Statistische Fundamente für Data Science. Hypothesentests, Bayessche Inferenz, Wahrscheinlichkeitsverteilungen und Konfidenzintervalle.",
  "learn-ts": "Zeitreihenanalyse und Vorhersagemodelle. Zerlegung von Trend und Saisonalität, Stationaritätstests, ARIMA, Prophet und neuronale Netze.",
  "learn-dl": "Deep Learning von Perzeptronen bis zu modernen Netzen. Aktivierungsfunktionen, Backpropagation und praktisches Modelltraining mit PyTorch.",
  "learn-rl": "Reinforcement Learning und autonome Entscheidungsagenten. Markov-Entscheidungsprozesse, Q-Learning, DQN und Policy Gradients.",
  "learn-nlp": "Verarbeitung natürlicher Sprache. Tokenisierung, Worteinbettungen, Sequenzmodelle, Transformer-Architekturen und semantische Analyse.",
  "learn-cv": "Computer Vision und Bildverarbeitung. Convolutional Neural Networks (CNNs), Objekterkennung, Bildsegmentierung und Feature-Extraktion.",
  "learn-datastructure": "Fundamentale Datenstrukturen für Softwareentwickler. Arrays, verkettete Listen, Stacks, Queues, Hashmaps, Bäume und Graphen.",
  "learn-algorithm": "Entwurf und Analyse skalierbarer Algorithmen. Big-O-Komplexität, Suchverfahren, Sortieren, dynamische Programmierung und Graphalgorithmen.",
  "learn-llm": "Fundiertes Verständnis großer Sprachmodelle. Self-Attention, Transformer-Architektur, Prompt-Engineering, LoRA-Finetuning und Modell-Alignment.",
  "learn-ml-patterns": "Praxiserprobte Architekturmuster für Machine Learning. Feature Stores, Kaskadierung, Checkpointing und resiliente Inferenzsysteme.",
  "learn-critical-thinking": "Analytisches und kritisches Denken bei Daten. Korrelation vs Kausalität, Simpson-Paradoxon, Selektionsverzerrung und p-Hacking-Fallen.",
  "learn-rag": "Retrieval-Augmented Generation für Wissensdatenbanken. Vektordatenbanken, HNSW-Indizierung, Reranking und semantische Dokumentensuche.",
  "learn-agents": "Autonome KI-Agentenarchitekturen. ReAct-Muster, Model Context Protocol (MCP), Werkzeugausführung und Multi-Agenten-Orchestrierung.",
  "learn-optimization": "Mathematische Optimierung und Operations Research. Lineare und ganzzahlige Programmierung sowie Constraint-Solving mit Google OR-Tools.",
  "learn-web-fundamentals": "Web-Grundlagen und Architektur. HTTP-Protokolle, Client-Server-Modelle, DOM-Manipulation, semantisches HTML, CSS und JavaScript.",
  "learn-django": "Ganzheitliches Python-Webframework. MTV-Architektur, integriertes ORM, automatisierte Migrationen, Authentifizierung und Admin-Panel.",
  "learn-flask": "Leichtgewichtiges Python-Mikroframework. HTTP-Lebenszyklus, Routing, Jinja-Templates und Entwicklung modularer APIs.",
  "learn-streamlit": "Schnelle Erstellung von Daten-Webapps mit reinem Python. Interaktive Widgets, Daten-Caching, Live-Visualisierung und ML-Dashboards.",
  "learn-shiny": "Reaktive Webanwendungen für R und Python. Reaktive Graphen, dynamische Benutzeroberflächen und statistische Echtzeit-Dashboards.",
  "learn-api": "Entwurf zuverlässiger Web-APIs. RESTful-Prinzipien, Pydantic-Validierung, automatisierte OpenAPI-Dokumentation und FastAPI.",
  "learn-scraping": "Strukturierte Datenextraktion aus dem Web. HTTP-Anfragen, HTML-Parsing mit BeautifulSoup, Browserautomatisierung mit Selenium und Crawler.",
  "learn-arduino": "Mikrocontroller-Programmierung und Physical Computing. E/A-Pins, analoge und digitale Sensoren, Motorsteuerung und I2C/SPI-Protokolle.",
  "learn-raspberrypi": "Single-Board-Computer für Industrie 4.0. Embedded Linux, GPIO-Programmierung, Edge-Telemetrie und Anbindung an Cloud-Dienste.",
  "learn-enterprise-blockchain": "Permissioned Distributed Ledgers für Industrie 4.0. Unveränderliche Lieferkettenverfolgung, Smart Contracts und Hyperledger Fabric.",
  "learn-iiot": "Industrial Internet of Things (IIoT). Verbindung von Betriebstechnik (OT) mit IT-Cloudplattformen via MQTT, OPC-UA und Edge-Verarbeitung.",
  "learn-tinyml": "Machine Learning auf ressourcenbeschränkten Mikrocontrollern. Quantisierung, Gewichtsreduktion, TensorFlow Lite for Microcontrollers und Sensor-KI."
};

const KNOWN_COURSE_VISITORS = {
  "learn-python": {
    // Abacus-backed (learn-python's own counter is the source of truth).
    abacusApi: "https://abacus.jasoncameron.dev",
    abacusNamespace: "alisadeghiaghili.github.io",
    abacusKey: "learn-python-unique-visitors",
  },
  "learn-sql": {
    // Abacus-backed (learn-sql's own counter is the source of truth; its site
    // displays `max(historicalOffset + server value, baseCount)`, so mirror
    // that here). The landing page sends one `hit` per unique browser, then
    // only `get`s. `baseCount` is the course's own offline floor, so the badge
    // paints a real number before/independent of the counter API.
    abacusApi: "https://abacus.jasoncameron.dev",
    abacusNamespace: "alisadeghiaghili.github.io",
    abacusKey: "learn-sql-unique-visitors",
    historicalOffset: 33,
    baseCount: 33,
  },
  "learn-pkgm": {
    // Abacus-backed (learn-pkgm's own counter is the source of truth; its site
    // displays `max(SEED_COUNT + server value, floor)` with SEED_COUNT = 11,
    // so mirror that here). The landing page sends one `hit` per unique
    // browser, then only `get`s. `baseCount` is the course's own offline
    // floor, so the badge paints a real number before/independent of the API.
    abacusApi: "https://abacus.jasoncameron.dev",
    abacusNamespace: "alisadeghiaghili.github.io",
    abacusKey: "learn-pkgm-unique-visitors",
    historicalOffset: 11,
    baseCount: 11,
  },
  "learn-r": {
    countApi: "https://countapi.mileshilliard.com/api/v1/get/alisadeghiaghili-learn-r",
    historicalOffset: 18,
    baseCount: 45,
  },
  "learn-cmd": {
    countApi: "https://countapi.mileshilliard.com/api/v1/get/alisadeghiaghili-learn-cmd",
    historicalOffset: 43,
    baseCount: 44,
  },
  "learn-dvc": {
    countApi: "https://countapi.mileshilliard.com/api/v1/get/alisadeghiaghili-learn-dvc",
    historicalOffset: 203,
    baseCount: 204,
  },
  "learn-mlops": {
    badgeUrl: "https://api.visitorbadge.io/api/combined?path=learn-mlops",
    baseCount: 1,
  },
};

const READY_ORDER = {
  published: [
    "learn-python",
    "learn-sql",
    "learn-git",
    "learn-r",
    "learn-dbt",
    "learn-dvc",
    "learn-pkgm",
    "learn-cmd",
  ],
  near_complete: [
    "learn-ml",
    "learn-mlops",
    "learn-api",
    "learn-linux",
    "learn-powershell",
    "learn-ts",
    "learn-fp",
  ],
};

const STATUS_PRIORITY = {
  published: 0,
  near_complete: 1,
  in_development: 2,
  planned: 3,
};

const LEARNING_TRACKS = [
  {
    id: "data-engineering",
    slugs: ["learn-sql", "learn-python", "learn-git", "learn-dbt", "learn-airflow"],
  },
  {
    id: "analytics",
    slugs: ["learn-r", "learn-sql", "learn-python", "learn-ts", "learn-ml"],
  },
  {
    id: "mlops",
    slugs: ["learn-pkgm", "learn-git", "learn-dvc", "learn-mlops", "learn-docker"],
  },
  {
    id: "systems",
    slugs: ["learn-cmd", "learn-powershell", "learn-linux", "learn-git", "learn-api"],
  },
];

const SANDBOX_LABS = {
  python: {
    slug: "learn-python",
    filename: "orders_total.py",
    defaultCode:
      "orders = [45, 120, 85, 240, 150]\n" +
      "total = sum(x for x in orders if x >= 100)\n" +
      "print(total)",
  },
  sql: {
    slug: "learn-sql",
    filename: "sales_by_region.sql",
    defaultCode:
      "SELECT region, SUM(revenue) AS total\n" +
      "FROM sales\n" +
      "GROUP BY region\n" +
      "ORDER BY total DESC;",
  },
  git: {
    slug: "learn-git",
    filename: "terminal.sh",
    defaultCode:
      "git status\n" +
      "git checkout -b fix-etl\n" +
      "git add pipeline.py\n" +
      'git commit -m "Handle null timestamps"',
  },
};

const I18N = {
  fa: {
    dir: "rtl",
    brandTitle: "Aghili Labs — آزمایشگاه تعاملی و رایگان برنامه‌نویسی و داده",
    brandDesc: "دوره‌های تعاملی رایگان و بدون نیاز به نصب علی صادقی عقیلی در برنامه‌نویسی، مهندسی داده، سیستم‌ها و هوش مصنوعی. آموزش حق همه است.",
    skipToContent: "رفتن به محتوای اصلی",
    navMainAria: "ناوبری اصلی",
    navReady: "دوره‌های آماده",
    navTracks: "مسیرها",
    navCourses: "کاتالوگ کامل",
    navAbout: "داستان",
    navSupport: "حمایت",
    navSearch: "جستجو",
    navSearchAria: "جستجوی دوره‌ها",
    navMenuAria: "باز کردن منو",
    langSwitchAria: "انتخاب زبان",
    langFa: "فا",
    themeToDark: "تغییر به حالت تیره",
    themeToLight: "تغییر به حالت روشن",
    themeLabelDark: "حالت تیره",
    themeLabelLight: "حالت روشن",
    heroHeading: "آزمایشگاه تعاملی و رایگان برنامه‌نویسی، داده و سیستم‌ها",
    heroLede: "کد بنویسید، کوئری اجرا کنید و مفاهیم مهندسی را مستقیم داخل مرورگر و بدون نصب هیچ ابزاری تمرین کنید. ساخته‌شده توسط <strong>علی صادقی عقیلی</strong>، کاملاً رایگان و متن‌باز، با باور به اینکه آموزش حق همه است.",
    heroStartReady: "شروع با دوره‌های آماده",
    heroBrowseCatalog: "مرور کاتالوگ ۸۹ دوره",
    heroMetricsAria: "آمار مجموعه",
    heroMetricReady: "دورهٔ آماده و فعال",
    heroMetricCourses: "دوره در نقشهٔ راه",
    heroMetricCategories: "حوزهٔ مهندسی",
    heroMetricVisitors: "بازدید یکتای سایت",
    sandboxTabsAria: "نمونه محیط تمرین",
    sandboxPreviewLabel: "پیش‌نمایش تعاملی مرورگر",
    sandboxReset: "بازنشانی",
    sandboxRun: "اجرا در مرورگر",
    sandboxHint: "بدون نصب و اجرا در سمت کلاینت",
    sandboxOutputLabel: "خروجی",
    sandboxPrompts: {
      python: "چالش نمونه (پایتون): مجموع سفارش‌هایی با مبلغ ۱۰۰ یا بیشتر را حساب و چاپ کنید. می‌توانید عددها یا شرط را ویرایش و دوباره اجرا کنید.",
      sql: "چالش نمونه (SQL): مجموع فروش هر منطقه را از جدول sales محاسبه و به ترتیب نزولی مرتب کنید.",
      git: "چالش نمونه (Git): وضعیت مخزن را ببینید، شاخهٔ جدید بسازید و تغییر فایل pipeline.py را کامیت کنید.",
    },
    sandboxLaunch: {
      python: "ورود به دورهٔ کامل پایتون (learn-python)",
      sql: "ورود به دورهٔ کامل SQL (learn-sql)",
      git: "ورود به دورهٔ کامل گیت (learn-git)",
    },
    sandboxPass: "چالش با موفقیت تأیید شد",
    sandboxRan: "اجرا شد (خروجی سفارشی)",
    sandboxErr: "خطا در دستور",
    readyHeading: "همین حالا وارد تمرین شوید",
    readyLede: "دوره‌های منتشرشده و نزدیک به انتشار با محیط اجرای زنده در مرورگر و پشتیبانی کامل از تمرین‌های مرحله‌به‌مرحله در دسترس هستند.",
    readyTabsAria: "فیلتر دوره‌های فعال",
    readyTabPublished: "منتشرشده",
    readyTabNearComplete: "تقریباً تمام",
    openCourseCue: "شروع تمرین",
    openCourseReviewCue: "ورود به نسخهٔ بازبینی",
    openCourseDevCue: "مشاهدهٔ نسخهٔ در دست ساخت",
    langMultiShort: "فارسی، انگلیسی، آلمانی",
    langEnShort: "محتوای انگلیسی",
    methodHeading: "چرا یادگیری در Aghili Labs متفاوت است",
    method1Title: "اجرای واقعی در مرورگر، بدون نصب",
    method1Body: 'هر دوره با موتورهای سمت کلاینت مانند <span class="tech" dir="ltr" translate="no">Pyodide</span>، <span class="tech" dir="ltr" translate="no">WebR</span>، <span class="tech" dir="ltr" translate="no">SQLite Wasm</span> یا فایل‌سیستم شبیه‌سازی‌شده اجرا می‌شود تا بدون درگیری با نصب و تنظیمات، بلافاصله تمرین کنید.',
    method2Title: "چالش‌های مرحله‌به‌مرحله با بازخورد فوری",
    method2Body: "مفاهیم به‌جای توضیح‌های طولانی، از طریق تمرین‌های سطح‌بندی‌شده، بررسی آنی خروجی، خطایابی شفاف و ساخت مدل ذهنی دقیق آموزش داده می‌شوند.",
    method3Title: "طراحی‌شده برای فارسی، انگلیسی و آلمانی",
    method3Body: "تمام دوره‌های منتشرشده به سه زبان در دسترس هستند؛ با چیدمان استاندارد راست‌به‌چپ برای فارسی و ایزوله‌سازی دقیق اصطلاحات و کدهای فنی.",
    tracksHeading: "مسیرهای پیشنهادی یادگیری",
    tracksLede: "اگر نمی‌دانید از کجا شروع کنید، یکی از مسیرهای زیر را بر اساس هدف شغلی خود انتخاب کنید. دوره‌های منتشرشده همین حالا قابل اجرا هستند.",
    trackMeta: {
      "data-engineering": {
        title: "مسیر مهندسی داده",
        desc: "از کوئری‌نویسی و پایتون تا کنترل نسخه، مدل‌سازی تحلیلی با dbt و ارکستراسیون.",
      },
      analytics: {
        title: "مسیر تحلیل داده و آمار",
        desc: "محاسبات آماری با R، تحلیل رابطه‌ای با SQL، سری‌های زمانی و یادگیری ماشین.",
      },
      mlops: {
        title: "مسیر MLOps و پایپ‌لاین تکرارپذیر",
        desc: "مدیریت محیط و بسته‌ها، نسخه‌بندی کد و دیتاست با DVC و عملیات پایدار مدل.",
      },
      systems: {
        title: "مسیر سیستم، خط فرمان و API",
        desc: "تسلط بر شل، لینوکس، کنترل نسخه با گیت و طراحی سرویس‌های وب با API.",
      },
    },
    coursesHeading: "کاتالوگ کامل و نقشهٔ راه دوره‌ها",
    coursesLede: "تمامی ۸۹ دوره در ۹ حوزهٔ تخصصی؛ دوره‌های فعال در ابتدای هر حوزه قرار دارند و دوره‌های برنامه‌ریزی‌شده به‌عنوان نقشهٔ راه عمومی نمایش داده می‌شوند.",
    statusSummaryAria: "وضعیت آمادگی دوره‌ها",
    statusBarAria: "توزیع وضعیت ۸۹ دوره",
    statusTabsAria: "فیلتر بر اساس وضعیت دوره",
    statusFilterClear: "نمایش همه",
    statusFilterActiveText: "فیلتر وضعیت: {label} ({count} دوره)",
    statusLegendPublished: "منتشرشده",
    statusLegendNearComplete: "تقریباً تمام",
    statusLegendInDev: "در حال توسعه",
    statusLegendPlanned: "برنامه‌ریزی‌شده",
    statusCardLabelPublished: "منتشرشده",
    statusCardSubPublished: "آنلاین و آمادهٔ یادگیری",
    statusCardLabelNearComplete: "تقریباً تمام",
    statusCardSubNearComplete: "در مراحل پایانی بازبینی",
    statusCardLabelInDev: "در حال توسعه",
    statusCardSubInDev: "سندباکس و چالش‌ها در دست ساخت",
    statusCardLabelPlanned: "برنامه‌ریزی‌شده",
    statusCardSubPlanned: "سرفصل‌ها در نوبت پیاده‌سازی",
    searchPlaceholder: "جستجوی دوره؛ مثلاً پایتون، SQL یا Git",
    searchAria: "جستجو در دوره‌ها",
    searchClearAria: "پاک کردن جستجو",
    categoryTabsAria: "دسته‌بندی دوره‌ها",
    resultSummaryAll: "نمایش {shown} از {total} دوره",
    emptyTitle: "دوره‌ای مطابق با جستجو یا فیلتر فعلی پیدا نشد",
    emptyHint: "عبارت جستجو را تغییر دهید یا فیلتر وضعیت و دسته‌بندی را بازنشانی کنید.",
    emptyResetBtn: "بازنشانی همهٔ فیلترها",
    aboutHeading: "از تجربهٔ صنعت تا آموزش آزاد",
    authorName: "علی صادقی عقیلی",
    authorSub: "Ali Sadeghi Aghili",
    cred1Label: "تحصیلات",
    cred1Val: "دکترای مهندسی صنایع، گرایش اتوماسیون",
    cred2Label: "سابقهٔ تخصصی",
    cred2Val: "فعالیت حرفه‌ای در حوزهٔ داده از ۱۳۹۱ (۲۰۱۲)",
    cred3Label: "صنعت و مشاوره",
    cred3Val: "مشاورهٔ هوش مصنوعی، داده و انقلاب صنعتی چهارم",
    cred4Label: "تدریس",
    cred4Val: "مرکز آموزش‌های دانشگاه صنعتی شریف و مؤسسات تهران",
    quoteText: "«خواندن به‌تنهایی کافی نیست. باید دست به کار شوید، اشتباه کنید و دوباره امتحان کنید. این دوره‌ها برای همین ساخته شده‌اند.»",
    storyNarrative:
      '<p>فعالیت حرفه‌ای‌ام در حوزهٔ داده را از سال ۱۳۹۱ شروع کردم و امروز در زمینهٔ برنامه‌نویسی، مهندسی داده، علم داده و سامانه‌های مرتبط با انقلاب صنعتی چهارم کار می‌کنم؛ از ساخت پایپ‌لاین‌های <span class="tech" dir="ltr" translate="no">ETL</span> و مدل‌سازی آماری تا یادگیری ماشین و سامانه‌های صنعتی.</p>' +
      "<p>این مجموعه را ابتدا برای آموزش تیمم ساختم. بعد برای ادای دین به مردم کشورم گسترشش دادم؛ آدم‌هایی که با وجود همهٔ سختی‌ها همچنان برای ساخت آینده تلاش می‌کنند. نمی‌خواهم کسی به‌خاطر هزینهٔ دوره از یادگیری باز بماند.</p>" +
      "<p>امروز این دوره‌ها با اولویت مردم ایران و در دسترس برای هر یادگیرنده‌ای در سراسر دنیا منتشر می‌شوند تا تجربه‌های واقعی کار و تدریس به ابزارهایی کاربردی برای حل مسئله تبدیل شوند.</p>",
    supportHeading: "به ادامهٔ این آموزش‌ها کمک کنید",
    supportLede: "استفاده از تمامی دوره‌ها رایگان است و حمایت کاملاً اختیاری. اگر این آموزش‌ها برایتان مفید بوده‌اند، از سه راه می‌توانید به گسترش و تداوم مجموعه کمک کنید.",
    supportDonateTitle: "حمایت مالی",
    supportDonateBody: "حمایت مالی شما امکان اختصاص زمان بیشتر برای ساخت دوره‌های تازه و ارتقای دوره‌های موجود را فراهم می‌کند. هر مبلغی، حتی کوچک، مؤثر است.",
    donateTabsAria: "روش‌های حمایت مالی",
    donateTabDomestic: "ریالی (کافی‌بده)",
    donateTabInternational: "ارزی (Buy Me a Coffee)",
    donateNoteDomestic: "برای حمایت ریالی از داخل ایران، کد را اسکن کنید یا وارد صفحهٔ کافی‌بده شوید.",
    donateNoteInternational: "برای حمایت ارزی از خارج از ایران، کد را اسکن کنید یا از طریق Buy Me a Coffee اقدام کنید.",
    donateBtnDomestic: "حمایت از طریق کافی‌بده",
    donateBtnInternational: "حمایت از طریق Buy Me a Coffee",
    donateQrDomesticAlt: "کد QR کافی‌بده",
    donateQrInternationalAlt: "کد QR سایت Buy Me a Coffee",
    supportShareTitle: "معرفی به دیگران",
    supportShareBody: "اگر دوره‌ای برایتان مفید بوده، لینک آن را برای کسی بفرستید که به کارش می‌آید. معرفی مستقیم یک دوره، ساده‌ترین راه برای گسترش یادگیری آزاد است.",
    supportShareBtn: "انتخاب دوره برای معرفی",
    supportContribTitle: "مشارکت در بهبود دوره‌ها",
    supportContribBody: "خطایی در متن یا کد دیدید؟ می‌توانید با گزارش اشکال، بهبود توضیح‌ها، پیشنهاد تمرین، ترجمه یا اصلاح کد در گیت‌هاب مشارکت کنید.",
    supportContribBtn: "مشارکت در گیت‌هاب",
    ctaHeading: "آموزش نباید پشت دیوار مالی بماند.",
    ctaLede: "همین امروز یکی از دوره‌های تعاملی را باز کنید یا به باز ماندن این مسیر برای یادگیرندهٔ بعدی کمک کنید.",
    ctaStart: "شروع یادگیری",
    ctaDonate: "حمایت از پروژه",
    footerText: "مجموعهٔ دوره‌های تعاملی رایگان علی صادقی عقیلی، با اولویت مردم ایران و در دسترس برای هر کسی که می‌خواهد یاد بگیرد.",
    footerLinksAria: "پیوندهای بیرونی",
    footerCoffeeBede: "کافی‌بده",
    footerBmc: "Buy Me a Coffee",
    footerMission: "آموزش آزاد برای همه",
    visitorsTitle: "مجموع کل بازدیدهای سایت (همگام‌شده)",
    courseVisitorsTooltip: "تعداد بازدیدکنندگان این دوره",
    shareLabel: "اشتراک‌گذاری",
    copiedToast: "لینک دوره کپی شد",
    copyFailed: "کپی خودکار انجام نشد. لینک زیر را انتخاب و کپی کنید.",
    courseLinkLabel: "لینک دوره",
    closeLabel: "بستن",
    courseUnit: "دوره",
    courseContentLangNote: "محتوای دوره فعلاً به انگلیسی است",
    courseContentLangNoteMulti: "محتوای دوره به فارسی، انگلیسی و آلمانی در دسترس است",
    plannedNote: "در نقشهٔ راه عمومی (هنوز منتشر نشده)",
    statusLabels: {
      published: "منتشرشده",
      near_complete: "تقریباً تمام",
      in_development: "در حال توسعه",
      planned: "برنامه‌ریزی‌شده",
    },
    filterLabels: {
      all: "همه",
      languages: "زبان‌ها",
      systems: "شل و سیستم",
      architecture: "معماری و مهندسی",
      platforms: "ابر و پلتفرم",
      data: "داده",
      mlops: "MLOps",
      ml: "ML / AI",
      web: "وب",
      iot: "اینترنت اشیاء و لبه",
    },
    categoryTitles: {
      languages: "زبان‌های برنامه‌نویسی",
      systems: "شل، سیستم و ابزار",
      architecture: "معماری، متدولوژی و مهندسی",
      platforms: "ابر، پلتفرم و عملیات",
      data: "داده و تحلیل",
      mlops: "MLOps و پایپ‌لاین",
      ml: "یادگیری ماشین و هوش مصنوعی",
      web: "وب و اپلیکیشن",
      iot: "اینترنت اشیاء، سخت‌افزار و لبه",
    },
    categoryBlurbs: {
      languages: "پایه‌های محکم برای هر مسیر فنی",
      systems: "کنترل ماشین از خط فرمان تا شبکه و لینوکس",
      architecture: "توسعه نرم‌افزار تمیز، طراحی سیستم و فرآیندهای مهندسی",
      platforms: "از کانتینرها تا ابر، زیرساخت و مانیتورینگ",
      data: "پایگاه‌های داده، انباره داده و پردازش در مقیاس بزرگ",
      mlops: "خودکارسازی پایپ‌لاین‌های یادگیری ماشین و استقرار مدل‌ها",
      ml: "الگوریتم‌ها، یادگیری عمیق، شبکه‌های عصبی و هوش مصنوعی مولد",
      web: "ساخت رابط‌های کاربری، داشبوردها و استخراج داده از وب",
      iot: "پیوند دنیای فیزیکی، سنسورها و پردازش داده در لبه",
    },
  },
  en: {
    dir: "ltr",
    brandTitle: "Aghili Labs — Free Interactive Engineering Labs",
    brandDesc: "Free, zero-install interactive courses by Ali Sadeghi Aghili in programming, data engineering, systems, and machine learning. Education is a human right.",
    skipToContent: "Skip to main content",
    navMainAria: "Main navigation",
    navReady: "Ready Courses",
    navTracks: "Tracks",
    navCourses: "Full Catalog",
    navAbout: "Story",
    navSupport: "Support",
    navSearch: "Search",
    navSearchAria: "Search courses",
    navMenuAria: "Open menu",
    langSwitchAria: "Language selection",
    langFa: "FA",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    themeLabelDark: "Dark mode",
    themeLabelLight: "Light mode",
    heroHeading: "Free interactive labs for programming, data, and systems",
    heroLede: "Write code, query databases, and test engineering concepts directly in your browser with zero setup. Built by <strong>Ali Sadeghi Aghili</strong>, free and open source, grounded in the belief that education is a human right.",
    heroStartReady: "Start a ready course",
    heroBrowseCatalog: "Browse all 89 courses",
    heroMetricsAria: "Curriculum metrics",
    heroMetricReady: "Ready and active labs",
    heroMetricCourses: "Courses on roadmap",
    heroMetricCategories: "Engineering disciplines",
    heroMetricVisitors: "Unique site visitors",
    sandboxTabsAria: "Interactive lab preview switcher",
    sandboxPreviewLabel: "Interactive browser preview",
    sandboxReset: "Reset",
    sandboxRun: "Run in browser",
    sandboxHint: "Zero install, client-side execution",
    sandboxOutputLabel: "Output",
    sandboxPrompts: {
      python: "Sample challenge (Python): sum all orders with value 100 or higher and print the total. Edit the list or threshold and run again.",
      sql: "Sample challenge (SQL): compute total revenue per region from the sales table in descending order.",
      git: "Sample challenge (Git): inspect working status, create a feature branch, and commit pipeline.py.",
    },
    sandboxLaunch: {
      python: "Open full Python course (learn-python)",
      sql: "Open full SQL course (learn-sql)",
      git: "Open full Git course (learn-git)",
    },
    sandboxPass: "Challenge verified",
    sandboxRan: "Executed custom input",
    sandboxErr: "Check syntax",
    readyHeading: "Ready to practice now",
    readyLede: "Published and near-complete courses run directly in your browser with progressive challenges and immediate verification feedback.",
    readyTabsAria: "Filter active courses",
    readyTabPublished: "Published",
    readyTabNearComplete: "Nearly Complete",
    openCourseCue: "Open lab",
    openCourseReviewCue: "Open review build",
    openCourseDevCue: "Open preview build",
    langMultiShort: "EN, FA, DE",
    langEnShort: "English content",
    methodHeading: "How every Aghili Labs course works",
    method1Title: "Real in-browser execution, zero setup",
    method1Body: 'Courses run client-side through <span class="tech" dir="ltr" translate="no">Pyodide</span>, <span class="tech" dir="ltr" translate="no">WebR</span>, <span class="tech" dir="ltr" translate="no">SQLite Wasm</span>, or virtual filesystems so you start solving problems immediately.',
    method2Title: "Incremental challenges with immediate checks",
    method2Body: "Each topic progresses through leveled exercises, clear error diagnostics, and visual mental models instead of passive walls of slides.",
    method3Title: "Built for Persian, English, and German learners",
    method3Body: "Every published course ships in three languages, pairing right-to-left Persian engineering prose with isolated left-to-right code and syntax.",
    tracksHeading: "Recommended learning tracks",
    tracksLede: "Choose a structured sequence based on your goal. Published steps are ready to open in your browser right away.",
    trackMeta: {
      "data-engineering": {
        title: "Data Engineering Core",
        desc: "From relational SQL and Python foundations to Git workflows, dbt modeling, and Airflow orchestration.",
      },
      analytics: {
        title: "Analytics and Statistical Computing",
        desc: "Statistical computing in R, analytical SQL, Python fundamentals, time series forecasting, and machine learning.",
      },
      mlops: {
        title: "MLOps and Reproducible Pipelines",
        desc: "Reproducible environments with pip/uv, Git and DVC versioning, MLOps lifecycle, and containerization.",
      },
      systems: {
        title: "Systems, Shell, and APIs",
        desc: "Command-line control across CMD, PowerShell, and Linux paired with Git version control and FastAPI services.",
      },
    },
    coursesHeading: "Full 89-course catalog and public roadmap",
    coursesLede: "All 89 courses across nine disciplines. Active courses appear first in each discipline; planned curricula remain clearly separated as the public roadmap.",
    statusSummaryAria: "Course readiness overview",
    statusBarAria: "Status distribution across 89 courses",
    statusTabsAria: "Filter catalog by development status",
    statusFilterClear: "Show all",
    statusFilterActiveText: "Status filter: {label} ({count} courses)",
    statusLegendPublished: "Published",
    statusLegendNearComplete: "Nearly Complete",
    statusLegendInDev: "In Development",
    statusLegendPlanned: "Planned",
    statusCardLabelPublished: "Published",
    statusCardSubPublished: "Live browser sandboxes",
    statusCardLabelNearComplete: "Nearly Complete",
    statusCardSubNearComplete: "In final review",
    statusCardLabelInDev: "In Development",
    statusCardSubInDev: "Sandboxes and levels in progress",
    statusCardLabelPlanned: "Planned",
    statusCardSubPlanned: "Scheduled on the public roadmap",
    searchPlaceholder: "Search courses or tools (SQL, Python, C++)…",
    searchAria: "Search courses",
    searchClearAria: "Clear search",
    categoryTabsAria: "Filter catalog by discipline",
    resultSummaryAll: "Showing {shown} of {total} courses",
    emptyTitle: "No matching courses in the current view",
    emptyHint: "Adjust your search terms or reset the status and discipline filters.",
    emptyResetBtn: "Reset all filters",
    aboutHeading: "From industry practice to open education",
    authorName: "Ali Sadeghi Aghili",
    authorSub: "Founder and Author",
    cred1Label: "Education",
    cred1Val: "PhD in Industrial Engineering (Automation)",
    cred2Label: "Experience",
    cred2Val: "Data practitioner since 2012",
    cred3Label: "Consulting",
    cred3Val: "AI, data systems, and Industry 4.0 advisor",
    cred4Label: "Teaching",
    cred4Val: "Sharif University of Technology Training Center and Tehran institutes",
    quoteText: "“Reading alone is not enough. You need to put what you learn into practice, make mistakes, and try again. That is what these courses are for.”",
    storyNarrative:
      "<p>I began working professionally in data in 2012. Today my work spans programming, data engineering, data science, and Industry 4.0 systems, from ETL pipelines and statistical modeling to machine learning and industrial telemetry.</p>" +
      "<p>I first created these interactive labs for my own engineering team. I then expanded them to give back to learners in Iran who continue working toward a better future despite everyday constraints. Cost should never stop someone from learning.</p>" +
      "<p>Today the collection prioritizes learners in Iran while welcoming anyone worldwide, turning real industry and classroom experience into practical, open courses.</p>",
    supportHeading: "Help keep these courses open and growing",
    supportLede: "Every course is free to use and support is completely optional. If these labs helped your work or studies, you can help sustain the project in three ways.",
    supportDonateTitle: "Financial support",
    supportDonateBody: "Your contribution funds authoring time to build new interactive labs and refine existing courses. Any amount makes a real difference.",
    donateTabsAria: "Donation methods",
    donateTabDomestic: "Iran / Rial (CoffeeBede)",
    donateTabInternational: "International (Buy Me a Coffee)",
    donateNoteDomestic: "For Rial contributions from Iran, scan the QR code or open CoffeeBede.",
    donateNoteInternational: "Scan the QR code or support internationally through Buy Me a Coffee.",
    donateBtnDomestic: "Support via CoffeeBede",
    donateBtnInternational: "Support via Buy Me a Coffee",
    donateQrDomesticAlt: "CoffeeBede QR code",
    donateQrInternationalAlt: "Buy Me a Coffee QR code",
    supportShareTitle: "Share a course",
    supportShareBody: "Send the direct link of a relevant lab to a colleague or student who needs it. Sharing a useful course is the simplest way to help others learn.",
    supportShareBtn: "Pick a ready course to share",
    supportContribTitle: "Contribute on GitHub",
    supportContribBody: "Spot an error in an explanation or code block? Report issues, suggest exercises, help translate content, or open pull requests on GitHub.",
    supportContribBtn: "Contribute on GitHub",
    ctaHeading: "Education should not stay behind paywalls.",
    ctaLede: "Open a browser lab today, or help keep this path open for the next learner.",
    ctaStart: "Start learning",
    ctaDonate: "Support the project",
    footerText: "Free interactive courses built by Ali Sadeghi Aghili for the people of Iran and anyone who wants to learn.",
    footerLinksAria: "External links",
    footerCoffeeBede: "CoffeeBede",
    footerBmc: "Buy Me a Coffee",
    footerMission: "Free education for everyone",
    visitorsTitle: "Total unique visits (synchronized)",
    courseVisitorsTooltip: "Visitors for this course",
    shareLabel: "Share",
    copiedToast: "Course link copied",
    copyFailed: "Automatic copying failed. Select and copy the link below.",
    courseLinkLabel: "Course link",
    closeLabel: "Close",
    courseUnit: "courses",
    courseContentLangNote: "Course content is currently in English",
    courseContentLangNoteMulti: "Available in English, Persian, and German",
    plannedNote: "On public roadmap (not yet published)",
    statusLabels: {
      published: "Published",
      near_complete: "Nearly Complete",
      in_development: "In Development",
      planned: "Planned",
    },
    filterLabels: {
      all: "All",
      languages: "Languages",
      systems: "Systems & Shell",
      architecture: "Architecture",
      platforms: "Cloud & Platforms",
      data: "Data & Analytics",
      mlops: "MLOps",
      ml: "ML & AI",
      web: "Web & Apps",
      iot: "IoT & Edge",
    },
    categoryTitles: {
      languages: "Programming Languages",
      systems: "Shell, Systems & Tooling",
      architecture: "Architecture & Engineering",
      platforms: "Cloud, Platforms & Ops",
      data: "Data & Analytics",
      mlops: "MLOps & Pipelines",
      ml: "Machine Learning & AI",
      web: "Web & Applications",
      iot: "IoT, Hardware & Edge",
    },
    categoryBlurbs: {
      languages: "Core paradigms, memory models, and syntax",
      systems: "Command-line control, Linux, Git, and networking",
      architecture: "Clean software design, testing, and distributed architecture",
      platforms: "Containers, cloud infrastructure, packages, and observability",
      data: "Relational, document, dimensional modeling, and distributed analytics",
      mlops: "Model lifecycle, data versioning, and automated pipelines",
      ml: "Foundational mathematics, statistics, deep learning, LLMs, and agents",
      web: "Web fundamentals, reactive dashboards, and APIs",
      iot: "Physical computing, industrial telemetry, and edge ML",
    },
  },
  de: {
    dir: "ltr",
    brandTitle: "Aghili Labs — Kostenlose interaktive Lernlabore",
    brandDesc: "Kostenlose interaktive Kurse ohne Installation von Ali Sadeghi Aghili für Programmierung, Data Engineering, Systeme und Machine Learning.",
    skipToContent: "Zum Hauptinhalt springen",
    navMainAria: "Hauptnavigation",
    navReady: "Aktive Kurse",
    navTracks: "Lernpfade",
    navCourses: "Gesamtkatalog",
    navAbout: "Hintergrund",
    navSupport: "Unterstützen",
    navSearch: "Suchen",
    navSearchAria: "Kurse suchen",
    navMenuAria: "Menü öffnen",
    langSwitchAria: "Sprachauswahl",
    langFa: "FA",
    themeToDark: "Zum dunklen Modus wechseln",
    themeToLight: "Zum hellen Modus wechseln",
    themeLabelDark: "Dunkler Modus",
    themeLabelLight: "Heller Modus",
    heroHeading: "Kostenlose interaktive Labore für Programmierung, Daten und Systeme",
    heroLede: "Schreiben Sie Code, führen Sie Abfragen aus und üben Sie Engineering-Konzepte direkt im Browser ohne Installation. Entwickelt von <strong>Ali Sadeghi Aghili</strong>, frei und Open Source, aus Überzeugung, dass Bildung ein Menschenrecht ist.",
    heroStartReady: "Aktiven Kurs starten",
    heroBrowseCatalog: "Alle 89 Kurse ansehen",
    heroMetricsAria: "Kennzahlen des Kursangebots",
    heroMetricReady: "Aktive Lernlabore",
    heroMetricCourses: "Kurse in der Roadmap",
    heroMetricCategories: "Fachbereiche",
    heroMetricVisitors: "Eindeutige Besuche",
    sandboxTabsAria: "Vorschau der Lernumgebung wechseln",
    sandboxPreviewLabel: "Interaktive Browser-Vorschau",
    sandboxReset: "Zurücksetzen",
    sandboxRun: "Im Browser ausführen",
    sandboxHint: "Ohne Installation, Ausführung im Browser",
    sandboxOutputLabel: "Ausgabe",
    sandboxPrompts: {
      python: "Beispielaufgabe (Python): Summieren Sie alle Bestellungen ab 100 und geben Sie das Ergebnis aus. Ändern Sie Werte oder Schwelle und testen Sie erneut.",
      sql: "Beispielaufgabe (SQL): Berechnen Sie den Gesamtumsatz pro Region aus der Tabelle sales in absteigender Reihenfolge.",
      git: "Beispielaufgabe (Git): Prüfen Sie den Status, legen Sie einen neuen Branch an und committen Sie pipeline.py.",
    },
    sandboxLaunch: {
      python: "Vollständigen Python-Kurs öffnen (learn-python)",
      sql: "Vollständigen SQL-Kurs öffnen (learn-sql)",
      git: "Vollständigen Git-Kurs öffnen (learn-git)",
    },
    sandboxPass: "Aufgabe bestätigt",
    sandboxRan: "Eigene Eingabe ausgeführt",
    sandboxErr: "Syntax prüfen",
    readyHeading: "Direkt im Browser üben",
    readyLede: "Veröffentlichte und nahezu fertige Kurse laufen direkt im Browser mit schrittweisen Aufgaben und unmittelbarem Feedback.",
    readyTabsAria: "Aktive Kurse filtern",
    readyTabPublished: "Veröffentlicht",
    readyTabNearComplete: "Fast fertig",
    openCourseCue: "Labor öffnen",
    openCourseReviewCue: "Prüfversion öffnen",
    openCourseDevCue: "Entwicklungsversion öffnen",
    langMultiShort: "DE, EN, FA",
    langEnShort: "Inhalt auf Englisch",
    methodHeading: "Wie die Kurse bei Aghili Labs funktionieren",
    method1Title: "Echte Ausführung im Browser ohne Einrichtung",
    method1Body: 'Die Kurse laufen clientseitig mit <span class="tech" dir="ltr" translate="no">Pyodide</span>, <span class="tech" dir="ltr" translate="no">WebR</span>, <span class="tech" dir="ltr" translate="no">SQLite Wasm</span> oder virtuellen Dateisystemen, sodass Sie sofort starten können.',
    method2Title: "Schrittweise Aufgaben mit direkter Prüfung",
    method2Body: "Statt langer Theorieblöcke führen gestufte Übungen, klare Fehlermeldungen und anschauliche Modelle sicher zum Verständnis.",
    method3Title: "Dreisprachig auf Persisch, Englisch und Deutsch",
    method3Body: "Alle veröffentlichten Kurse stehen in drei Sprachen bereit, mit sauberem Rechts-nach-links-Layout für Persisch und isolierter Code-Syntax.",
    tracksHeading: "Empfohlene Lernpfade",
    tracksLede: "Wählen Sie eine strukturierte Reihenfolge passend zu Ihrem Ziel. Veröffentlichte Schritte sind sofort im Browser nutzbar.",
    trackMeta: {
      "data-engineering": {
        title: "Data Engineering Grundlagen",
        desc: "Von SQL und Python über Git-Workflows bis zur Datenmodellierung mit dbt und Orchestrierung mit Airflow.",
      },
      analytics: {
        title: "Datenanalyse & Statistik",
        desc: "Statistisches Rechnen mit R, analytisches SQL, Python-Grundlagen, Zeitreihen und Machine Learning.",
      },
      mlops: {
        title: "MLOps & reproduzierbare Pipelines",
        desc: "Paketverwaltung mit pip und uv, Versionierung mit Git und DVC, MLOps-Prozesse und Container.",
      },
      systems: {
        title: "Systeme, Shell & APIs",
        desc: "Kommandozeile unter CMD, PowerShell und Linux kombiniert mit Git und moderner API-Entwicklung.",
      },
    },
    coursesHeading: "Gesamtkatalog mit 89 Kursen & Roadmap",
    coursesLede: "Alle 89 Kurse in neun Fachbereichen. Aktive Kurse stehen jeweils am Anfang; geplante Themen sind klar als öffentliche Roadmap gekennzeichnet.",
    statusSummaryAria: "Übersicht der Kursverfügbarkeit",
    statusBarAria: "Verteilung des Entwicklungsstands von 89 Kursen",
    statusTabsAria: "Katalog nach Entwicklungsstand filtern",
    statusFilterClear: "Alle anzeigen",
    statusFilterActiveText: "Statusfilter: {label} ({count} Kurse)",
    statusLegendPublished: "Veröffentlicht",
    statusLegendNearComplete: "Fast fertig",
    statusLegendInDev: "In Entwicklung",
    statusLegendPlanned: "Geplant",
    statusCardLabelPublished: "Veröffentlicht",
    statusCardSubPublished: "Online & interaktiv nutzbar",
    statusCardLabelNearComplete: "Fast fertig",
    statusCardSubNearComplete: "In der finalen Überprüfung",
    statusCardLabelInDev: "In Entwicklung",
    statusCardSubInDev: "Sandboxen & Aufgaben in Arbeit",
    statusCardLabelPlanned: "Geplant",
    statusCardSubPlanned: "In der öffentlichen Roadmap",
    searchPlaceholder: "Kurse oder Tools suchen (SQL, Python, C++)…",
    searchAria: "Kurse suchen",
    searchClearAria: "Suche löschen",
    categoryTabsAria: "Katalog nach Fachbereich filtern",
    resultSummaryAll: "{shown} von {total} Kursen angezeigt",
    emptyTitle: "Keine passenden Kurse für die aktuelle Auswahl",
    emptyHint: "Ändern Sie den Suchbegriff oder setzen Sie Status- und Fachbereichsfilter zurück.",
    emptyResetBtn: "Alle Filter zurücksetzen",
    aboutHeading: "Aus der Industriepraxis zur freien Bildung",
    authorName: "Ali Sadeghi Aghili",
    authorSub: "Gründer & Autor",
    cred1Label: "Ausbildung",
    cred1Val: "Promotion in Industrial Engineering (Automatisierung)",
    cred2Label: "Erfahrung",
    cred2Val: "Seit 2012 beruflich im Datenbereich tätig",
    cred3Label: "Beratung",
    cred3Val: "Industrieberatung für KI, Datenplattformen und Industrie 4.0",
    cred4Label: "Lehre",
    cred4Val: "Weiterbildungszentrum der Sharif University of Technology",
    quoteText: "„Lesen allein reicht nicht. Man muss das Gelernte anwenden, Fehler machen und es erneut versuchen. Genau dafür entstehen diese Kurse.“",
    storyNarrative:
      "<p>Seit 2012 arbeite ich beruflich im Datenbereich. Heute umfasst meine Arbeit Programmierung, Data Engineering, Data Science und Systeme rund um Industrie 4.0, von ETL-Pipelines über statistische Modellierung bis zu Machine Learning und industrieller Telemetrie.</p>" +
      "<p>Diese Sammlung habe ich ursprünglich für mein eigenes Team aufgebaut und anschließend erweitert, um den Menschen im Iran etwas zurückzugeben, die trotz aller Hindernisse weiter an ihrer Zukunft arbeiten. Niemand sollte wegen Kursgebühren vom Lernen ausgeschlossen sein.</p>" +
      "<p>Heute steht das Angebot vorrangig für Lernende im Iran und zugleich für alle weltweit offen, um reale Berufs- und Lehrerfahrung frei zugänglich zu machen.</p>",
    supportHeading: "Helfen Sie, diese Kurse weiterzuführen",
    supportLede: "Alle Kurse sind kostenlos nutzbar, jede Unterstützung ist freiwillig. Wenn Ihnen die Labore geholfen haben, können Sie das Projekt auf drei Wegen fördern.",
    supportDonateTitle: "Finanzielle Unterstützung",
    supportDonateBody: "Ihre Spende ermöglicht mehr Entwicklungszeit für neue interaktive Kurse und Verbesserungen bestehender Labore. Jeder Beitrag hilft.",
    donateTabsAria: "Spendenmethoden",
    donateTabDomestic: "Iran / Rial (CoffeeBede)",
    donateTabInternational: "International (Buy Me a Coffee)",
    donateNoteDomestic: "Für Beiträge in Rial aus dem Iran scannen Sie den QR-Code oder öffnen Sie CoffeeBede.",
    donateNoteInternational: "Scannen Sie den QR-Code oder unterstützen Sie international über Buy Me a Coffee.",
    donateBtnDomestic: "Unterstützen über CoffeeBede",
    donateBtnInternational: "Unterstützen über Buy Me a Coffee",
    donateQrDomesticAlt: "CoffeeBede QR-Code",
    donateQrInternationalAlt: "Buy Me a Coffee QR-Code",
    supportShareTitle: "Kurs weiterempfehlen",
    supportShareBody: "Schicken Sie den Direktlink eines passenden Kurses an Kolleginnen, Kollegen oder Studierende. So erreicht freies Lernen mehr Menschen.",
    supportShareBtn: "Aktiven Kurs zum Teilen wählen",
    supportContribTitle: "Auf GitHub mitwirken",
    supportContribBody: "Einen Fehler in Text oder Code entdeckt? Melden Sie Probleme, schlagen Sie Übungen vor oder helfen Sie bei Übersetzungen auf GitHub.",
    supportContribBtn: "Auf GitHub mitmachen",
    ctaHeading: "Bildung darf nicht hinter Bezahlschranken stehen.",
    ctaLede: "Öffnen Sie heute einen interaktiven Kurs oder helfen Sie mit, diesen Zugang für die nächste Person offen zu halten.",
    ctaStart: "Lernen starten",
    ctaDonate: "Projekt unterstützen",
    footerText: "Kostenlose interaktive Kurse von Ali Sadeghi Aghili für die Menschen im Iran und alle, die lernen möchten.",
    footerLinksAria: "Externe Links",
    footerCoffeeBede: "CoffeeBede",
    footerBmc: "Buy Me a Coffee",
    footerMission: "Freie Bildung für alle",
    visitorsTitle: "Gesamtzahl der Besuche (synchronisiert)",
    courseVisitorsTooltip: "Besuchende dieses Kurses",
    shareLabel: "Teilen",
    copiedToast: "Kurslink kopiert",
    copyFailed: "Automatisches Kopieren fehlgeschlagen. Wählen Sie den Link unten aus und kopieren Sie ihn.",
    courseLinkLabel: "Kurslink",
    closeLabel: "Schließen",
    courseUnit: "Kurse",
    courseContentLangNote: "Der Kursinhalt ist derzeit auf Englisch",
    courseContentLangNoteMulti: "Auf Deutsch, Englisch und Persisch verfügbar",
    plannedNote: "In der öffentlichen Roadmap (noch nicht veröffentlicht)",
    statusLabels: {
      published: "Veröffentlicht",
      near_complete: "Fast fertig",
      in_development: "In Entwicklung",
      planned: "Geplant",
    },
    filterLabels: {
      all: "Alle",
      languages: "Sprachen",
      systems: "Systeme & Shell",
      architecture: "Architektur",
      platforms: "Cloud & Plattformen",
      data: "Daten & Analytik",
      mlops: "MLOps",
      ml: "ML & KI",
      web: "Web & Apps",
      iot: "IoT & Edge",
    },
    categoryTitles: {
      languages: "Programmiersprachen",
      systems: "Shell, Systeme & Tools",
      architecture: "Architektur & Software-Handwerk",
      platforms: "Cloud, Plattformen & Ops",
      data: "Daten & Analytik",
      mlops: "MLOps & Pipelines",
      ml: "Machine Learning & KI",
      web: "Web & Anwendungen",
      iot: "IoT, Hardware & Edge",
    },
    categoryBlurbs: {
      languages: "Grundlagen, Speichermodelle und Syntax",
      systems: "Kommandozeile, Linux, Git und Netzwerke",
      architecture: "Sauberes Softwaredesign, Testing und verteilte Architektur",
      platforms: "Container, Cloud-Infrastruktur, Pakete und Observability",
      data: "Relationale Datenbanken, Datenmodellierung und verteilte Analytik",
      mlops: "Modell-Lebenszyklus, Datenversionierung und Pipelines",
      ml: "Mathematik, Statistik, Deep Learning, LLMs und Agenten",
      web: "Web-Grundlagen, reaktive Dashboards und APIs",
      iot: "Physical Computing, industrielle Telemetrie und Edge-KI",
    },
  },
};

/** @type {"fa" | "en" | "de"} */
let currentLang = "fa";

/** @type {"published" | "near_complete"} */
let activeReadyTab = "published";

/** @type {"python" | "sql" | "git"} */
let activeSandboxTab = "python";

const STATUS_META = {
  published: { label: "منتشرشده", className: "status-published" },
  near_complete: { label: "تقریباً تمام", className: "status-near-complete" },
  in_development: { label: "در حال توسعه", className: "status-in-development" },
  planned: { label: "برنامه‌ریزی‌شده", className: "status-planned" },
};

const COURSE_VISITORS_STORAGE_KEY = "aghili-labs:course-visitors:v6";

/** @type {Record<string, number>} */
const courseVisitorsCache = {};

try {
  localStorage.removeItem("aghili-labs:course-visitors:v1");
  const rawCourseVisitors = localStorage.getItem(COURSE_VISITORS_STORAGE_KEY);
  if (rawCourseVisitors) {
    const parsed = JSON.parse(rawCourseVisitors);
    if (parsed && typeof parsed === "object") {
      Object.entries(parsed).forEach(([slug, item]) => {
        if (item && typeof item.count === "number" && Number.isFinite(item.count) && item.count > 0) {
          courseVisitorsCache[slug] = item.count;
        }
      });
    }
  }
} catch {}

/** @type {Map<string, Course>} */
const COURSE_BY_SLUG = new Map();
Object.values(CATEGORIES).forEach((cat) => {
  cat.courses.forEach((course) => {
    COURSE_BY_SLUG.set(course.slug, course);
  });
});

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatTitle(title) {
  if (!/[\u0600-\u06FF]/.test(title)) {
    return `<span dir="ltr" translate="no">${escapeHtml(title)}</span>`;
  }
  return escapeHtml(title);
}

function formatDesc(text) {
  return escapeHtml(text).replace(
    /[A-Za-z](?:[A-Za-z0-9./+-]*[A-Za-z0-9+])?(?:\s+[A-Za-z0-9](?:[A-Za-z0-9./+-]*[A-Za-z0-9+])?)*/g,
    (token) => `<span class="tech" dir="ltr" translate="no">${token}</span>`
  );
}

function toPersianDigits(val) {
  const farsi = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(val).replace(/\d/g, (d) => farsi[Number(d)]);
}

function formatCount(n) {
  if (currentLang === "fa") return toPersianDigits(Math.round(n).toLocaleString("en-US"));
  if (currentLang === "de") return Math.round(n).toLocaleString("de-DE");
  return Math.round(n).toLocaleString("en-US");
}

function formatSimpleNumber(n) {
  return currentLang === "fa" ? toPersianDigits(n) : String(n);
}

function normalizeSearchText(text) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u064a\u0649]/g, "\u06cc")
    .replace(/\u0643/g, "\u06a9")
    .replace(/[\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed]/g, "")
    .replace(/[\s\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069]/g, "");
}

function courseSearchText(course) {
  const enDesc = (typeof COURSE_DESC_EN !== "undefined" && COURSE_DESC_EN[course.slug]) || "";
  const deDesc = (typeof COURSE_DESC_DE !== "undefined" && COURSE_DESC_DE[course.slug]) || "";
  const keywords = Array.isArray(course.keywords) ? course.keywords : [];
  return normalizeSearchText(
    [course.title, course.en, course.desc, enDesc, deDesc, course.slug, ...keywords].join(" ")
  );
}

function getLocalizedDescHtml(course) {
  if (currentLang === "fa") return formatDesc(course.desc);
  if (currentLang === "de") {
    return escapeHtml(COURSE_DESC_DE[course.slug] || COURSE_DESC_EN[course.slug] || course.desc);
  }
  return escapeHtml(COURSE_DESC_EN[course.slug] || course.desc);
}

function getShareIconSvg() {
  return (
    '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<circle cx="18" cy="5" r="2.6"/>' +
    '<circle cx="6" cy="12" r="2.6"/>' +
    '<circle cx="18" cy="19" r="2.6"/>' +
    '<path d="M8.3 10.8l7.4-4.2M8.3 13.2l7.4 4.2"/>' +
    "</svg>"
  );
}

function getExternalIconSvg() {
  return (
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M7 17L17 7"/>' +
    '<path d="M9 7h8v8"/>' +
    "</svg>"
  );
}

function getVisitorsBadgeHtml(course) {
  const dict = I18N[currentLang] || I18N.fa;
  if (course.status !== "published") return "";

  const known = KNOWN_COURSE_VISITORS[course.slug];
  const cachedCount = courseVisitorsCache[course.slug] ?? known?.baseCount;
  const hasKnownSource = Boolean(known || typeof courseVisitorsCache[course.slug] === "number");
  if (!hasKnownSource) return "";

  const visitorCountText = typeof cachedCount === "number" ? formatCount(cachedCount) : "…";
  const tip = dict.courseVisitorsTooltip || dict.visitorsTitle || "Visitors";

  return (
    `<span class="course-visitors" data-course-visitors="${course.slug}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}: ${escapeHtml(visitorCountText)}">` +
    '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<path d="M1.5 8C3.2 4.8 5.4 3.5 8 3.5S12.8 4.8 14.5 8c-1.7 3.2-3.9 4.5-6.5 4.5S3.2 11.2 1.5 8Z"/>' +
    '<circle cx="8" cy="8" r="2.2"/>' +
    "</svg>" +
    `<span class="course-visitors-count">${escapeHtml(visitorCountText)}</span>` +
    "</span>"
  );
}

/* Interactive Hero Sandbox Evaluators (Safe, Deterministic, Client-Side) */

/** @type {Record<"python" | "sql" | "git", string | null>} */
const sandboxDrafts = { python: null, sql: null, git: null };

function evalPythonAggregate(expr, vars) {
  const m = expr.match(
    /^(sum|len|max|min)\(\s*(?:\[?\s*([a-zA-Z_]\w*)(?:\s*([*+\-/])\s*(-?\d+(?:\.\d+)?))?\s+for\s+\2\s+in\s+([a-zA-Z_]\w*)(?:\s+if\s+\2\s*(>=|<=|>|<|==|!=)\s*(-?\d+(?:\.\d+)?))?\s*\]?|([a-zA-Z_]\w*))\s*\)$/
  );
  if (!m) return { matched: false };
  const fn = m[1];
  const mapOp = m[3];
  const mapNum = m[4] !== undefined ? Number(m[4]) : null;
  const sourceName = m[5] || m[8];
  const filterOp = m[6];
  const threshold = m[7] !== undefined ? Number(m[7]) : null;

  if (!vars.has(sourceName)) {
    return { matched: true, error: `NameError: name '${sourceName}' is not defined` };
  }
  const sourceVal = vars.get(sourceName);
  if (!Array.isArray(sourceVal)) {
    return { matched: true, error: `TypeError: '${sourceName}' object is not iterable` };
  }

  let items = filterOp
    ? sourceVal.filter((v) => {
        if (filterOp === ">=") return v >= threshold;
        if (filterOp === "<=") return v <= threshold;
        if (filterOp === ">") return v > threshold;
        if (filterOp === "<") return v < threshold;
        if (filterOp === "==") return v === threshold;
        if (filterOp === "!=") return v !== threshold;
        return true;
      })
    : sourceVal.slice();

  if (mapOp && mapNum !== null) {
    if (mapOp === "/" && mapNum === 0) {
      return { matched: true, error: "ZeroDivisionError: division by zero" };
    }
    items = items.map((v) => {
      if (mapOp === "*") return v * mapNum;
      if (mapOp === "/") return v / mapNum;
      if (mapOp === "+") return v + mapNum;
      return v - mapNum;
    });
  }

  if (fn === "sum") return { matched: true, value: items.reduce((a, b) => a + b, 0) };
  if (fn === "len") return { matched: true, value: items.length };
  if (items.length === 0) {
    return { matched: true, error: `ValueError: ${fn}() iterable argument is empty` };
  }
  return { matched: true, value: fn === "max" ? Math.max(...items) : Math.min(...items) };
}

function stripPythonComment(line) {
  let quote = null;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote) {
      if (ch === quote && line[i - 1] !== "\\") quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "#") {
      return line.slice(0, i).trim();
    }
  }
  return line.trim();
}

function splitTopLevelArgs(expr) {
  const args = [];
  let current = "";
  let depth = 0;
  let quote = null;
  for (let i = 0; i < expr.length; i += 1) {
    const ch = expr[i];
    if (quote) {
      current += ch;
      if (ch === quote && expr[i - 1] !== "\\") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === "(" || ch === "[") {
      depth += 1;
      current += ch;
    } else if (ch === ")" || ch === "]") {
      depth -= 1;
      current += ch;
    } else if (ch === "," && depth === 0) {
      args.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim() || args.length > 0) args.push(current.trim());
  return args;
}

function evalPythonExpr(expr, vars) {
  const trimmed = expr.trim();
  if (!trimmed) return { error: "SyntaxError: empty expression" };

  if (/^"[^"]*"$/.test(trimmed) || /^'[^']*'$/.test(trimmed)) {
    return { value: trimmed.slice(1, -1) };
  }
  if (/^["']/.test(trimmed) || /["']$/.test(trimmed)) {
    return { error: "SyntaxError: unterminated or mismatched string literal" };
  }

  const agg = evalPythonAggregate(trimmed, vars);
  if (agg.matched) {
    return agg.error ? { error: agg.error } : { value: agg.value };
  }

  if (/^[a-zA-Z_]\w*$/.test(trimmed)) {
    if (!vars.has(trimmed)) {
      return { error: `NameError: name '${trimmed}' is not defined` };
    }
    return { value: vars.get(trimmed) };
  }

  if (/^[a-zA-Z0-9_\s+\-*/().]+$/.test(trimmed)) {
    const arith = evalSafeArithmetic(trimmed, vars);
    if (arith.error) return { error: arith.error };
    return { value: arith.value };
  }

  return {
    error:
      "Preview limit: supports numeric lists, sum/len/max/min comprehensions, arithmetic, and print(). Open learn-python for full Pyodide.",
  };
}

function evaluatePythonPreview(code) {
  const lines = code
    .split(/\r?\n/)
    .map((l) => stripPythonComment(l))
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { ok: false, matchedTarget: false, text: "Enter Python statements such as print(2 + 2)." };
  }

  /** @type {Map<string, number | string | number[]>} */
  const vars = new Map();
  const outputs = [];

  for (const line of lines) {
    const listMatch = line.match(/^([a-zA-Z_]\w*)\s*=\s*\[([^\]]*)\]$/);
    if (listMatch) {
      const varName = listMatch[1];
      const inner = listMatch[2].trim();
      if (!inner) {
        vars.set(varName, []);
        continue;
      }
      const parts = inner.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
      const nums = [];
      for (const part of parts) {
        if (!/^-?\d+(?:\.\d+)?$/.test(part)) {
          return { ok: false, matchedTarget: false, text: `SyntaxError: invalid numeric item '${part}' in list.` };
        }
        nums.push(Number(part));
      }
      vars.set(varName, nums);
      continue;
    }

    const printMatch = line.match(/^print\((.*)\)$/);
    if (printMatch) {
      const rawArgs = printMatch[1].trim();
      if (!rawArgs) {
        outputs.push("");
        continue;
      }
      const parts = splitTopLevelArgs(rawArgs);
      const formatted = [];
      for (const part of parts) {
        if (!part) continue;
        const evaluated = evalPythonExpr(part, vars);
        if (evaluated.error) {
          return { ok: false, matchedTarget: false, text: evaluated.error };
        }
        const val = evaluated.value;
        formatted.push(Array.isArray(val) ? `[${val.join(", ")}]` : String(val));
      }
      outputs.push(formatted.join(" "));
      continue;
    }

    const assignMatch = line.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
    if (assignMatch) {
      const evaluated = evalPythonExpr(assignMatch[2], vars);
      if (evaluated.error) {
        return { ok: false, matchedTarget: false, text: evaluated.error };
      }
      vars.set(assignMatch[1], evaluated.value);
      continue;
    }

    return {
      ok: false,
      matchedTarget: false,
      text: `Preview limit: cannot run "${line.slice(0, 48)}" here. Open learn-python for the full Pyodide runtime.`,
    };
  }

  if (outputs.length === 0) {
    return { ok: false, matchedTarget: false, text: "No output produced. Add a print(...) statement." };
  }

  const text = outputs.join("\n");
  const matchedTarget = text.trim() === "510";
  return { ok: true, matchedTarget, text };
}

function evalSafeArithmetic(expr, vars = null) {
  const tokens = expr.match(/\d+(?:\.\d+)?|[a-zA-Z_]\w*|[+\-*/()]/g);
  if (!tokens || tokens.join("") !== expr.replace(/\s+/g, "")) {
    return { error: "SyntaxError: invalid arithmetic expression" };
  }
  let pos = 0;
  let divZero = false;
  let customError = null;

  function parseExpr() {
    let val = parseTerm();
    while (tokens[pos] === "+" || tokens[pos] === "-") {
      const op = tokens[pos++];
      const rhs = parseTerm();
      val = op === "+" ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm() {
    let val = parseFactor();
    while (tokens[pos] === "*" || tokens[pos] === "/") {
      const op = tokens[pos++];
      const rhs = parseFactor();
      if (op === "/" && rhs === 0) {
        divZero = true;
        return NaN;
      }
      val = op === "*" ? val * rhs : val / rhs;
    }
    return val;
  }

  function parseFactor() {
    if (tokens[pos] === "(") {
      pos++;
      const val = parseExpr();
      if (tokens[pos] !== ")") return NaN;
      pos++;
      return val;
    }
    if (tokens[pos] === "-") {
      pos++;
      return -parseFactor();
    }
    if (tokens[pos] === "+") {
      pos++;
      return parseFactor();
    }
    if (pos >= tokens.length) return NaN;
    const tok = tokens[pos];
    if (/^\d/.test(tok)) {
      pos++;
      return Number(tok);
    }
    if (/^[a-zA-Z_]\w*$/.test(tok)) {
      pos++;
      if (!vars || !vars.has(tok)) {
        customError = `NameError: name '${tok}' is not defined`;
        return NaN;
      }
      const v = vars.get(tok);
      if (typeof v !== "number") {
        customError = `TypeError: unsupported operand type for '${tok}'`;
        return NaN;
      }
      return v;
    }
    return NaN;
  }

  const res = parseExpr();
  if (customError) return { error: customError };
  if (divZero) return { error: "ZeroDivisionError: division by zero" };
  if (pos !== tokens.length || !Number.isFinite(res)) {
    return { error: "SyntaxError: invalid arithmetic expression" };
  }
  return { value: res };
}

const SQL_SAMPLE_ROWS = [
  { region: "Tehran", revenue: 420 },
  { region: "Isfahan", revenue: 280 },
  { region: "Tehran", revenue: 310 },
  { region: "Shiraz", revenue: 260 },
  { region: "Isfahan", revenue: 190 },
  { region: "Shiraz", revenue: 150 },
];

function computeSqlAggregate(fn, vals) {
  if (vals.length === 0) return fn === "count" ? 0 : null;
  if (fn === "avg") return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
  if (fn === "count") return vals.length;
  if (fn === "min") return Math.min(...vals);
  if (fn === "max") return Math.max(...vals);
  return vals.reduce((a, b) => a + b, 0);
}

function compareSqlNumber(lhs, op, rhs) {
  if (op === ">=") return lhs >= rhs;
  if (op === "<=") return lhs <= rhs;
  if (op === ">") return lhs > rhs;
  if (op === "<") return lhs < rhs;
  if (op === "!=" || op === "<>") return lhs !== rhs;
  return lhs === rhs;
}

function evaluateSqlPreview(code) {
  const cleaned = code
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/--[^\r\n]*/g, " ");
  const normalized = cleaned.replace(/\s+/g, " ").trim().replace(/;$/, "");
  if (!normalized || !/^select\s+/i.test(normalized) || !/\bfrom\s+sales\b/i.test(normalized)) {
    return {
      ok: false,
      matchedTarget: false,
      text: "SQLite Error: query must SELECT from the `sales` table.",
    };
  }

  const selectPart = normalized.match(/^select\s+([\s\S]+?)\s+from\s+sales\b/i)?.[1]?.trim() || "";
  let rows = SQL_SAMPLE_ROWS.slice();

  const whereClause = normalized.match(
    /\bwhere\s+([\s\S]+?)(?:\s+group\s+by\b|\s+having\b|\s+order\s+by\b|\s+limit\b|$)/i
  )?.[1]?.trim();
  let hadWhere = false;
  if (whereClause) {
    hadWhere = true;
    const revMatch = whereClause.match(/^revenue\s*(>=|<=|<>|!=|>|<|=)\s*(-?\d+(?:\.\d+)?)$/i);
    const regMatch = whereClause.match(/^region\s*(=|!=|<>)\s*['"]([^'"]+)['"]$/i);
    if (revMatch) {
      const op = revMatch[1];
      const val = Number(revMatch[2]);
      rows = rows.filter((r) => compareSqlNumber(r.revenue, op, val));
    } else if (regMatch) {
      const op = regMatch[1];
      const target = regMatch[2].toLowerCase();
      rows = rows.filter((r) => {
        const eq = r.region.toLowerCase() === target;
        return op === "=" ? eq : !eq;
      });
    } else {
      return {
        ok: false,
        matchedTarget: false,
        text: `Preview limit: unsupported WHERE clause "${whereClause}". Try WHERE revenue >= 200 or WHERE region = 'Tehran'.`,
      };
    }
  }

  const hasGroupBy = /\bgroup\s+by\s+region\b/i.test(normalized);
  const aggMatch = selectPart.match(/\b(sum|avg|count|min|max)\s*\(\s*(\*|revenue)\s*\)(?:\s+as\s+([a-zA-Z_]\w*))?/i);
  const aggFn = aggMatch ? aggMatch[1].toLowerCase() : null;
  const aggAlias = aggMatch?.[3] || null;
  const defaultAggCol = { sum: "total", avg: "avg_rev", count: "orders", min: "min_rev", max: "max_rev" };

  if (hasGroupBy && !aggFn) {
    return {
      ok: false,
      matchedTarget: false,
      text: "Preview limit: include an aggregate such as SUM(revenue), AVG(revenue), MIN(revenue), MAX(revenue), or COUNT(*).",
    };
  }

  if (!hasGroupBy && aggFn) {
    const col = aggAlias || defaultAggCol[aggFn] || aggFn;
    const aggVal = computeSqlAggregate(aggFn, rows.map((r) => r.revenue));
    const displayVal = aggVal === null ? "NULL" : String(aggVal);
    const width = Math.max(col.length, displayVal.length) + 2;
    return {
      ok: true,
      matchedTarget: false,
      text: `${col.padEnd(width)}\n${"-".repeat(width)}\n${displayVal}`,
    };
  }

  let resultRows;
  let metricCol = "total";

  if (hasGroupBy) {
    const groups = new Map();
    rows.forEach((r) => {
      const list = groups.get(r.region) || [];
      list.push(r.revenue);
      groups.set(r.region, list);
    });
    metricCol = aggAlias || defaultAggCol[aggFn] || "total";
    resultRows = Array.from(groups.entries()).map(([region, vals]) => ({
      region,
      value: computeSqlAggregate(aggFn, vals),
    }));
  } else {
    metricCol = "revenue";
    resultRows = rows.map((r) => ({ region: r.region, value: r.revenue }));
  }

  const havingClause = normalized.match(/\bhaving\s+([\s\S]+?)(?:\s+order\s+by\b|\s+limit\b|$)/i)?.[1]?.trim();
  let hadHaving = false;
  if (havingClause) {
    hadHaving = true;
    if (!hasGroupBy) {
      return {
        ok: false,
        matchedTarget: false,
        text: "SQLite Error: HAVING requires a GROUP BY clause.",
      };
    }
    const havMatch = havingClause.match(
      /^(?:(?:sum|avg|count|min|max)\s*\(\s*(?:\*|revenue)\s*\)|[a-zA-Z_]\w*)\s*(>=|<=|<>|!=|>|<|=)\s*(-?\d+(?:\.\d+)?)$/i
    );
    if (!havMatch) {
      return {
        ok: false,
        matchedTarget: false,
        text: `Preview limit: unsupported HAVING clause "${havingClause}". Try HAVING SUM(revenue) > 500.`,
      };
    }
    const op = havMatch[1];
    const targetVal = Number(havMatch[2]);
    resultRows = resultRows.filter((r) => compareSqlNumber(r.value, op, targetVal));
  }

  const orderMatch = normalized.match(
    /\border\s+by\s+((?:sum|avg|count|min|max)\s*\(\s*(?:\*|revenue)\s*\)|[a-zA-Z_]\w*|\d+)(?:\s+(asc|desc))?/i
  );
  const orderTarget = orderMatch ? orderMatch[1].toLowerCase().replace(/\s+/g, "") : null;
  const orderDir = orderMatch ? (orderMatch[2] || "asc").toLowerCase() : null;
  const orderByRegion = orderTarget === "region" || orderTarget === "1";

  if (orderTarget) {
    const mul = orderDir === "desc" ? -1 : 1;
    if (orderByRegion) {
      resultRows.sort((a, b) => a.region.localeCompare(b.region) * mul);
    } else {
      resultRows.sort((a, b) => (a.value - b.value) * mul);
    }
  }

  const limitMatch = normalized.match(/\blimit\s+(\d+)/i);
  if (limitMatch) {
    resultRows = resultRows.slice(0, Math.max(0, Number(limitMatch[1])));
  }

  const header = `${"region".padEnd(11)}| ${metricCol}`;
  const sep = `${"-".repeat(11)}+${"-".repeat(metricCol.length + 2)}`;
  const body =
    resultRows.length > 0
      ? resultRows.map((r) => `${r.region.padEnd(11)}| ${r.value}`).join("\n")
      : "(0 rows)";
  const matchedTarget =
    hasGroupBy &&
    aggFn === "sum" &&
    Boolean(orderTarget) &&
    !orderByRegion &&
    orderDir === "desc" &&
    !hadWhere &&
    !hadHaving &&
    !limitMatch;

  return { ok: true, matchedTarget, text: `${header}\n${sep}\n${body}` };
}

function evaluateGitPreview(code) {
  const lines = code
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));

  const branches = new Set(["main"]);
  let branch = "main";
  let modified = true;
  let staged = false;
  let committed = false;
  let commitMsg = "";
  let hadError = false;
  const out = [];

  for (const cmd of lines) {
    if (cmd === "git status") {
      if (!modified && !staged) {
        out.push(`On branch ${branch}\nnothing to commit, working tree clean`);
      } else if (staged) {
        out.push(`On branch ${branch}\nChanges to be committed:\n  modified: pipeline.py`);
      } else {
        out.push(`On branch ${branch}\nChanges not staged:\n  modified: pipeline.py`);
      }
    } else if (/^git\s+status\s+(?:-s|--short)$/.test(cmd)) {
      if (!modified && !staged) {
        out.push("(clean)");
      } else if (staged) {
        out.push("M  pipeline.py");
      } else {
        out.push(" M pipeline.py");
      }
    } else if (/^git\s+(?:checkout\s+-b|switch\s+-c)\s+([a-zA-Z0-9/_-]+)$/.test(cmd)) {
      const m = cmd.match(/^git\s+(?:checkout\s+-b|switch\s+-c)\s+([a-zA-Z0-9/_-]+)$/);
      const nextBranch = m[1];
      if (branches.has(nextBranch)) {
        hadError = true;
        out.push(`fatal: a branch named '${nextBranch}' already exists`);
      } else {
        branches.add(nextBranch);
        branch = nextBranch;
        out.push(`Switched to a new branch '${branch}'`);
      }
    } else if (/^git\s+(?:checkout|switch)\s+([a-zA-Z0-9/_-]+)$/.test(cmd)) {
      const m = cmd.match(/^git\s+(?:checkout|switch)\s+([a-zA-Z0-9/_-]+)$/);
      const targetBranch = m[1];
      if (!branches.has(targetBranch)) {
        hadError = true;
        out.push(`error: pathspec '${targetBranch}' did not match any branch`);
      } else {
        branch = targetBranch;
        out.push(`Switched to branch '${branch}'`);
      }
    } else if (/^git\s+add\s+(\.|pipeline\.py|-A)$/.test(cmd)) {
      if (!modified && !staged) {
        out.push("nothing to add, working tree clean");
      } else {
        staged = true;
        out.push("staged: pipeline.py");
      }
    } else if (/^git\s+commit\s+(?:-(?:a\s+-m|am|m))\s+(?:"([^"]+)"|'([^']+)')$/.test(cmd)) {
      const m = cmd.match(/^git\s+commit\s+(-(a\s+-m|am|m))\s+(?:"([^"]+)"|'([^']+)')$/);
      const autoStage = m[2] !== "m";
      if (autoStage && modified) staged = true;
      if (!staged) {
        hadError = true;
        out.push(
          modified
            ? "error: nothing staged. Run `git add pipeline.py` first."
            : "nothing to commit, working tree clean"
        );
      } else {
        staged = false;
        modified = false;
        committed = true;
        commitMsg = m[3] || m[4];
        out.push(`[${branch} c4d8a19] ${commitMsg}\n 1 file changed, 12 insertions(+)`);
      }
    } else if (/^git\s+log/.test(cmd)) {
      const extra = committed ? `c4d8a19 (${branch}) ${commitMsg}\n` : "";
      out.push(`${extra}b9e2d18 (main) Add schema validation\na1c4f02 Init ETL pipeline`);
    } else if (cmd === "git branch") {
      const list = Array.from(branches).map((b) => (b === branch ? `* ${b}` : `  ${b}`));
      out.push(list.join("\n"));
    } else {
      hadError = true;
      out.push(`$ ${cmd}\ncommand not supported in preview (open full learn-git lab)`);
    }
  }

  if (out.length === 0) {
    return { ok: false, matchedTarget: false, text: "Enter a git command such as `git status`." };
  }

  const matchedTarget = !hadError && branch !== "main" && committed;
  return { ok: !hadError, matchedTarget, text: out.join("\n") };
}

function renderSandboxState(resetCode = false) {
  const dict = I18N[currentLang] || I18N.fa;
  const lab = SANDBOX_LABS[activeSandboxTab] || SANDBOX_LABS.python;

  document.querySelectorAll(".sandbox-tab").forEach((btn) => {
    const isActive = btn.dataset.sandbox === activeSandboxTab;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  const panelEl = document.getElementById("sandbox-panel");
  if (panelEl) panelEl.setAttribute("aria-labelledby", `sandbox-tab-${activeSandboxTab}`);

  const promptEl = document.getElementById("sandbox-prompt");
  const filenameEl = document.getElementById("sandbox-filename");
  const codeEl = document.getElementById("sandbox-code");
  const launchEl = document.getElementById("sandbox-launch");
  const launchTextEl = document.getElementById("sandbox-launch-text");

  if (promptEl) promptEl.textContent = dict.sandboxPrompts[activeSandboxTab] || "";
  if (filenameEl) filenameEl.textContent = lab.filename;
  if (codeEl && (resetCode || !codeEl.dataset.initialized)) {
    if (resetCode) {
      sandboxDrafts[activeSandboxTab] = null;
      codeEl.value = lab.defaultCode;
    } else {
      codeEl.value = sandboxDrafts[activeSandboxTab] ?? lab.defaultCode;
    }
    codeEl.dataset.initialized = activeSandboxTab;
  }
  if (launchEl) launchEl.href = `${BASE}/${lab.slug}/`;
  if (launchTextEl) launchTextEl.textContent = dict.sandboxLaunch[activeSandboxTab] || lab.slug;

  runSandboxEvaluation();
}

function runSandboxEvaluation() {
  const dict = I18N[currentLang] || I18N.fa;
  const codeEl = document.getElementById("sandbox-code");
  const outputEl = document.getElementById("sandbox-output");
  const statusEl = document.getElementById("sandbox-status");
  if (!codeEl || !outputEl || !statusEl) return;

  const source = codeEl.value;
  let res;
  if (activeSandboxTab === "python") res = evaluatePythonPreview(source);
  else if (activeSandboxTab === "sql") res = evaluateSqlPreview(source);
  else res = evaluateGitPreview(source);

  outputEl.textContent = res.text;
  statusEl.className = "sandbox-status";
  if (!res.ok) {
    statusEl.classList.add("is-error");
    statusEl.textContent = dict.sandboxErr;
  } else if (res.matchedTarget) {
    statusEl.textContent = dict.sandboxPass;
  } else {
    statusEl.classList.add("is-info");
    statusEl.textContent = dict.sandboxRan;
  }
}

function setupSandbox() {
  const codeEl = document.getElementById("sandbox-code");

  document.querySelectorAll(".sandbox-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.sandbox;
      if (!target || !SANDBOX_LABS[target] || target === activeSandboxTab) return;
      if (codeEl) sandboxDrafts[activeSandboxTab] = codeEl.value;
      activeSandboxTab = target;
      if (codeEl) codeEl.dataset.initialized = "";
      renderSandboxState(false);
    });
  });

  const runBtn = document.getElementById("sandbox-run");
  if (runBtn) runBtn.addEventListener("click", runSandboxEvaluation);

  const resetBtn = document.getElementById("sandbox-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => renderSandboxState(true));
  }

  if (codeEl) {
    codeEl.addEventListener("input", () => {
      sandboxDrafts[activeSandboxTab] = codeEl.value;
    });
    codeEl.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        runSandboxEvaluation();
      }
    });
  }

  renderSandboxState(true);
}

/* Ready to Practice Flagship Showcase */

function renderReadyShowcase() {
  const grid = document.getElementById("ready-grid");
  if (!grid) return;
  const dict = I18N[currentLang] || I18N.fa;
  const slugs = READY_ORDER[activeReadyTab] || READY_ORDER.published;

  document.querySelectorAll(".ready-tab").forEach((btn) => {
    const active = btn.dataset.readyTab === activeReadyTab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  grid.setAttribute(
    "aria-labelledby",
    activeReadyTab === "published" ? "ready-tab-published" : "ready-tab-near"
  );

  const pubCount = READY_ORDER.published.length;
  const nearCount = READY_ORDER.near_complete.length;
  const pubCountEl = document.getElementById("ready-count-published");
  const nearCountEl = document.getElementById("ready-count-near");
  if (pubCountEl) pubCountEl.textContent = formatSimpleNumber(pubCount);
  if (nearCountEl) nearCountEl.textContent = formatSimpleNumber(nearCount);

  grid.replaceChildren();
  slugs.forEach((slug, index) => {
    const course = COURSE_BY_SLUG.get(slug);
    if (!course) return;

    const card = document.createElement("article");
    const isFeatured = activeReadyTab === "published" && index < 2;
    const isHalf = activeReadyTab === "near_complete" && index < 4;
    const isTabletWide = activeReadyTab === "near_complete" && index === 0;
    const spanClasses = [
      isFeatured ? "is-featured" : "",
      isHalf ? "is-half" : "",
      isTabletWide ? "is-tablet-wide" : "",
    ]
      .filter(Boolean)
      .join(" ");
    card.className = `ready-card course-card${spanClasses ? ` ${spanClasses}` : ""}`;
    card.dataset.slug = course.slug;

    const courseUrl = `${BASE}/${course.slug}/`;
    const shareTitle = currentLang === "fa" ? course.title : course.en;
    const isMultiLang = Array.isArray(course.contentLanguages) && course.contentLanguages.length > 1;
    const langPillText = isMultiLang ? dict.langMultiShort : dict.langEnShort;
    const openCue = activeReadyTab === "published" ? dict.openCourseCue : dict.openCourseReviewCue;

    const showEnSub =
      currentLang === "fa" &&
      course.title.trim().toLowerCase() !== course.en.trim().toLowerCase();
    const titleInner =
      currentLang === "fa"
        ? `<a class="ready-title-link" href="${courseUrl}" target="_blank" rel="noopener noreferrer">${formatTitle(course.title)}</a>${
            showEnSub ? `<p class="ready-en" dir="ltr" translate="no">${escapeHtml(course.en)}</p>` : ""
          }`
        : `<a class="ready-title-link" href="${courseUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(course.en)}</a>`;

    card.innerHTML =
      '<div class="ready-card-top">' +
      '<div class="ready-card-ident">' +
      `<div class="ready-logo"><img src="assets/logos/${course.logo}.svg" alt="" width="44" height="44" loading="lazy" decoding="async" /></div>` +
      `<div class="ready-title-wrap">${titleInner}</div>` +
      "</div>" +
      `<button class="course-share" type="button" data-course-url="${courseUrl}" data-course-title="${escapeHtml(shareTitle)}" aria-label="${escapeHtml(dict.shareLabel)} ${escapeHtml(shareTitle)}">${getShareIconSvg()}</button>` +
      "</div>" +
      `<p class="ready-desc">${getLocalizedDescHtml(course)}</p>` +
      '<div class="ready-meta">' +
      '<div class="ready-meta-left">' +
      `<span class="lang-pill${isMultiLang ? " is-multi" : ""}">${escapeHtml(langPillText)}</span>` +
      getVisitorsBadgeHtml(course) +
      "</div>" +
      `<span class="ready-open-cue" aria-hidden="true"><span>${escapeHtml(openCue)}</span>${getExternalIconSvg()}</span>` +
      "</div>";

    grid.appendChild(card);
  });
}

function setupReadyTabs() {
  document.querySelectorAll(".ready-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.readyTab;
      if (!target || (target !== "published" && target !== "near_complete")) return;
      if (target === activeReadyTab) return;
      activeReadyTab = target;
      renderReadyShowcase();
      setupCourseVisitors();
    });
  });
}

/* Curated Learning Tracks */

function renderTracks() {
  const container = document.getElementById("tracks-grid");
  if (!container) return;
  const dict = I18N[currentLang] || I18N.fa;

  container.replaceChildren();
  LEARNING_TRACKS.forEach((track) => {
    const info = dict.trackMeta[track.id];
    if (!info) return;

    const panel = document.createElement("article");
    panel.className = "track-panel";

    const stepsHtml = track.slugs
      .map((slug, idx) => {
        const course = COURSE_BY_SLUG.get(slug);
        if (!course) return "";
        const meta = STATUS_META[course.status] || STATUS_META.in_development;
        const label = dict.statusLabels[course.status] || meta.label;
        const name = currentLang === "fa" ? formatTitle(course.title) : escapeHtml(course.en);
        const courseUrl = `${BASE}/${course.slug}/`;
        const stepNum = formatSimpleNumber(idx + 1);
        return (
          '<li class="track-step">' +
          `<a class="track-step-row" href="${courseUrl}" target="_blank" rel="noopener noreferrer">` +
          '<span class="track-step-main">' +
          `<span class="track-step-num" aria-hidden="true">${stepNum}</span>` +
          `<span class="track-step-name">${name}</span>` +
          "</span>" +
          '<span class="track-step-end">' +
          `<span class="track-step-badge ${meta.className}">${escapeHtml(label)}</span>` +
          `<span class="track-step-cue" aria-hidden="true">${getExternalIconSvg()}</span>` +
          "</span>" +
          "</a>" +
          "</li>"
        );
      })
      .join("");

    const descHtml = currentLang === "fa" ? formatDesc(info.desc) : escapeHtml(info.desc);
    panel.innerHTML =
      '<div class="track-head">' +
      `<h3>${escapeHtml(info.title)}</h3>` +
      `<p>${descHtml}</p>` +
      "</div>" +
      `<ol class="track-steps">${stepsHtml}</ol>`;

    container.appendChild(panel);
  });
}

/* Complete 89-Course Catalog */

function createCourseCard(course) {
  const dict = I18N[currentLang] || I18N.fa;
  const meta = STATUS_META[course.status] || STATUS_META.in_development;
  const isPlanned = course.status === "planned";
  const courseUrl = `${BASE}/${course.slug}/`;
  const card = document.createElement("article");
  card.className = `course-card ${meta.className}${isPlanned ? " is-planned" : ""}`;

  card.dataset.slug = course.slug;
  card.dataset.status = course.status;
  card.dataset.searchText = courseSearchText(course);

  const shareTitle = currentLang === "fa" ? course.title : course.en;
  const showEnSub =
    currentLang === "fa" &&
    course.title.trim().toLowerCase() !== course.en.trim().toLowerCase();
  const titleInner =
    currentLang === "fa"
      ? `<p class="course-title">${formatTitle(course.title)}</p>${
          showEnSub ? `<p class="course-en" dir="ltr" translate="no">${escapeHtml(course.en)}</p>` : ""
        }`
      : `<p class="course-title">${escapeHtml(course.en)}</p>`;

  const titleMarkup = isPlanned
    ? `<div class="course-title-wrap">${titleInner}</div>`
    : `<div class="course-title-wrap"><a class="course-title-link" href="${courseUrl}" target="_blank" rel="noopener noreferrer">${titleInner}</a></div>`;

  const statusLabel = dict.statusLabels[course.status] || meta.label;
  const isMultiLang = Array.isArray(course.contentLanguages) && course.contentLanguages.length > 1;
  const langNote = isPlanned
    ? dict.plannedNote
    : isMultiLang
    ? dict.courseContentLangNoteMulti
    : dict.courseContentLangNote;

  const openCueHtml = isPlanned
    ? ""
    : `<span class="course-open-label" aria-hidden="true">${escapeHtml(
        course.status === "published"
          ? dict.openCourseCue
          : course.status === "near_complete"
          ? dict.openCourseReviewCue
          : dict.openCourseDevCue
      )} ${getExternalIconSvg()}</span>`;

  card.innerHTML =
    '<div class="course-top">' +
    `<div class="course-logo"><img src="assets/logos/${course.logo}.svg" alt="" width="44" height="44" loading="lazy" decoding="async" /></div>` +
    '<div class="course-heading">' +
    titleMarkup +
    `<button class="course-share" type="button" data-course-url="${courseUrl}" data-course-title="${escapeHtml(shareTitle)}" aria-label="${escapeHtml(dict.shareLabel)} ${escapeHtml(shareTitle)}">${getShareIconSvg()}</button>` +
    "</div>" +
    "</div>" +
    `<p class="course-desc">${getLocalizedDescHtml(course)}</p>` +
    `<p class="course-lang-note${!isPlanned && isMultiLang ? " is-multilang" : ""}">${escapeHtml(langNote)}</p>` +
    '<div class="course-foot">' +
    '<div class="course-foot-meta">' +
    `<span class="course-tag ${meta.className}">${escapeHtml(statusLabel)}</span>` +
    getVisitorsBadgeHtml(course) +
    "</div>" +
    openCueHtml +
    "</div>";

  return card;
}

/** @type {{ filter: string, query: string, status: string }} */
const courseFilters = { filter: "all", query: "", status: "all" };

function applyCourseFilters() {
  const root = document.getElementById("course-root");
  const empty = document.getElementById("course-empty");
  const summaryEl = document.getElementById("catalog-result-summary");
  if (!root || !empty) return;

  const dict = I18N[currentLang] || I18N.fa;
  const query = courseFilters.query;
  const statusFilter = courseFilters.status || "all";
  let visibleTotal = 0;
  let totalAll = 0;

  root.querySelectorAll(".category").forEach((section) => {
    let visibleInSection = 0;

    section.querySelectorAll(".course-card").forEach((card) => {
      totalAll += 1;
      const status = card.dataset.status || "";
      const haystack = card.dataset.searchText || "";
      const matchesQuery = !query || haystack.includes(query);
      const matchesStatus = !statusFilter || statusFilter === "all" || status === statusFilter;

      const show = matchesQuery && matchesStatus;
      card.hidden = !show;
      card.style.display = show ? "" : "none";
      if (show) visibleInSection += 1;
    });

    const categoryMatches =
      courseFilters.filter === "all" || section.dataset.category === courseFilters.filter;
    const showSection = categoryMatches && visibleInSection > 0;
    section.hidden = !showSection;
    section.style.display = showSection ? "" : "none";
    if (showSection) visibleTotal += visibleInSection;

    const countEl = section.querySelector(".category-count");
    if (countEl) {
      countEl.textContent = `${formatSimpleNumber(visibleInSection)} ${dict.courseUnit}`;
    }
  });

  if (summaryEl) {
    const template = dict.resultSummaryAll || "{shown} / {total}";
    summaryEl.textContent = template
      .replace("{shown}", formatSimpleNumber(visibleTotal))
      .replace("{total}", formatSimpleNumber(totalAll || 89));
  }

  empty.hidden = visibleTotal > 0;
  empty.style.display = visibleTotal > 0 ? "none" : "";
}

function resetAllCatalogFilters() {
  courseFilters.filter = "all";
  courseFilters.status = "all";
  courseFilters.query = "";

  const searchInput = document.getElementById("course-search");
  const clearSearchBtn = document.getElementById("course-search-clear");
  if (searchInput) searchInput.value = "";
  if (clearSearchBtn) clearSearchBtn.hidden = true;

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const active = chip.dataset.filter === "all";
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-selected", active ? "true" : "false");
  });

  updateStatusFilterUI();
  applyCourseFilters();
}

function renderCourses() {
  const root = document.getElementById("course-root");
  const filterBar = document.querySelector(".filter-bar");
  if (!root || !filterBar) return;

  const dict = I18N[currentLang] || I18N.fa;

  filterBar.replaceChildren();
  FILTERS.forEach((f) => {
    const btn = document.createElement("button");
    const isActive = courseFilters.filter === f.id;
    btn.className = `filter-chip${isActive ? " is-active" : ""}`;
    btn.id = `filter-tab-${f.id}`;
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
    btn.setAttribute("aria-controls", "course-root");
    btn.dataset.filter = f.id;
    btn.textContent = dict.filterLabels[f.id] || f.label;
    filterBar.appendChild(btn);
  });
  root.setAttribute("aria-labelledby", `filter-tab-${courseFilters.filter}`);

  root.replaceChildren();
  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const section = document.createElement("section");
    section.className = "category";
    section.dataset.category = key;
    section.id = `cat-${key}`;

    const title = dict.categoryTitles[key] || cat.title;
    const blurb = dict.categoryBlurbs[key] || cat.blurb;

    const head = document.createElement("div");
    head.className = "category-head";
    head.innerHTML =
      "<div>" +
      `<h3>${escapeHtml(title)}</h3>` +
      `<p class="category-blurb">${escapeHtml(blurb)}</p>` +
      "</div>" +
      `<p class="category-count">${formatSimpleNumber(cat.courses.length)} ${escapeHtml(dict.courseUnit)}</p>`;

    const grid = document.createElement("div");
    grid.className = "course-grid";

    // Present active/playable courses ahead of planned roadmap entries within each discipline.
    const sortedCourses = cat.courses
      .map((course, idx) => ({ course, idx }))
      .sort((a, b) => {
        const diff = (STATUS_PRIORITY[a.course.status] ?? 9) - (STATUS_PRIORITY[b.course.status] ?? 9);
        return diff !== 0 ? diff : a.idx - b.idx;
      })
      .map((entry) => entry.course);

    sortedCourses.forEach((course) => grid.appendChild(createCourseCard(course)));

    section.appendChild(head);
    section.appendChild(grid);
    root.appendChild(section);
  });

  applyCourseFilters();
}

function setupFilters() {
  const filterBar = document.querySelector(".filter-bar");
  if (filterBar) {
    filterBar.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const btn = target.closest(".filter-chip");
      if (!btn) return;
      const filter = btn.dataset.filter;
      if (!filter) return;

      courseFilters.filter = filter;
      filterBar.querySelectorAll(".filter-chip").forEach((chip) => {
        const active = chip === btn;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.getElementById("course-root")?.setAttribute("aria-labelledby", `filter-tab-${filter}`);
      applyCourseFilters();
    });
  }

  const emptyResetBtn = document.getElementById("course-empty-reset");
  if (emptyResetBtn) {
    emptyResetBtn.addEventListener("click", () => {
      resetAllCatalogFilters();
      document.getElementById("course-search")?.focus();
    });
  }
}

function setupSearch() {
  const searchInput = document.getElementById("course-search");
  const clearBtn = document.getElementById("course-search-clear");
  if (!searchInput) return;

  const onSearch = () => {
    courseFilters.query = normalizeSearchText(searchInput.value);
    if (clearBtn) clearBtn.hidden = searchInput.value.length === 0;
    applyCourseFilters();
  };

  searchInput.addEventListener("input", onSearch);
  searchInput.addEventListener("search", onSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && searchInput.value) {
      event.preventDefault();
      searchInput.value = "";
      onSearch();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      onSearch();
      searchInput.focus();
    });
  }

  const focusSearch = () => {
    const navLinks = document.getElementById("nav-links");
    const burger = document.getElementById("nav-burger");
    if (navLinks && navLinks.classList.contains("is-open")) {
      navLinks.classList.remove("is-open");
      if (burger) {
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    }
    searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      searchInput.focus({ preventScroll: true });
      searchInput.select?.();
    }, 280);
  };

  const navSearchBtn = document.getElementById("nav-search-btn");
  if (navSearchBtn) navSearchBtn.addEventListener("click", focusSearch);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const active = document.activeElement;
    if (
      active &&
      (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.isContentEditable)
    ) {
      return;
    }
    event.preventDefault();
    focusSearch();
  });
}

function setupNav() {
  const burger = document.getElementById("nav-burger");
  const links = document.getElementById("nav-links");
  if (!burger || !links) return;

  const closeMenu = () => {
    links.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };

  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (!links.classList.contains("is-open")) return;
    const target = event.target;
    if (target instanceof Element && !burger.contains(target) && !links.contains(target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && links.classList.contains("is-open")) {
      closeMenu();
      burger.focus();
    }
  });
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  const dict = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;
  document.title = dict.brandTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.brandDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && dict[key] !== undefined) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (key && dict[key] !== undefined) {
      el.setAttribute("title", dict[key]);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (key && dict[key] !== undefined) {
      el.setAttribute("alt", dict[key]);
    }
  });

  const searchInput = document.getElementById("course-search");
  if (searchInput) {
    searchInput.setAttribute("placeholder", dict.searchPlaceholder);
    searchInput.setAttribute("aria-label", dict.searchAria);
  }

  const statVisitors = document.getElementById("stat-visitors");
  if (statVisitors) {
    statVisitors.title = dict.visitorsTitle || "Visitors";
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  try {
    localStorage.setItem("aghili-labs:lang", lang);
    const url = new URL(window.location.href);
    if (lang === "fa") {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", lang);
    }
    window.history.replaceState({}, "", url.toString());
  } catch {}

  renderSandboxState(false);
  renderReadyShowcase();
  renderTracks();
  renderCourses();
  setupStats();
  setupCourseVisitors();
  updateThemeButtonUI();

  // Donation channels: Persian shows CoffeeBede + Buy Me a Coffee switcher; EN/DE shows Buy Me a Coffee only.
  const donateSwitcher = document.querySelector(".donate-switcher");
  const domesticPanel = document.getElementById("donate-panel-domestic");
  const internationalPanel = document.getElementById("donate-panel-international");
  const footerCoffeeBede = document.getElementById("footer-link-coffeebede");

  if (lang === "fa") {
    if (donateSwitcher) donateSwitcher.style.display = "";
    if (footerCoffeeBede) footerCoffeeBede.style.display = "";
    const activeBtn =
      document.querySelector(".donate-tab-btn.is-active") ||
      document.querySelector('.donate-tab-btn[data-donate-target="domestic"]');
    const target = activeBtn?.dataset.donateTarget || "domestic";
    if (domesticPanel) {
      domesticPanel.classList.toggle("is-active", target === "domestic");
      domesticPanel.hidden = target !== "domestic";
    }
    if (internationalPanel) {
      internationalPanel.classList.toggle("is-active", target === "international");
      internationalPanel.hidden = target !== "international";
    }
  } else {
    if (donateSwitcher) donateSwitcher.style.display = "none";
    if (footerCoffeeBede) footerCoffeeBede.style.display = "none";
    if (domesticPanel) {
      domesticPanel.classList.remove("is-active");
      domesticPanel.hidden = true;
    }
    if (internationalPanel) {
      internationalPanel.classList.add("is-active");
      internationalPanel.hidden = false;
    }
  }
}

function setupLanguage() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.dataset.lang;
      if (targetLang && targetLang !== currentLang) {
        setLanguage(targetLang);
      }
    });
  });

  let detected = "fa";
  try {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang === "en" || qLang === "de" || qLang === "fa") {
      detected = qLang;
    } else {
      const stored = localStorage.getItem("aghili-labs:lang");
      if (stored === "en" || stored === "de" || stored === "fa") {
        detected = stored;
      }
    }
  } catch {}

  setLanguage(detected);
}

/** @type {number | null} */
let currentVisitorsCount = null;

function updateVisitorsDisplay() {
  const el = document.getElementById("stat-visitors");
  if (!el) return;
  const count = currentVisitorsCount;
  if (typeof count !== "number" || !Number.isFinite(count)) {
    el.textContent = "—";
  } else {
    el.textContent = formatCount(count);
  }
  const dict = I18N[currentLang] || I18N.fa;
  el.title = dict.visitorsTitle || "Visitors";
}

function setupStats() {
  const readyEl = document.getElementById("stat-ready");
  const coursesEl = document.getElementById("stat-courses");
  const catsEl = document.getElementById("stat-categories");
  const dict = I18N[currentLang] || I18N.fa;

  const allCourses = Object.values(CATEGORIES).flatMap((c) => c.courses);
  const totalCourses = allCourses.length || 89;
  const totalCats = Object.keys(CATEGORIES).length || 9;

  const published = allCourses.filter((c) => c.status === "published").length;
  const nearComplete = allCourses.filter((c) => c.status === "near_complete").length;
  const inDev = allCourses.filter((c) => c.status === "in_development").length;
  const planned = allCourses.filter((c) => c.status === "planned").length;
  const readyCount = published + nearComplete;

  if (readyEl) readyEl.textContent = formatSimpleNumber(readyCount);
  if (coursesEl) coursesEl.textContent = formatSimpleNumber(totalCourses);
  if (catsEl) catsEl.textContent = formatSimpleNumber(totalCats);

  const countPubEl = document.getElementById("count-published");
  if (countPubEl) countPubEl.textContent = formatSimpleNumber(published);

  const countNearEl = document.getElementById("count-near-complete");
  if (countNearEl) countNearEl.textContent = formatSimpleNumber(nearComplete);

  const countDevEl = document.getElementById("count-in-dev");
  if (countDevEl) countDevEl.textContent = formatSimpleNumber(inDev);

  const countPlanEl = document.getElementById("count-planned");
  if (countPlanEl) countPlanEl.textContent = formatSimpleNumber(planned);

  const pctPublished = Math.round((published / totalCourses) * 100);
  const pctNearComplete = Math.round((nearComplete / totalCourses) * 100);
  const pctInDev = Math.round((inDev / totalCourses) * 100);
  const pctPlanned = 100 - (pctPublished + pctNearComplete + pctInDev);

  const segPub = document.getElementById("seg-published");
  const segNear = document.getElementById("seg-near-complete");
  const segDev = document.getElementById("seg-in-development");
  const segPlan = document.getElementById("seg-planned");

  if (segPub) {
    segPub.style.width = `${(published / totalCourses) * 100}%`;
    segPub.title = `${dict.statusLegendPublished}: ${formatSimpleNumber(published)} (${formatSimpleNumber(pctPublished)}%)`;
  }
  if (segNear) {
    segNear.style.width = `${(nearComplete / totalCourses) * 100}%`;
    segNear.title = `${dict.statusLegendNearComplete}: ${formatSimpleNumber(nearComplete)} (${formatSimpleNumber(pctNearComplete)}%)`;
  }
  if (segDev) {
    segDev.style.width = `${(inDev / totalCourses) * 100}%`;
    segDev.title = `${dict.statusLegendInDev}: ${formatSimpleNumber(inDev)} (${formatSimpleNumber(pctInDev)}%)`;
  }
  if (segPlan) {
    segPlan.style.width = `${(planned / totalCourses) * 100}%`;
    segPlan.title = `${dict.statusLegendPlanned}: ${formatSimpleNumber(planned)} (${formatSimpleNumber(pctPlanned)}%)`;
  }

  const formatPct = (p) => (currentLang === "fa" ? `${toPersianDigits(p)}٪` : `${p}%`);
  const pctPubEl = document.getElementById("pct-published");
  if (pctPubEl) pctPubEl.textContent = formatPct(pctPublished);
  const pctNearEl = document.getElementById("pct-near-complete");
  if (pctNearEl) pctNearEl.textContent = formatPct(pctNearComplete);
  const pctDevEl = document.getElementById("pct-in-development");
  if (pctDevEl) pctDevEl.textContent = formatPct(pctInDev);
  const pctPlanEl = document.getElementById("pct-planned");
  if (pctPlanEl) pctPlanEl.textContent = formatPct(pctPlanned);

  updateVisitorsDisplay();
  updateStatusFilterUI();
}

function setupStatusFilter() {
  const container = document.getElementById("course-status-summary");
  if (!container) return;

  container.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const clearBtn = target.closest("#status-filter-clear");
    if (clearBtn) {
      courseFilters.status = "all";
      updateStatusFilterUI();
      applyCourseFilters();
      return;
    }

    const card = target.closest(".status-filter-btn");
    if (!card) return;

    const filterVal = card.dataset.statusFilter || "all";
    if (filterVal === "all" || courseFilters.status === filterVal) {
      courseFilters.status = "all";
    } else {
      courseFilters.status = filterVal;
    }

    updateStatusFilterUI();
    applyCourseFilters();
  });
}

function updateStatusFilterUI() {
  const dict = I18N[currentLang] || I18N.fa;
  const currentStatus = courseFilters.status || "all";

  document.querySelectorAll(".status-filter-btn").forEach((card) => {
    const f = card.dataset.statusFilter || "all";
    const isActive = f === currentStatus;
    card.classList.toggle("is-active", isActive);
    card.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  const indicator = document.getElementById("status-filter-indicator");
  const textEl = document.getElementById("status-filter-text");
  if (!indicator || !textEl) return;

  if (currentStatus === "all") {
    indicator.hidden = true;
    textEl.textContent = "";
  } else {
    indicator.hidden = false;
    const allCourses = Object.values(CATEGORIES).flatMap((c) => c.courses);
    const count = allCourses.filter((c) => c.status === currentStatus).length;
    const label = dict.statusLabels[currentStatus] || currentStatus;
    const template = dict.statusFilterActiveText || "{label} ({count})";
    textEl.textContent = template
      .replace("{label}", label)
      .replace("{count}", formatSimpleNumber(count));
  }
}

/* Iran-Filtering-Resilient Visitor Counter Subsystem */

const VISITOR_COUNTER = {
  api: "https://abacus.jasoncameron.dev",
  namespace: "alisadeghiaghili.github.io",
  key: "aghili-labs-unique-visitors",
  baseline: 214,
  countedKey: "aghili-labs:visitor-counted:v1",
  cacheKey: "aghili-labs:visitors:v5",
  timeoutMs: 5000,
};

async function requestVisitorCounter(action) {
  const { api, namespace, key, timeoutMs } = VISITOR_COUNTER;
  const url = `${api}/${action}/${encodeURIComponent(namespace)}/${encodeURIComponent(key)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (action === "get" && res.status === 404) return 0;
    if (!res.ok) return null;
    const data = await res.json();
    const value = Number(data && data.value);
    return Number.isInteger(value) && value >= 0 ? value : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function setupVisitors() {
  const { baseline, countedKey, cacheKey } = VISITOR_COUNTER;

  try {
    [
      "learn-with-ali:unique-visitors",
      "aghili-labs:unique-visitors",
      "aghili-labs:visitors:v2",
      "aghili-labs:visitors:v3",
      "aghili-labs:visitors:v4",
      "aghili-labs:last-visit-date",
    ].forEach((k) => localStorage.removeItem(k));
  } catch {}

  try {
    const cached = Number(JSON.parse(localStorage.getItem(cacheKey) || "null")?.count);
    if (Number.isInteger(cached) && cached >= 0) {
      currentVisitorsCount = cached;
      updateVisitorsDisplay();
    }
  } catch {}

  let shouldHit = false;
  try {
    shouldHit = localStorage.getItem(countedKey) === null;
    if (shouldHit) localStorage.setItem(countedKey, new Date().toISOString());
  } catch {
    shouldHit = false;
  }

  let value = await requestVisitorCounter(shouldHit ? "hit" : "get");
  if (value === null && shouldHit) {
    try {
      localStorage.removeItem(countedKey);
    } catch {}
    value = await requestVisitorCounter("get");
  }
  if (value === null) {
    value = await fetchSyncedCounter(VISITOR_COUNTER.key);
    if (value === null) return;
  }

  const total = baseline + value;
  currentVisitorsCount = total;
  updateVisitorsDisplay();
  try {
    localStorage.setItem(cacheKey, JSON.stringify({ count: total, at: Date.now() }));
  } catch {}
}

let syncedCountersPromise = null;

function fetchSyncedCounters() {
  if (!syncedCountersPromise) {
    syncedCountersPromise = (async () => {
      const urls = [
        "https://raw.githubusercontent.com/alisadeghiaghili/aghili-labs/main/stats/counters.json",
        "stats/counters.json",
      ];
      for (const url of urls) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 5000);
        try {
          const res = await fetch(url, { cache: "no-store", signal: controller.signal });
          if (!res.ok) continue;
          const data = await res.json();
          if (data && typeof data === "object") return data;
        } catch {
        } finally {
          clearTimeout(timer);
        }
      }
      return null;
    })();
  }
  return syncedCountersPromise;
}

async function fetchSyncedCounter(abacusKey) {
  if (!abacusKey) return null;
  const counters = await fetchSyncedCounters();
  const value = counters ? counters[abacusKey] : null;
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

const REPO_VISITOR_PATHS = [
  "src/ui/visitor-counter.ts",
  "js/visitor-counter.js",
  "assets/js/visitor-counter.js",
  "js/visitor.js",
];

function parseCourseVisitorSvg(svg) {
  if (!svg || typeof svg !== "string") return null;
  const match =
    svg.match(/VISITORS:\s*([\d.,]+[KMB]?)/i) ||
    svg.match(/aria-label=["']VISITORS:\s*([\d.,]+[KMB]?)/i);
  let raw = match ? match[1] : "";

  if (!raw) {
    const textMatches = Array.from(svg.matchAll(/>\s*([0-9.,]+[KMB]?)(?:\s*\/|\s*<)/gi));
    if (textMatches.length > 0) raw = textMatches[0][1];
  }

  raw = (raw || "").replace(/,/g, "").trim();
  if (!raw) return null;

  const suffix = raw.slice(-1).toUpperCase();
  const scale = { K: 1e3, M: 1e6, B: 1e9 }[suffix] || 1;
  const numPart = scale > 1 ? raw.slice(0, -1) : raw;
  const numeric = Number.parseFloat(numPart) * scale;
  return Number.isFinite(numeric) && numeric >= 0 ? Math.round(numeric) : null;
}

async function fetchRepoVisitorConfig(slug) {
  for (const filePath of REPO_VISITOR_PATHS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(
        `https://raw.githubusercontent.com/alisadeghiaghili/${slug}/main/${filePath}`,
        { signal: controller.signal }
      );
      if (res.ok) {
        const text = await res.text();
        const badgeMatch = text.match(/BADGE_URL\s*=\s*['"]([^'"]+)['"]/);
        const countKeyMatch = text.match(/COUNT_KEY\s*=\s*['"]([^'"]+)['"]/);
        const countApiBaseMatch = text.match(/COUNT_API_BASE\s*=\s*['"]([^'"]+)['"]/);
        const abacusApiMatch = text.match(/COUNTER_API\s*=\s*['"]([^'"]+)['"]/);
        const abacusNamespaceMatch = text.match(/COUNTER_NAMESPACE\s*=\s*['"]([^'"]+)['"]/);
        const abacusKeyMatch = text.match(
          /COUNTER_KEY\s*=\s*[`'"](?:\${COURSE_SLUG}|([a-zA-Z0-9_-]+))?([^`'"]*)[`'"]/
        );
        const baseCountMatch = text.match(/(?:BASE_COUNT|BASELINE_FALLBACK)\s*=\s*(\d+)/);
        const offsetMatch = text.match(/HISTORICAL_OFFSET\s*=\s*(\d+)/);
        const hasOffset = /BASE_COUNT\s*\+\s*\(\s*parsed\s*-\s*1\s*\)/.test(text);

        let countApi = undefined;
        let exactServerCount = false;
        if (countKeyMatch) {
          const apiBase = countApiBaseMatch
            ? countApiBaseMatch[1]
            : "https://countapi.mileshilliard.com/api/v1";
          countApi = `${apiBase}/get/${countKeyMatch[1]}`;
        } else if (abacusApiMatch && abacusNamespaceMatch) {
          const key = abacusKeyMatch
            ? `${slug}${abacusKeyMatch[2] || ""}`
            : `${slug}-unique-visitors`;
          countApi = `${abacusApiMatch[1]}/get/${abacusNamespaceMatch[1]}/${key}`;
          exactServerCount = true;
        }
        const badgeUrl = countApi ? undefined : badgeMatch ? badgeMatch[1] : undefined;
        const baseCount = baseCountMatch ? Number.parseInt(baseCountMatch[1], 10) : undefined;
        if (!countApi && !badgeUrl && baseCount === undefined) return null;

        return {
          badgeUrl,
          countApi,
          historicalOffset: offsetMatch ? Number.parseInt(offsetMatch[1], 10) : 0,
          baseCount,
          hasOffset,
          exactServerCount,
        };
      }
    } catch {
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

/**
 * Fetch and resolve the visitor count for a given course slug with resilient fallback.
 *
 * @param {string} slug
 * @returns {Promise<number | null>}
 */
async function fetchCourseVisitorCount(slug) {
  const known = KNOWN_COURSE_VISITORS[slug];
  let config = known?.abacusApi ? known : await fetchRepoVisitorConfig(slug);
  if (!config) config = known;
  if (!config) return null;

  if (config.abacusApi && config.abacusKey) {
    let countedKey = null;
    let shouldHit = false;
    try {
      countedKey = `aghili-labs:course-counted:${slug}:v1`;
      shouldHit = localStorage.getItem(countedKey) === null;
      if (shouldHit) localStorage.setItem(countedKey, new Date().toISOString());
    } catch {
      shouldHit = false;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const action = shouldHit ? "hit" : "get";
      const url = `${config.abacusApi}/${action}/${encodeURIComponent(config.abacusNamespace)}/${encodeURIComponent(config.abacusKey)}`;
      const res = await fetch(url, { cache: "no-store", signal: controller.signal });
      if (res.ok || (action === "get" && res.status === 404)) {
        const value =
          action === "get" && res.status === 404 ? 0 : Number((await res.json())?.value);
        if (Number.isInteger(value) && value >= 0) {
          const total = value + (config.historicalOffset || 0);
          return config.baseCount ? Math.max(config.baseCount, total) : total;
        }
      }
    } catch {
    } finally {
      clearTimeout(timer);
    }

    if (shouldHit && countedKey) {
      try {
        localStorage.removeItem(countedKey);
      } catch {}
    }

    const synced = await fetchSyncedCounter(config.abacusKey);
    if (synced !== null) {
      const syncedTotal = synced + (config.historicalOffset || 0);
      return config.baseCount ? Math.max(config.baseCount, syncedTotal) : syncedTotal;
    }
    return config.baseCount ?? null;
  }

  if (config.countApi) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(config.countApi, { signal: controller.signal });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.value === "number" && Number.isFinite(data.value) && data.value > 0) {
          const total = data.value + (config.historicalOffset || 0);
          if (config.exactServerCount) return total;
          return config.baseCount ? Math.max(config.baseCount, total) : total;
        }
      }
    } catch {
    } finally {
      clearTimeout(timer);
    }
  }

  if (config.badgeUrl) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(config.badgeUrl, {
        signal: controller.signal,
        headers: {
          Accept: "image/svg+xml, */*",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      if (res.ok) {
        const svg = await res.text();
        const parsed = parseCourseVisitorSvg(svg);
        if (parsed !== null && parsed > 0) {
          if (config.hasOffset && config.baseCount) {
            return Math.max(config.baseCount, config.baseCount + (parsed - 1));
          }
          return config.baseCount ? Math.max(config.baseCount, parsed) : parsed;
        }
      }
    } catch {
    } finally {
      clearTimeout(timer);
    }
  }

  return config.baseCount ?? null;
}

/** @type {Map<string, Promise<number | null>>} */
const courseVisitorsInFlight = new Map();
/** @type {Set<string>} */
const courseVisitorsUnavailable = new Set();

async function setupCourseVisitors() {
  const elements = Array.from(document.querySelectorAll("[data-course-visitors]"));
  if (elements.length === 0) return;

  let storage = {};
  try {
    const raw = localStorage.getItem(COURSE_VISITORS_STORAGE_KEY);
    if (raw) storage = JSON.parse(raw) || {};
  } catch {}

  const now = Date.now();
  const CACHE_TTL = 30 * 60 * 1000;
  const slugs = Array.from(
    new Set(elements.map((el) => el.getAttribute("data-course-visitors")).filter(Boolean))
  );

  await Promise.allSettled(
    slugs.map(async (slug) => {
      const cached = storage[slug];
      if (cached && typeof cached.count === "number" && Number.isFinite(cached.count) && cached.count > 0) {
        courseVisitorsCache[slug] = cached.count;
        updateCourseVisitorsUI(slug, cached.count);
        if (now - (cached.at || 0) < CACHE_TTL) return;
      }

      if (courseVisitorsUnavailable.has(slug)) return;

      let req = courseVisitorsInFlight.get(slug);
      if (!req) {
        req = fetchCourseVisitorCount(slug).finally(() => {
          courseVisitorsInFlight.delete(slug);
        });
        courseVisitorsInFlight.set(slug, req);
      }

      const count = await req;
      if (count !== null && Number.isFinite(count) && count > 0) {
        courseVisitorsCache[slug] = count;
        storage[slug] = { count, at: Date.now() };
        try {
          localStorage.setItem(COURSE_VISITORS_STORAGE_KEY, JSON.stringify(storage));
        } catch {}
        updateCourseVisitorsUI(slug, count);
      } else if (!KNOWN_COURSE_VISITORS[slug]) {
        courseVisitorsUnavailable.add(slug);
      }
    })
  );
}

function updateCourseVisitorsUI(slug, count) {
  const dict = I18N[currentLang] || I18N.fa;
  const formatted = formatCount(count);
  const targets = document.querySelectorAll(`[data-course-visitors="${slug}"]`);
  targets.forEach((el) => {
    const countEl = el.querySelector(".course-visitors-count");
    if (countEl) countEl.textContent = formatted;
    el.hidden = false;
    const tip = dict.courseVisitorsTooltip || dict.visitorsTitle || "Visitors";
    el.setAttribute("title", tip);
    el.setAttribute("aria-label", `${tip}: ${formatted}`);
  });
}

/* Toast, Donation Tabs, Clipboard Share & Avatar Fallback */

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-show");
  }, 2000);
}
showToast.timer = undefined;

function setupDonateTabs() {
  const switcher = document.querySelector(".donate-switcher");
  if (!switcher) return;

  switcher.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest(".donate-tab-btn");
    if (!btn) return;
    const panelKey = btn.dataset.donateTarget;
    if (!panelKey) return;

    switcher.querySelectorAll(".donate-tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".donate-panel").forEach((panel) => {
      const match = panel.id === `donate-panel-${panelKey}`;
      panel.classList.toggle("is-active", match);
      panel.hidden = !match;
    });
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}

  const previousFocus = document.activeElement;
  const input = document.createElement("input");
  input.value = text;
  input.readOnly = true;
  input.tabIndex = -1;
  input.style.position = "fixed";
  input.style.opacity = "0";
  try {
    document.body.appendChild(input);
    input.focus({ preventScroll: true });
    input.select();
    return document.execCommand("copy") === true;
  } catch {
    return false;
  } finally {
    input.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

function showManualCopy(url, button) {
  const card = button.closest(".course-card");
  if (!card) return;
  card.querySelector(".course-copy-fallback")?.remove();
  const dict = I18N[currentLang] || I18N.fa;

  const panel = document.createElement("div");
  panel.className = "course-copy-fallback";
  panel.setAttribute("role", "group");
  panel.setAttribute("aria-label", dict.courseLinkLabel);

  const label = document.createElement("label");
  label.textContent = dict.copyFailed;
  const input = document.createElement("input");
  input.type = "text";
  input.value = url;
  input.readOnly = true;
  input.dir = "ltr";
  input.addEventListener("click", () => input.select());
  label.appendChild(input);

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = dict.closeLabel;
  const dismiss = () => {
    panel.remove();
    button.focus({ preventScroll: true });
  };
  close.addEventListener("click", dismiss);
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dismiss();
    }
  });

  panel.appendChild(label);
  panel.appendChild(close);
  card.appendChild(panel);
  input.focus();
  input.select();
}

function setupShare() {
  const containers = [
    document.getElementById("course-root"),
    document.getElementById("ready-grid"),
  ].filter(Boolean);
  if (containers.length === 0) return;

  const onShareClick = async (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest(".course-share");
    if (!(btn instanceof HTMLButtonElement)) return;

    event.preventDefault();
    event.stopPropagation();

    const url = btn.getAttribute("data-course-url") || "";
    const title = btn.getAttribute("data-course-title") || "course";
    if (!url) return;

    const dict = I18N[currentLang] || I18N.fa;
    btn.classList.remove("is-copied");
    btn.setAttribute("aria-label", `${dict.shareLabel} ${title}`);

    if (!(await copyText(url))) {
      showToast(dict.copyFailed);
      showManualCopy(url, btn);
      return;
    }

    btn.closest(".course-card")?.querySelector(".course-copy-fallback")?.remove();
    btn.classList.add("is-copied");
    btn.setAttribute("aria-label", `${dict.copiedToast} (${title})`);
    showToast(dict.copiedToast);
    window.setTimeout(() => {
      btn.classList.remove("is-copied");
      btn.setAttribute("aria-label", `${dict.shareLabel} ${title}`);
    }, 1600);
  };

  containers.forEach((container) => {
    container.addEventListener("click", onShareClick);
  });
}

function setupAvatarFallback() {
  const avatar = document.getElementById("founder-avatar");
  if (!avatar) return;
  const applyFallback = () => {
    if (avatar.dataset.fallbackApplied) return;
    avatar.dataset.fallbackApplied = "1";
    avatar.src = "assets/brand/mark.png?v=20261031mark2";
  };
  avatar.addEventListener("error", applyFallback);
  if (avatar.complete && avatar.naturalWidth === 0) {
    applyFallback();
  }
  window.setTimeout(() => {
    if (!avatar.complete || avatar.naturalWidth === 0) {
      applyFallback();
    }
  }, 4500);
}

function setupTablistKeyboard() {
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const tab = target.closest('[role="tab"]');
    if (!tab) return;
    const tablist = tab.closest('[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]')).filter(
      (el) => !el.hidden && el.offsetParent !== null
    );
    if (tabs.length < 2) return;

    const idx = tabs.indexOf(tab);
    if (idx === -1) return;

    const isRtl = document.documentElement.dir === "rtl";
    const isVertical = window.getComputedStyle?.(tablist).flexDirection === "column";
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
    else if (isVertical && event.key === "ArrowDown") nextIdx = (idx + 1) % tabs.length;
    else if (isVertical && event.key === "ArrowUp") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = tabs.length - 1;
    else return;

    event.preventDefault();
    const nextTab = tabs[nextIdx];
    nextTab.focus();
    nextTab.click();
  });
}

const THEME_STORAGE_KEY = "aghili-labs:theme";

function getCurrentTheme() {
  return document.documentElement?.dataset?.theme === "dark" ? "dark" : "light";
}

function updateThemeButtonUI() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const dict = I18N[currentLang] || I18N.fa;
  const isDark = getCurrentTheme() === "dark";
  const ariaText = isDark ? dict.themeToLight : dict.themeToDark;
  const labelText = isDark ? dict.themeLabelLight : dict.themeLabelDark;
  btn.setAttribute("aria-pressed", isDark ? "true" : "false");
  btn.setAttribute("aria-label", ariaText);
  btn.setAttribute("title", ariaText);
  const label = document.getElementById("theme-toggle-label");
  if (label) label.textContent = labelText;
}

function applyTheme(theme, persist = false) {
  const normalized = theme === "dark" ? "dark" : "light";
  if (document.documentElement) {
    document.documentElement.dataset.theme = normalized;
  }
  const meta = document.getElementById("meta-theme-color");
  if (meta) {
    meta.setAttribute("content", normalized === "dark" ? "#17191D" : "#F1F2F0");
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {}
  }
  updateThemeButtonUI();
}

function setupTheme() {
  let initial = null;
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") initial = saved;
  } catch {}
  if (!initial) {
    initial =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }
  applyTheme(initial, false);

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event) => {
      try {
        if (localStorage.getItem(THEME_STORAGE_KEY)) return;
      } catch {}
      applyTheme(event.matches ? "dark" : "light", false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  }
}

function init() {
  setupTheme();
  setupSandbox();
  setupReadyTabs();
  setupLanguage();
  setupFilters();
  setupStatusFilter();
  setupSearch();
  setupNav();
  setupShare();
  setupDonateTabs();
  setupTablistKeyboard();
  setupAvatarFallback();
  setupVisitors();
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
