function renderFooter() {
  const placeholder = document.getElementById("footer-placeholder");
  if (!placeholder) return;

  const isAr = document.documentElement.lang === "ar";

  const socialIconsHTML = `
    <div class="flex items-center gap-3 pt-1">
      <a href="#" aria-label="LinkedIn" class="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0076A8] text-white flex items-center justify-center transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
      </a>
      <a href="#" aria-label="Facebook" class="w-9 h-9 rounded-full bg-white/10 hover:bg-[#0076A8] text-white flex items-center justify-center transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
      </a>
      <a href="#" aria-label="YouTube" class="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E953A0] text-white flex items-center justify-center transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
      </a>
      <a href="#" aria-label="Instagram" class="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E953A0] text-white flex items-center justify-center transition">
        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
      </a>
    </div>
  `;

  placeholder.innerHTML = isAr
    ? `
    <footer class="bg-[#10243D] text-slate-300 pt-14 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <img src="../assets/images/emicrolearn_logo_white.png" alt="EMicroLearn" class="h-10 w-auto" />
          <p class="text-sm text-slate-400 leading-relaxed">منصة تعليم رقمي متكاملة تقدم حلولاً مبتكرة للأفراد والمعلمين والمؤسسات.</p>
          ${socialIconsHTML}
        </div>
        <div>
          <h4 class="text-white font-bold mb-4">روابط سريعة</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="index.html" class="hover:text-[#36C4DF]">الرئيسية</a></li>
            <li><a href="about.html" class="hover:text-[#36C4DF]">من نحن</a></li>
            <li><a href="services.html" class="hover:text-[#36C4DF]">خدماتنا</a></li>
            <li><a href="gallery.html" class="hover:text-[#36C4DF]">معرض الصور</a></li>
            <li><a href="blog.html" class="hover:text-[#36C4DF]">المدونة</a></li>
            <li><a href="contact.html" class="hover:text-[#36C4DF]">اتصل بنا</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-4">خدماتنا</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="interactive-books.html" class="hover:text-[#36C4DF]">الكتب التفاعلية</a></li>
            <li><a href="language-learning.html" class="hover:text-[#36C4DF]">تعلم اللغات</a></li>
            <li><a href="virtual-lessons.html" class="hover:text-[#36C4DF]">الحصص الافتراضية</a></li>
            <li><a href="digital-library.html" class="hover:text-[#36C4DF]">المكتبة الرقمية</a></li>
            <li><a href="educational-games.html" class="hover:text-[#36C4DF]">الألعاب التعليمية</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-4">تواصل معنا</h4>
          <ul class="space-y-2 text-sm text-slate-400">
            <li class="flex items-center gap-2"><i data-lucide="mail" class="w-4 h-4 text-[#36C4DF]"></i> info@emicrolearn.com</li>
            <li class="flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-[#36C4DF]"></i> <span dir="ltr">(+970) 2 123 4567</span></li>
            <li class="flex items-center gap-2"><i data-lucide="map-pin" class="w-4 h-4 text-[#36C4DF]"></i> فلسطين</li>
          </ul>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
        <p>جميع الحقوق محفوظة &copy; 2026 EMicroLearn.</p>
        <div class="flex gap-4"><a href="#" class="hover:text-white">سياسة الخصوصية</a><a href="#" class="hover:text-white">شروط الاستخدام</a></div>
      </div>
    </footer>`
    : `
    <footer class="bg-[#10243D] text-slate-300 pt-14 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
        <div class="space-y-4">
          <img src="../assets/images/emicrolearn_logo_white.png" alt="EMicroLearn" class="h-10 w-auto" />
          <p class="text-sm text-slate-400 leading-relaxed">A comprehensive digital learning ecosystem delivering innovative learning solutions for individuals, teachers, and institutions.</p>
          ${socialIconsHTML}
        </div>
        <div>
          <h4 class="text-white font-bold mb-4">Quick Links</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="index.html" class="hover:text-[#36C4DF]">Home</a></li>
            <li><a href="about.html" class="hover:text-[#36C4DF]">About Us</a></li>
            <li><a href="services.html" class="hover:text-[#36C4DF]">Services</a></li>
            <li><a href="gallery.html" class="hover:text-[#36C4DF]">Photo Gallery</a></li>
            <li><a href="blog.html" class="hover:text-[#36C4DF]">Blog</a></li>
            <li><a href="contact.html" class="hover:text-[#36C4DF]">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-4">Our Services</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="interactive-books.html" class="hover:text-[#36C4DF]">Interactive Books</a></li>
            <li><a href="language-learning.html" class="hover:text-[#36C4DF]">Language Learning</a></li>
            <li><a href="virtual-lessons.html" class="hover:text-[#36C4DF]">Live Virtual Lessons</a></li>
            <li><a href="digital-library.html" class="hover:text-[#36C4DF]">Digital Library</a></li>
            <li><a href="educational-games.html" class="hover:text-[#36C4DF]">Educational Games</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-4">Get in Touch</h4>
          <ul class="space-y-2 text-sm text-slate-400">
            <li class="flex items-center gap-2"><i data-lucide="mail" class="w-4 h-4 text-[#36C4DF]"></i> info@emicrolearn.com</li>
            <li class="flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-[#36C4DF]"></i> (+970) 2 123 4567</li>
            <li class="flex items-center gap-2"><i data-lucide="map-pin" class="w-4 h-4 text-[#36C4DF]"></i> Palestine</li>
          </ul>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
        <p>&copy; 2026 EMicroLearn. All Rights Reserved.</p>
        <div class="flex gap-4"><a href="#" class="hover:text-white">Privacy Policy</a><a href="#" class="hover:text-white">Terms of Use</a></div>
      </div>
    </footer>`;

  if (window.lucide) {
    lucide.createIcons();
  }
}
renderFooter();
