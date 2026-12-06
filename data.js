// プロジェクト一覧のデータ。新しいプロジェクトはこの配列に追加します。
const PROJECTS = [
  {
    id: "lentra",
    screenshots: [
      "assets/screenshots/lentra-ss-1.png",
      "assets/screenshots/lentra-ss-2.png",
      "assets/screenshots/lentra-ss-3.png",
      "assets/screenshots/lentra-ss-4.png",
      "assets/screenshots/lentra-ss-5.png",
      "assets/screenshots/lentra-ss-6.png",
    ],
    screenshotSizes: [[1974, 1146], [1974, 1345], [1974, 728], [1974, 1146], [1974, 1046], [1974, 542]],
    demoNote: {
      ja: "公開デモ・GitHubは変更前の構成です。勤務先では、サーバー環境に合わせて変更した構成を使用しています。",
      id: "Demo dan repository GitHub publik menggunakan konfigurasi sebelum perubahan. Versi yang digunakan di kantor telah disesuaikan dengan lingkungan server kantor.",
      en: "The public demo and GitHub repository use the original architecture. The version used at my workplace has been adapted to its server environment.",
    },
    caseStudy: {
      ja: [
        { title: "構成の変更", text: "当初はNext.js・Prisma・Tursoを使用して構築しましたが、勤務先のサーバー環境ではそのまま運用できなかったため、Next.jsの静的エクスポート、Firebase Authentication、Cloud Firestore、PHPエンドポイントを使用する構成に変更しました。" },
        { title: "制作背景・目的", text: "書籍の登録とラベル作成をExcelで手作業で行っており、新しい書籍を追加するたびに時間がかかっていました。この作業を効率化するため、Lentraの制作を始めました。" },
        { title: "主な機能", text: "ISBNの入力、または書籍のバーコードのスキャンにより、書籍情報を自動入力できます。各書籍のラベル印刷に加え、ラベル印刷用アプリケーションで利用できるCSV形式でのデータ出力にも対応しています。" },
        { title: "担当範囲", text: "職場で感じた課題をもとに、個人で企画・制作しました。画面デザイン、Firebaseの設定・接続を担当し、コードの実装にはAIを活用しました。" },
        { title: "導入後の変化", text: "現在、勤務先で社内の図書カタログ・貸出管理アプリケーションとして利用されています。書籍登録が以前より短時間で行えるようになり、ラベル作成もExcelでの手作業から、アプリの印刷・CSV出力機能を使った運用に移行しました。" },
      ],
      id: [
        { title: "Penyesuaian arsitektur", text: "Awalnya Lentra dibangun dengan Next.js, Prisma, dan Turso. Karena konfigurasi tersebut tidak dapat dijalankan langsung di server kantor, saya mengubahnya menjadi static export Next.js, Firebase Authentication, Cloud Firestore, dan endpoint PHP." },
        { title: "Latar belakang & tujuan", text: "Pendaftaran buku dan pembuatan label sebelumnya dilakukan secara manual di Excel, sehingga setiap penambahan buku baru memakan waktu. Saya mulai membuat Lentra untuk mempermudah proses tersebut." },
        { title: "Fitur utama", text: "Informasi buku terisi otomatis setelah ISBN diketik atau dibaca melalui pemindaian barcode buku. Aplikasi juga menyediakan cetak label untuk setiap buku dan ekspor data CSV yang dapat digunakan di aplikasi pencetak label." },
        { title: "Kontribusi", text: "Saya merencanakan dan mengerjakan proyek ini sendiri berdasarkan masalah yang saya temui di tempat kerja. Saya membuat desain antarmuka, menyiapkan dan menghubungkan Firebase, serta menggunakan bantuan AI untuk mengimplementasikan ide ke dalam kode." },
        { title: "Hasil penggunaan", text: "Lentra sudah digunakan di tempat kerja sebagai katalog dan aplikasi pengelolaan peminjaman buku. Pendaftaran buku menjadi lebih cepat, dan pembuatan label telah beralih dari proses manual di Excel ke fitur cetak dan ekspor CSV aplikasi." },
      ],
      en: [
        { title: "Architecture changes", text: "Lentra was initially built with Next.js, Prisma, and Turso. Since that setup could not run directly on the workplace server, I changed the architecture to use Next.js static export, Firebase Authentication, Cloud Firestore, and PHP endpoints." },
        { title: "Background & purpose", text: "Book registration and label preparation were previously done manually in Excel, making each new addition time-consuming. I started building Lentra to make this workflow easier." },
        { title: "Key features", text: "Book information is filled in automatically when an ISBN is entered or read by scanning the book's barcode. The application also supports label printing for individual books and CSV exports for use in label-printing software." },
        { title: "My contribution", text: "I planned and developed this project on my own in response to a problem I encountered at work. I designed the interface, configured and connected Firebase, and used AI assistance to turn my ideas into code." },
        { title: "Results in use", text: "Lentra is now used at my workplace as a book catalogue and lending-management application. Book registration is faster, and label preparation has moved from manual work in Excel to the application's printing and CSV export features." },
      ],
    },
    title: "Lentra",
    category: "社内ツール",
    tagline:
      "QRコードによるアクセスと貸出管理に対応した社内図書館管理システム。",
    description:
      "QRコードアクセス、貸出状況の追跡、管理者パネルを備えた社内向けの図書カタログ・貸出管理アプリです。はじめはNext.js・Prisma・LibSQL/Tursoで構築し、PrismaやNode.jsランタイムを利用できない本番サーバーの制約に合わせ、Next.jsの静的エクスポート、Firebase Authentication、Cloud Firestore、PHPエンドポイントの構成へ移行しました。",
    tags: ["Next.js", "Firebase", "PHP", "TypeScript"],
    thumbnail: "assets/thumbnails/placeholder-auc-books.png",
    status: null,
    liveUrl: "https://book-management-sandy.vercel.app/",
    githubUrl: "https://github.com/ifa-pdn/book-management",
    translations: {
      ja: {
        category: "社内ツール",
        tagline: "QRコードによるアクセスと貸出管理に対応した社内図書館管理システム。",
        description: "QRコードアクセス、貸出状況の追跡、管理者パネルを備えた社内向けの図書カタログ・貸出管理アプリです。はじめはNext.js・Prisma・LibSQL/Tursoで構築し、PrismaやNode.jsランタイムを利用できない本番サーバーの制約に合わせ、Next.jsの静的エクスポート、Firebase Authentication、Cloud Firestore、PHPエンドポイントの構成へ移行しました。",
      },
      id: {
        category: "Alat internal",
        tagline: "Sistem katalog dan peminjaman perpustakaan internal dengan akses kode QR.",
        description: "Aplikasi katalog dan peminjaman perpustakaan internal dengan akses kode QR, pelacakan status pinjaman, dan panel admin. Awalnya dibangun dengan Next.js, Prisma, dan LibSQL/Turso, lalu dialihkan ke static export Next.js, Firebase Authentication, Cloud Firestore, dan endpoint PHP agar sesuai dengan batasan server produksi.",
      },
      en: {
        category: "Internal tool",
        tagline: "An internal library catalogue and lending system with QR-code access.",
        description: "An internal library catalogue and lending application with QR-code access, loan tracking, and an admin panel. It was first built with Next.js, Prisma, and LibSQL/Turso, then migrated to Next.js static export, Firebase Authentication, Cloud Firestore, and PHP endpoints to fit the production server constraints.",
      },
    },
  },
  {
    id: "lumina-secure",
    screenshots: [
      "assets/screenshots/lumina-ss-1.png",
      "assets/screenshots/lumina-ss-2-1.png",
      "assets/screenshots/lumina-ss-2-2.png",
      "assets/screenshots/lumina-ss-3.png",
      "assets/screenshots/lumina-ss-4.png",
      "assets/screenshots/lumina-ss-5.png",
      "assets/screenshots/lumina-ss-6-1.png",
      "assets/screenshots/lumina-ss-6-2.png",
    ],
    screenshotSizes: [[2880, 1665], [940, 1651], [1900, 1650], [2326, 1650], [2292, 1650], [2880, 1954], [1900, 1650], [940, 1651]],
    screenshotRows: [[0], [1, 2], [3], [4], [5], [6, 7]],
    title: "Lumina Secure",
    category: "自主制作・採用サイト",
    tagline: "公開募集を題材に、企画からデザイン・実装まで取り組んだ採用サイト。",
    description: "サイバーセキュリティ企業の採用サイト制作依頼を題材にした個人制作です。求職者に必要な情報と応募までの導線を整理し、サイト全体を設計したうえで、ホームページをデザイン・実装しました。",
    tags: ["HTML", "CSS", "JavaScript"],
    thumbnail: "assets/thumbnails/lumina-secure.png",
    status: null,
    liveUrl: "https://ifa-pdn.github.io/lumina-secure/",
    githubUrl: "https://github.com/ifa-pdn/lumina-secure",
    caseStudy: {
      ja: [
        { title: "制作背景・目的", text: "授業で扱った公開募集の制作依頼を題材に、アシスタント講師として自身も個人制作に取り組みました。求職者が会社の特徴、仕事内容、働く環境を理解し、応募を検討できる採用サイトを目指しました。依頼元から受注した案件ではなく、架空のブランドを用いた自主制作です。" },
        { title: "企画・設計", text: "依頼内容と課題の概要をもとに、想定する求職者や必要な情報、応募までの導線を整理しました。サイトマップでサイト全体の構成を検討し、ホームページのコンテンツ計画で各セクションの役割と掲載順を定めました。" },
        { title: "デザイン・実装", text: "設計をもとにホームページのデスクトップ版とスマートフォン版をデザインし、HTML・CSS・JavaScriptで実装しました。会社、仕事、人、働く環境、募集情報を順に伝え、求職者が情報を探しやすい構成を意識しました。" },
        { title: "担当範囲", text: "公開情報の調査、要件整理、サイトマップ・コンテンツの設計、画面デザイン、ホームページの実装を個人で担当しました。" },
      ],
      id: [
        { title: "Latar belakang & tujuan", text: "Saya mengerjakan proyek pribadi ini sebagai asisten pengajar, menggunakan brief terbuka yang juga menjadi bahan tugas kelas. Tujuannya adalah membuat situs rekrutmen yang membantu kandidat memahami perusahaan, pekerjaan, dan lingkungan kerja sebelum mempertimbangkan lamaran. Ini bukan proyek yang dipesan oleh pihak pemberi brief; LUMINA SECURE adalah identitas fiktif." },
        { title: "Perencanaan", text: "Saya menelaah brief dan ringkasan tugas, lalu merumuskan calon pengguna, informasi yang mereka butuhkan, dan alur menuju lamaran. Saya menyusun sitemap untuk keseluruhan situs serta rencana konten Home untuk menentukan fungsi dan urutan setiap bagian." },
        { title: "Desain & implementasi", text: "Berdasarkan perencanaan tersebut, saya mendesain halaman Home untuk desktop dan smartphone, lalu mengimplementasikannya dengan HTML, CSS, dan JavaScript. Susunan konten memperkenalkan perusahaan, pekerjaan, orang-orang, lingkungan kerja, dan informasi lowongan secara bertahap." },
        { title: "Kontribusi", text: "Saya menangani riset informasi publik, perumusan kebutuhan, sitemap, perencanaan konten, desain antarmuka, dan implementasi halaman Home sebagai proyek pribadi." },
      ],
      en: [
        { title: "Background & purpose", text: "As a teaching assistant, I took on a personal project based on an open recruitment-site brief also used in class. The goal was to help candidates understand the company, roles, and working environment before considering an application. This was not a commissioned project for the brief's client; LUMINA SECURE is a fictional identity." },
        { title: "Planning", text: "I reviewed the brief and assignment summary, then identified the intended candidates, the information they would need, and the path towards applying. I planned the overall sitemap and the Home page content to define the role and order of each section." },
        { title: "Design & implementation", text: "I designed desktop and mobile versions of the Home page and implemented it with HTML, CSS, and JavaScript. The content introduces the company, work, people, culture, and job information in a clear sequence." },
        { title: "My contribution", text: "I handled public-information research, requirements, sitemap and content planning, interface design, and Home page implementation as a personal project." },
      ],
    },
    translations: {
      ja: {
        category: "自主制作・採用サイト",
        tagline: "公開募集を題材に、企画からデザイン・実装まで取り組んだ採用サイト。",
        description: "サイバーセキュリティ企業の採用サイト制作依頼を題材にした個人制作です。求職者に必要な情報と応募までの導線を整理し、サイト全体を設計したうえで、ホームページをデザイン・実装しました。",
      },
      id: {
        category: "Proyek pribadi · Situs rekrutmen",
        tagline: "Situs rekrutmen yang saya kerjakan dari perencanaan hingga desain dan implementasi.",
        description: "Proyek pribadi berdasarkan brief terbuka untuk situs rekrutmen perusahaan keamanan siber. Saya merencanakan struktur keseluruhan situs dan alur menuju lamaran, lalu mendesain serta mengimplementasikan halaman Home.",
      },
      en: {
        category: "Personal project · Recruitment site",
        tagline: "A recruitment site developed from planning through design and implementation.",
        description: "A personal project based on an open brief for a cybersecurity company's recruitment site. I planned the overall site structure and application journey, then designed and implemented the Home page.",
      },
    },
  },
  {
    id: "hannah-female-life-coach",
    screenshots: [
      "assets/screenshots/hannah-ss-1.png",
      "assets/screenshots/hannah-ss-2.png",
      "assets/screenshots/hannah-ss-3.png",
      "assets/screenshots/hannah-ss-4.png",
      "assets/screenshots/hannah-ss-5-1.png",
      "assets/screenshots/hannah-ss-5-2.png",
      "assets/screenshots/hannah-ss-6-1.png",
      "assets/screenshots/hannah-ss-6-2.png",
      "assets/screenshots/hannah-ss-7.png",
    ],
    screenshotSizes: [[2880, 1665], [2880, 1610], [2326, 1268], [2292, 1254], [1900, 1448], [940, 1448], [940, 1608], [1900, 1608], [2880, 1260]],
    screenshotRows: [[0], [1], [2], [3], [4, 5], [6, 7], [8]],
    designSource: {
      name: "Hannah — TemplatesJungle",
      url: "https://templatesjungle.com/downloads/hannah-figma/",
      labels: { ja: "デザイン出典", id: "Sumber desain", en: "Design source" },
    },
    caseStudy: {
      ja: [
        { title: "制作概要", text: "TemplatesJungleのFigmaテンプレートをもとに、個人練習として制作した女性向けライフコーチのランディングページです。モバイル・タブレット・デスクトップに対応し、英語・日本語の表示切り替えを備えています。" },
        { title: "担当範囲", text: "HTML・SCSSによるページ構築、レスポンシブ対応、JavaScriptによるインタラクションの実装を担当しました。スライダーにはSwiper.jsを使用し、Git・GitHubでのバージョン管理とGitHub Pagesへの公開も行いました。画面デザインには既存のFigmaテンプレートを使用しています。" },
      ],
      id: [
        { title: "Gambaran proyek", text: "Landing page untuk layanan life coach bagi perempuan, dibuat sebagai latihan pribadi berdasarkan template Figma dari TemplatesJungle. Halaman ini mendukung tampilan mobile, tablet, dan desktop, serta pergantian bahasa Inggris dan Jepang." },
        { title: "Kontribusi", text: "Saya menangani pembangunan halaman menggunakan HTML dan SCSS, penyesuaian responsif, serta implementasi interaksi dengan JavaScript. Saya menggunakan Swiper.js untuk slider, Git dan GitHub untuk pengelolaan versi, serta memublikasikan website melalui GitHub Pages. Desain antarmuka menggunakan template Figma yang sudah tersedia." },
      ],
      en: [
        { title: "Project overview", text: "A landing page for a life-coaching service for women, built as a personal practice project using a Figma template from TemplatesJungle. It supports mobile, tablet, and desktop layouts, with English and Japanese language switching." },
        { title: "My contribution", text: "I handled page construction with HTML and SCSS, responsive layouts, and JavaScript interactions. I used Swiper.js for the slider, managed version control with Git and GitHub, and published the website through GitHub Pages. The interface design is based on an existing Figma template." },
      ],
    },
    title: "Hannah Female Life Coach",
    category: "個人開発",
    tagline: "レスポンシブ対応のバイリンガル・ランディングページ。",
    description:
      "HTML、SCSS、JavaScriptで構築したレスポンシブ対応のバイリンガル・ランディングページです。",
    tags: ["HTML", "SCSS", "JavaScript"],
    thumbnail: "assets/thumbnails/placeholder-landing-page.png",
    status: null,
    liveUrl: "https://ifa-pdn.github.io/hannah-female-life-coach/",
    githubUrl: "https://github.com/ifa-pdn/hannah-female-life-coach",
    translations: {
      ja: {
        category: "個人開発",
        tagline: "レスポンシブ対応のバイリンガル・ランディングページ。",
        description: "HTML、SCSS、JavaScriptで構築したレスポンシブ対応のバイリンガル・ランディングページです。",
      },
      id: {
        category: "Proyek pribadi",
        tagline: "Landing page bilingual yang responsif.",
        description: "Landing page bilingual dan responsif yang dibangun dengan HTML, SCSS, dan JavaScript.",
      },
      en: {
        category: "Personal project",
        tagline: "A responsive bilingual landing page.",
        description: "A responsive bilingual landing page built with HTML, SCSS, and JavaScript.",
      },
    },
  },
  {
    id: "webbox",
    screenshots: [
      "assets/screenshots/webbox-ss-1.png",
      "assets/screenshots/webbox-ss-2.png",
      "assets/screenshots/webbox-ss-3-1.png",
      "assets/screenshots/webbox-ss-3-2.png",
      "assets/screenshots/webbox-ss-4-1.png",
      "assets/screenshots/webbox-ss-4-2.png",
      "assets/screenshots/webbox-ss-5.png",
      "assets/screenshots/webbox-ss-6.png",
      "assets/screenshots/webbox-ss-7.png",
    ],
    screenshotSizes: [[2880, 1698], [2880, 1614], [1411, 1255], [1410, 1255], [848, 1534], [1894, 1534], [2880, 1614], [2880, 1808], [2880, 1360]],
    screenshotRows: [[0], [1], [2, 3], [4, 5], [6], [7], [8]],
    title: "Webbox",
    category: "個人開発",
    tagline:
      "15〜25名の授業向け、リアルタイムプレビュー付きライブコーディングエディタ。",
    description:
      "講師による解説と受講者のHTML・CSS・JavaScriptライブコーディングを、リアルタイムプレビューで支援する学習プラットフォームです。PDF、ZIP、画像の教材共有にも対応予定です。職業訓練の講師アシスタントとしての経験から着想を得ました。",
    tags: ["JavaScript", "PHP", "SQLite"],
    thumbnail: "assets/thumbnails/placeholder-media-belajar.png",
    status: "preparing-trial",
    liveUrl: "",
    githubUrl: "",
    caseStudy: {
      ja: [
        { title: "制作背景・目的", text: "職業訓練の講師アシスタントとしての経験をもとに、Web開発の授業を支援する個人プロジェクトとして制作しました。15〜25名程度のクラスを想定し、講師の解説と受講者によるHTML・CSS・JavaScriptの実習を、ライブコーディングとリアルタイムプレビューで支えることを目指しています。" },
        { title: "担当範囲", text: "授業での利用場面をもとに機能を検討し、学習プラットフォームの制作に取り組みました。HTML・CSS・JavaScriptを記述して結果を確認できるエディタとプレビューを中心に、JavaScript・PHP・SQLiteを用いて構築しています。" },
        { title: "現在の状況・今後の検証", text: "現在はトライアル準備中です。実際の利用環境に近い条件で試す機会を待っており、その結果を確認したうえで実際の授業への導入を検討します。授業での使いやすさや運用面の効果は、今後の試験を通じて検証する予定です。" },
      ],
      id: [
        { title: "Latar belakang & tujuan", text: "Saya membuat Webbox sebagai proyek pribadi berdasarkan pengalaman sebagai asisten pengajar pelatihan vokasi. Dengan membayangkan kelas berisi sekitar 15–25 peserta, saya ingin mendukung penjelasan instruktur dan praktik HTML, CSS, serta JavaScript melalui live coding dan preview real-time." },
        { title: "Kontribusi", text: "Saya mempertimbangkan kebutuhan fitur berdasarkan situasi penggunaan di kelas dan mengembangkan platform pembelajaran ini. Aplikasi dibangun menggunakan JavaScript, PHP, dan SQLite, dengan editor dan preview untuk menulis serta memeriksa hasil HTML, CSS, dan JavaScript sebagai bagian utamanya." },
        { title: "Tahap saat ini & rencana uji coba", text: "Webbox saat ini berada pada tahap persiapan uji coba. Saya menunggu kesempatan untuk mencobanya dalam kondisi yang mendekati lingkungan penggunaan sebenarnya, lalu meninjau hasilnya sebelum mempertimbangkan penerapan di kelas. Kemudahan penggunaan dan dampaknya terhadap kegiatan kelas masih akan diperiksa melalui uji coba tersebut." },
      ],
      en: [
        { title: "Background & purpose", text: "I created Webbox as a personal project inspired by my experience as a vocational-training teaching assistant. Designed with classes of around 15–25 learners in mind, it aims to support instructor explanations and hands-on HTML, CSS, and JavaScript practice through live coding and real-time previews." },
        { title: "My contribution", text: "I considered feature requirements based on classroom use and developed the learning platform. Built with JavaScript, PHP, and SQLite, it centres on an editor and preview for writing HTML, CSS, and JavaScript and checking the results." },
        { title: "Current stage & planned trial", text: "Webbox is currently preparing for a trial. I am waiting for an opportunity to test it under conditions close to the intended environment, then review the results before considering classroom deployment. Its classroom usability and operational benefits remain to be evaluated through that trial." },
      ],
    },
    translations: {
      ja: {
        category: "個人開発",
        tagline: "15〜25名の授業向け、リアルタイムプレビュー付きライブコーディングエディタ。",
        description: "講師による解説と受講者のHTML・CSS・JavaScriptライブコーディングを、リアルタイムプレビューで支援する学習プラットフォームです。PDF、ZIP、画像の教材共有にも対応予定です。職業訓練の講師アシスタントとしての経験から着想を得ました。",
      },
      id: {
        category: "Proyek pribadi",
        tagline: "Editor live coding dengan preview real-time untuk kelas berisi 15–25 peserta.",
        description: "Platform pembelajaran yang mendukung penjelasan instruktur dan live coding HTML, CSS, serta JavaScript peserta melalui preview real-time. Direncanakan mendukung berbagi materi PDF, ZIP, dan gambar. Terinspirasi dari pengalaman sebagai asisten pelatihan vokasi.",
      },
      en: {
        category: "Personal project",
        tagline: "A live-coding editor with real-time previews for classes of 15–25 learners.",
        description: "A learning platform that supports instructor explanations and learners' HTML, CSS, and JavaScript live coding through real-time previews. PDF, ZIP, and image material sharing are planned. Inspired by experience as a vocational-training assistant.",
      },
    },
  },
  {
    id: "split-app",
    screenshots: [
      "assets/screenshots/split-ss-1.png",
      "assets/screenshots/split-ss-2.png",
    ],
    title: "Split App",
    category: "個人開発・日常利用",
    tagline: "共有の支出を記録し、割り勘と精算を管理するアプリ。",
    description: "同居人やパートナー、旅行グループ向けの支出記録・割り勘アプリです。ノートごとに支出をまとめ、各自の支払額から均等割りの精算額を計算します。日常の支出記録と月末の精算に、実際に使い続けています。",
    tags: ["HTML", "CSS", "JavaScript", "Firebase Authentication", "Realtime Database", "PWA"],
    thumbnail: "assets/thumbnails/patungan-app.png",
    screenshotSizes: [[2880, 1808], [2880, 1962]],
    status: null,
    liveUrl: "https://ifa-pdn.github.io/split-app/",
    githubUrl: "https://github.com/ifa-pdn/split-app",
    demoNote: {
      ja: "公開デモはサンプルデータとlocalStorageを使用します。実際に使用している非公開のFirebase版とは分離されています。",
      id: "Demo publik menggunakan data contoh dan localStorage, terpisah dari versi pribadi berbasis Firebase yang dipakai sehari-hari.",
      en: "The public demo uses sample data and localStorage, separate from the private Firebase version used day to day.",
    },
    caseStudy: {
      ja: [
        { title: "制作背景・目的", text: "共有の支出をメモやチャットに頼らず記録し、月末の精算を管理するために制作しました。食費や日用品などを日常的に記録し、実際の利用から袋代・税金の別入力や精算の支払い済み管理といった機能を取り入れています。" },
        { title: "主な機能", text: "月別・旅行別などの支出ノート、カテゴリー別集計、均等割りの精算、支払い済み管理、集計結果の画像保存に対応しています。インドネシア語・英語・日本語のUI切り替えと、PWAとしてのインストールにも対応しています。" },
        { title: "実装のポイント", text: "フレームワークを使わずJavaScriptで実装し、Firebase Authenticationによる認証とRealtime Databaseによるデータ同期を組み合わせています。Service Workerはアプリ本体をキャッシュし、支出データはデータベースから取得します。公開デモにはlocalStorageを使う別のデータ層を用意し、実際の支出データに触れずに操作を試せる構成にしています。" },
        { title: "利用状況・今後の改善", text: "共有の支出記録と月末の精算に日常的に使用しています。今後は、精算の支払い済みステータスを受取人の確認に基づいて変更できるよう、利用者の識別方法と併せて改善を検討しています。" },
      ],
      id: [
        { title: "Latar belakang & tujuan", text: "Saya membuat aplikasi ini untuk mencatat pengeluaran bersama dan mengelola pelunasan akhir bulan tanpa bergantung pada catatan atau percakapan chat. Pemakaian sehari-hari untuk belanja dan kebutuhan bersama melahirkan fitur seperti pencatatan biaya kantong dan pajak secara terpisah serta penandaan pelunasan." },
        { title: "Fitur utama", text: "Mendukung buku pengeluaran per bulan atau perjalanan, ringkasan per kategori, perhitungan bagi rata, status pelunasan, dan penyimpanan ringkasan sebagai gambar. Antarmuka tersedia dalam bahasa Indonesia, Inggris, dan Jepang, serta dapat diinstal sebagai PWA." },
        { title: "Poin implementasi", text: "Aplikasi menggunakan Vanilla JavaScript, Firebase Authentication untuk autentikasi, dan Realtime Database untuk sinkronisasi data. Service Worker menyimpan cache kerangka aplikasi, sedangkan data pengeluaran diambil dari database. Demo publik menggunakan lapisan data terpisah berbasis localStorage agar pengunjung dapat mencoba aplikasi tanpa menyentuh data pengeluaran sebenarnya." },
        { title: "Penggunaan & rencana perbaikan", text: "Aplikasi dipakai sehari-hari untuk mencatat pengeluaran bersama dan menyelesaikan saldo pada akhir bulan. Perbaikan yang direncanakan adalah membatasi perubahan status pelunasan berdasarkan konfirmasi penerima, disertai cara untuk mengidentifikasi pengguna yang melakukan tindakan tersebut." },
      ],
      en: [
        { title: "Background & purpose", text: "I built the app to record shared expenses and manage month-end settlement without relying on notes or chat threads. Daily use for groceries and other shared costs led to features such as separate bag-fee and tax fields and the ability to mark settlements as paid." },
        { title: "Key features", text: "The app supports separate expense books for months or trips, category summaries, equal-split calculations, settlement status, and exporting summaries as images. The interface is available in Indonesian, English, and Japanese, and the app can be installed as a PWA." },
        { title: "Implementation highlights", text: "The app uses Vanilla JavaScript, Firebase Authentication for sign-in, and Realtime Database for data synchronisation. A service worker caches the app shell while expense data is fetched from the database. The public demo uses a separate localStorage data layer so visitors can try the app without accessing real expense records." },
        { title: "Usage & planned improvements", text: "The app is used daily to record shared expenses and settle balances at the end of each month. A planned improvement is to require recipient confirmation before changing a settlement to paid, together with a way to identify the person performing the action." },
      ],
    },
    translations: {
      ja: {
        category: "個人開発・日常利用",
        tagline: "共有の支出を記録し、割り勘と精算を管理するアプリ。",
        description: "同居人やパートナー、旅行グループ向けの支出記録・割り勘アプリです。ノートごとに支出をまとめ、各自の支払額から均等割りの精算額を計算します。日常の支出記録と月末の精算に、実際に使い続けています。",
      },
      id: {
        category: "Proyek pribadi · Digunakan sehari-hari",
        tagline: "Aplikasi pencatat pengeluaran bersama dengan perhitungan bagi rata dan pelunasan.",
        description: "Aplikasi untuk mencatat dan membagi pengeluaran teman serumah, pasangan, atau grup perjalanan. Pengeluaran dikelompokkan dalam buku, lalu saldo pelunasan dihitung dari pembayaran masing-masing orang. Saya menggunakannya sehari-hari untuk mencatat pengeluaran bersama dan melakukan pelunasan pada akhir bulan.",
      },
      en: {
        category: "Personal project · In daily use",
        tagline: "A shared expense tracker with equal splitting and settlement management.",
        description: "An expense-tracking and bill-splitting app for housemates, partners, or travel groups. Expenses are organised into books, with settlement balances calculated from each person's payments. I use it daily to record shared expenses and settle balances at the end of each month.",
      },
    },
  },
  {
    id: "webdev-companion",
    title: "Webdev Companion",
    category: "個人開発",
    tagline: "Web開発の作業プロセスを支えるAI活用ワークフロープランナー。",
    description:
      "クライアントへのヒアリングからデプロイまでを9つのステップで整理するワークフロープランナーです。各ステップでAIプロンプトを自動生成し、進捗を自動保存します。インドネシア語・英語・日本語に対応しています。",
    tags: ["Vue 3", "TypeScript", "Tailwind CSS", "Vite"],
    thumbnail: "assets/thumbnails/placeholder-webdev-companion.png",
    status: "in-progress",
    liveUrl: "",
    githubUrl: "",
    translations: {
      ja: {
        category: "個人開発",
        tagline: "Web開発の作業プロセスを支えるAI活用ワークフロープランナー。",
        description: "クライアントへのヒアリングからデプロイまでを9つのステップで整理するワークフロープランナーです。各ステップでAIプロンプトを自動生成し、進捗を自動保存します。インドネシア語・英語・日本語に対応しています。",
      },
      id: {
        category: "Proyek pribadi",
        tagline: "Perencana alur kerja berbantuan AI untuk proses pengembangan web.",
        description: "Perencana alur kerja yang mengatur proses dari wawancara klien hingga deployment dalam sembilan tahap. Aplikasi membuat prompt AI pada setiap tahap dan menyimpan progres secara otomatis. Tersedia dalam bahasa Indonesia, Inggris, dan Jepang.",
      },
      en: {
        category: "Personal project",
        tagline: "An AI-assisted workflow planner for the web development process.",
        description: "A workflow planner that organises nine steps from client discovery through deployment. It generates AI prompts at every step and saves progress automatically. Available in Indonesian, English, and Japanese.",
      },
    },
  },
  {
    id: "todo-app",
    screenshots: [
      "assets/screenshots/todo-ss-1.png",
      "assets/screenshots/todo-ss-2.png",
    ],
    screenshotSizes: [[2880, 1796], [2880, 1808]],
    caseStudy: {
      ja: [
        { title: "制作概要", text: "HTML・SCSS・Vanilla JavaScriptで制作したTodoリストアプリです。タスクの追加・編集・削除、完了状態の切り替え、フィルタリング、並び替えに対応しています。JavaScriptの基礎、DOM操作、フレームワークを使わない状態管理を学ぶことを目的に制作しました。" },
        { title: "担当範囲", text: "画面デザイン、HTML・SCSSによるレイアウト、JavaScriptによるタスク管理ロジックとDOM操作を担当しました。コードは自身で記述し、不具合の原因調査や修正方法の検討にAIを活用しました。並び替え機能にはSortableJSを使用しています。" },
        { title: "実装のポイント", text: "タスク一覧と選択中のフィルターを状態として管理し、変更時にlocalStorageへの保存と画面の再描画を行う構成です。再読み込み後もタスク、フィルター、並び順が維持されます。ドラッグ＆ドロップによる並び替えにはSortableJSを使用しています。" },
      ],
      id: [
        { title: "Gambaran proyek", text: "Aplikasi daftar tugas yang dibuat dengan HTML, SCSS, dan Vanilla JavaScript. Mendukung penambahan, pengeditan, penghapusan, perubahan status selesai, filter, dan pengurutan tugas. Proyek ini dibuat untuk mempelajari dasar JavaScript, manipulasi DOM, dan pengelolaan state tanpa framework." },
        { title: "Kontribusi", text: "Saya mengerjakan desain antarmuka, layout dengan HTML dan SCSS, serta logika pengelolaan tugas dan manipulasi DOM menggunakan JavaScript. Kode saya tulis sendiri, dengan bantuan AI untuk mencari penyebab bug dan mempertimbangkan perbaikannya. Fitur pengurutan menggunakan SortableJS." },
        { title: "Poin implementasi", text: "Daftar tugas dan filter yang dipilih dikelola sebagai state. Setiap perubahan disimpan ke localStorage dan diikuti penggambaran ulang tampilan. Tugas, filter, dan urutannya tetap tersimpan setelah halaman dimuat ulang. Pengurutan melalui drag-and-drop menggunakan SortableJS." },
      ],
      en: [
        { title: "Project overview", text: "A to-do list application built with HTML, SCSS, and Vanilla JavaScript. It supports adding, editing, deleting, completing, filtering, and reordering tasks. I built it to practise JavaScript fundamentals, DOM manipulation, and state management without a framework." },
        { title: "My contribution", text: "I created the interface design, HTML and SCSS layouts, and JavaScript task-management logic and DOM interactions. I wrote the code myself, using AI assistance to investigate bugs and consider fixes. Task reordering uses SortableJS." },
        { title: "Implementation highlights", text: "The task list and selected filter are managed as state. Each change is saved to localStorage and followed by a UI re-render. Tasks, the selected filter, and task order persist after a page reload. Drag-and-drop reordering is implemented with SortableJS." },
      ],
    },
    title: "Todo App",
    category: "個人開発",
    tagline: "ドラッグ＆ドロップとlocalStorageを備えたToDoアプリ。",
    description:
      "ドラッグ＆ドロップとlocalStorageへの自動保存に対応したVanilla JavaScript製のToDoアプリです。",
    tags: ["HTML", "SCSS", "JavaScript", "SortableJS"],
    thumbnail: "assets/thumbnails/placeholder-todo-app.png",
    status: null,
    liveUrl: "https://ifa-pdn.github.io/Todo-App-Vanilla-JavaScript/",
    githubUrl: "https://github.com/ifa-pdn/Todo-App-Vanilla-JavaScript",
    translations: {
      ja: {
        category: "個人開発",
        tagline: "ドラッグ＆ドロップとlocalStorageを備えたToDoアプリ。",
        description: "ドラッグ＆ドロップとlocalStorageへの自動保存に対応したVanilla JavaScript製のToDoアプリです。",
      },
      id: {
        category: "Proyek pribadi",
        tagline: "Aplikasi to-do dengan drag-and-drop dan localStorage.",
        description: "Aplikasi to-do berbasis Vanilla JavaScript yang mendukung drag-and-drop serta penyimpanan otomatis ke localStorage.",
      },
      en: {
        category: "Personal project",
        tagline: "A to-do app with drag-and-drop and localStorage.",
        description: "A Vanilla JavaScript to-do app with drag-and-drop and automatic saving to localStorage.",
      },
    },
  },
  {
    id: "weather-app",
    screenshotSizes: [[2880, 1962]],
    caseStudy: {
      ja: [
        { title: "制作概要", text: "都市と国を指定して、現在の天気と予報を確認できるモバイルファーストの天気アプリです。OpenWeather APIと連携し、気温・湿度・風速、3時間ごとの予報、日別予報を表示します。REST APIの利用やJavaScriptの非同期処理を学ぶことを目的に制作しました。" },
        { title: "担当範囲", text: "画面デザインからフロントエンド、Expressによるバックエンドまで、個人で制作しました。コードは自身で記述し、意図どおりに動作しない箇所の原因調査や修正方法の検討にAIを活用しました。" },
        { title: "実装のポイント", text: "Expressサーバーを介してOpenWeather APIにアクセスし、APIキーはサーバーの環境変数で管理しています。都市候補の検索にはデバウンス処理を取り入れ、入力のたびにリクエストが発生しないようにしました。予報データは日付ごとにまとめ、最高・最低気温と、最頻値に基づく代表的な天気を表示します。天気に応じた背景や昼夜に対応したアイコンを切り替え、選択した都市・国はlocalStorageに保存します。" },
      ],
      id: [
        { title: "Gambaran proyek", text: "Aplikasi cuaca mobile-first untuk melihat cuaca saat ini dan prakiraan berdasarkan kota serta negara yang dipilih. Aplikasi terhubung dengan OpenWeather API untuk menampilkan suhu, kelembapan, kecepatan angin, prakiraan setiap tiga jam, dan prakiraan harian. Proyek ini dibuat untuk mempelajari penggunaan REST API dan proses asynchronous dalam JavaScript." },
        { title: "Kontribusi", text: "Saya mengerjakan proyek ini sendiri, mulai dari desain antarmuka, frontend, hingga backend menggunakan Express. Seluruh kode saya tulis sendiri, dengan bantuan AI untuk mencari penyebab masalah dan mempertimbangkan perbaikan ketika kode tidak berjalan sesuai harapan." },
        { title: "Poin implementasi", text: "Aplikasi mengakses OpenWeather API melalui server Express, dengan API key disimpan dalam environment variable server. Pencarian kandidat kota menggunakan debounce agar permintaan tidak dikirim pada setiap ketukan keyboard. Data prakiraan dikelompokkan per tanggal untuk menampilkan suhu tertinggi dan terendah, serta kondisi cuaca yang paling sering muncul sebagai cuaca perwakilan. Latar berubah mengikuti cuaca, ikon menyesuaikan siang dan malam, dan pilihan kota serta negara disimpan di localStorage." },
      ],
      en: [
        { title: "Project overview", text: "A mobile-first weather application showing current conditions and forecasts for a selected city and country. It connects to the OpenWeather API to display temperature, humidity, wind speed, three-hourly forecasts, and daily forecasts. I built it to practise using REST APIs and asynchronous JavaScript." },
        { title: "My contribution", text: "I built the project independently, from interface design and frontend implementation to the Express backend. I wrote all the code myself, using AI assistance to investigate issues and consider fixes when the code did not behave as expected." },
        { title: "Implementation highlights", text: "The application accesses the OpenWeather API through an Express server, with the API key stored in a server environment variable. City suggestions use debouncing to avoid sending a request on every keystroke. Forecast data is grouped by date to show daily high and low temperatures, with the most frequent weather condition used as the representative forecast. Backgrounds change with the weather, icons reflect day and night, and the selected city and country are saved in localStorage." },
      ],
    },
    title: "Weather App",
    category: "個人開発",
    tagline: "リアルタイムデータを利用したモバイルファーストの天気アプリ。",
    description:
      "公開APIからリアルタイムの気象データと天気予報を取得するモバイルファーストの天気アプリです。",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "REST API"],
    thumbnail: "assets/screenshots/weather-ss-1.png",
    status: null,
    liveUrl: "https://weather-app-wlrf.onrender.com/",
    githubUrl: "https://github.com/ifa-pdn/Weather-App",
    translations: {
      ja: {
        category: "個人開発",
        tagline: "リアルタイムデータを利用したモバイルファーストの天気アプリ。",
        description: "公開APIからリアルタイムの気象データと天気予報を取得するモバイルファーストの天気アプリです。",
      },
      id: {
        category: "Proyek pribadi",
        tagline: "Aplikasi cuaca mobile-first yang menggunakan data real-time.",
        description: "Aplikasi cuaca mobile-first yang mengambil data cuaca dan prakiraan real-time dari API publik.",
      },
      en: {
        category: "Personal project",
        tagline: "A mobile-first weather app powered by real-time data.",
        description: "A mobile-first weather app that fetches real-time weather data and forecasts from a public API.",
      },
    },
  },
];
