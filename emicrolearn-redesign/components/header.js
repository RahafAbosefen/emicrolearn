function renderHeader() {
  const placeholder = document.getElementById("header-placeholder");
  if (!placeholder) return;

  const isAr = document.documentElement.lang === "ar";
  const page = document.body.dataset.page || "index.html";

  const serviceSubLinks = isAr
    ? [
        { href: "interactive-books.html", text: "الكتب التفاعلية" },
        { href: "language-learning.html", text: "تعليم اللغات" },
        { href: "virtual-lessons.html", text: "الحصص الافتراضية" },
        { href: "digital-library.html", text: "المكتبة الرقمية" },
        { href: "educational-games.html", text: "الألعاب التعليمية" },
      ]
    : [
        { href: "interactive-books.html", text: "Interactive Books" },
        { href: "language-learning.html", text: "Language Learning" },
        { href: "virtual-lessons.html", text: "Live Virtual Lessons" },
        { href: "digital-library.html", text: "Digital Library" },
        { href: "educational-games.html", text: "Educational Games" },
      ];

  const subServicePages = [
    "language-learning.html",
    "virtual-lessons.html",
    "digital-library.html",
    "educational-games.html",
  ];

  const navItems = isAr
    ? [
        { href: "index.html", text: "الرئيسية" },
        { href: "about.html", text: "من نحن" },
        { href: "services.html", text: "خدماتنا", hasDropdown: true },
        { href: "gallery.html", text: "الصور" },
        { href: "blog.html", text: "المدونة" },
        { href: "contact.html", text: "اتصل بنا" },
        { href: "digital-library.html", text: "المكتبة" },
      ]
    : [
        { href: "index.html", text: "Home" },
        { href: "about.html", text: "About Us" },
        { href: "services.html", text: "Services", hasDropdown: true },
        { href: "gallery.html", text: "Photos" },
        { href: "blog.html", text: "Blog" },
        { href: "contact.html", text: "Contact" },
        { href: "digital-library.html", text: "Library" },
      ];
  const desktopNav = navItems
    .map((item) => {
      const isServicesActive =
        item.hasDropdown &&
        (item.href === page || subServicePages.includes(page));

      const activeClass =
        item.href === page || isServicesActive
          ? "text-[#0076A8] border-b-2 border-[#0076A8] py-1"
          : "hover:text-[#0076A8]";

      if (item.hasDropdown) {
        const subHTML = serviceSubLinks
          .map((sub) => {
            const isSubActive = sub.href === page;
            return `<a href="${sub.href}" class="block px-4 py-2 text-sm hover:bg-[#F4F8FC] hover:text-[#0076A8] ${
              isSubActive ? "bg-[#F4F8FC] text-[#0076A8] font-bold" : ""
            }">${sub.text}</a>`;
          })
          .join("");
        return `
          <div class="relative group py-2">
            <a href="${item.href}" class="flex items-center gap-1 ${activeClass}">
              ${item.text} <i data-lucide="chevron-down" class="w-4 h-4"></i>
            </a>
            <div class="hidden group-hover:block absolute ${isAr ? "right-0" : "left-0"} top-full w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
              ${subHTML}
            </div>
          </div>`;
      }
      return `<a href="${item.href}" class="${activeClass}">${item.text}</a>`;
    })
    .join("");

  const mobileNav = navItems
    .map((item) => {
      const isServicesActive =
        item.hasDropdown &&
        (item.href === page || subServicePages.includes(page));
      return `<a href="${item.href}" class="block py-1.5 ${
        item.href === page || isServicesActive ? "font-bold text-[#0076A8]" : ""
      }">${item.text}</a>`;
    })
    .join("");

  const switchUrl = isAr ? `../en/${page}` : `../ar/${page}`;

  placeholder.innerHTML = `
    <header class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        <a href="index.html">
          <img src="../assets/images/emicrolearn_logo.png" alt="EMicroLearn Logo" class="h-10 w-auto" />
        </a>
        <nav class="hidden lg:flex items-center gap-7 text-sm font-semibold">
          ${desktopNav}
        </nav>
        <div class="hidden lg:flex items-center gap-4">
          <a href="${switchUrl}" class="flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg border border-slate-200 hover:text-[#0076A8]">
            <i data-lucide="globe" class="w-4 h-4 text-[#0076A8]"></i> <span>${isAr ? "EN" : "AR"}</span>
          </a>
          <a href="contact.html" class="bg-[#E953A0] hover:bg-[#d6418e] text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-sm transition">
            ${isAr ? "ابدأ الآن &larr;" : "Get Started &rarr;"}
          </a>
        </div>
        <button id="mobile-menu-btn" aria-label="Menu" class="lg:hidden p-2 rounded-lg hover:bg-slate-100">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>
      <div id="mobile-menu" class="hidden lg:hidden bg-white border-t px-4 py-4 space-y-2">
        ${mobileNav}
        <a href="${switchUrl}" class="inline-block mt-2 px-3 py-1 border rounded text-sm font-bold">${isAr ? "English (EN)" : "العربية (AR)"}</a>
      </div>
    </header>
  `;
}
renderHeader();
