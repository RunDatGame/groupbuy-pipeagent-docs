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
