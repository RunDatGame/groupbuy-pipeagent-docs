// Sync global theme across entire site (chapters + index + project-design)
(function () {
  const savedTheme = localStorage.getItem("study_blog_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateThemeBtn(btn) {
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀️ 日间模式" : "🌙 夜间模式";
  }

  // Inject the exact same unified sticky global topbar
  if (!document.getElementById("site-topbar")) {
    const topbar = document.createElement("div");
    topbar.id = "site-topbar";
    topbar.className = "topbar";
    topbar.innerHTML = `
      <a class="brand" href="../index.html">
        <span class="brand-logo">学</span>
        <span>团购项目 &amp; Java 知识库</span>
      </a>
      <nav class="topbar-nav" aria-label="全站主导航">
        <a class="topbar-link" href="../index.html">首页</a>
        <a class="topbar-link" href="../index.html?track=devlog">项目源码精讲</a>
        <a class="topbar-link active" href="index.html">项目设计读本</a>
        <a class="topbar-link" href="../index.html?track=wiki">技术百科八股</a>
      </nav>
      <div class="topbar-actions">
        <button class="btn" id="theme-toggle" type="button">🌙 夜间模式</button>
      </div>
    `;
    document.body.prepend(topbar);
    const btn = topbar.querySelector("#theme-toggle");
    updateThemeBtn(btn);
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("study_blog_theme", next);
      updateThemeBtn(btn);
    });
  }
})();

const article = document.querySelector(".design-reader");

if (article && !article.classList.contains("reader-home")) {
  const headings = [...article.querySelectorAll("h2")];
  const outline = document.createElement("details");
  const summary = document.createElement("summary");
  const list = document.createElement("ol");
  outline.className = "reader-outline";
  summary.textContent = "本篇目录";
  outline.open = true;

  headings.forEach((heading, index) => {
    if (!heading.id) heading.id = `section-${index + 1}`;
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent.trim();
    item.append(link);
    list.append(item);
  });

  outline.append(summary, list);
  article.querySelector(".article-hero").after(outline);
}

if (article && navigator.clipboard) {
  article.querySelectorAll("pre").forEach((block) => {
    const bar = document.createElement("div");
    const button = document.createElement("button");
    bar.className = "reader-code-header";
    button.className = "reader-copy";
    button.type = "button";
    button.textContent = "复制代码";
    button.setAttribute("aria-live", "polite");
    block.tabIndex = 0;
    bar.append(button);
    block.before(bar);

    let reset;
    button.addEventListener("click", async () => {
      window.clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(block.textContent.trim());
        button.textContent = "已复制";
      } catch {
        button.textContent = "请手动选中复制";
      }
      reset = window.setTimeout(() => { button.textContent = "复制代码"; }, 2200);
    });
  });
}
