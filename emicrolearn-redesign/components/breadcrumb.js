function renderBreadcrumb() {
  const placeholder = document.getElementById("breadcrumb-placeholder");
  if (!placeholder) return;

  const isAr = document.documentElement.lang === "ar";
  const pageTitle = document.body.dataset.title || "";
  const parentTitle = document.body.dataset.parentTitle || "";
  const parentUrl = document.body.dataset.parentUrl || "";
  const sep = isAr ? "&lsaquo;" : "&rsaquo;";
  const homeLabel = isAr ? "الرئيسية" : "Home";

  let trail = `<a href="index.html" class="hover:text-[#0076A8] transition">${homeLabel}</a>`;
  if (parentTitle && parentUrl) {
    trail += ` <span>${sep}</span> <a href="${parentUrl}" class="hover:text-[#0076A8] transition">${parentTitle}</a>`;
  }
  if (pageTitle) {
    trail += ` <span>${sep}</span> <span class="text-[#0076A8] font-bold">${pageTitle}</span>`;
  }

  placeholder.innerHTML = `
    <nav aria-label="Breadcrumb" class="text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-2 mb-3">
      ${trail}
    </nav>
  `;
}
renderBreadcrumb();
