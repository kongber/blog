(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");

  function apply(theme) {
    root.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    if (button) button.textContent = theme === "dark" ? "浅色" : "深色";
  }

  apply(root.dataset.theme || "light");
  if (button) {
    button.addEventListener("click", function () {
      apply(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  function renderMermaid() {
    if (!window.mermaid) return;
    var blocks = document.querySelectorAll("pre code[data-lang='mermaid'], pre code.language-mermaid");
    if (!blocks.length) return;
    window.mermaid.initialize({
      startOnLoad: false,
      theme: root.dataset.theme === "dark" ? "dark" : "neutral",
    });
    blocks.forEach(function (code, index) {
      var pre = code.parentElement;
      var holder = document.createElement("div");
      holder.className = "mermaid";
      holder.id = "mermaid-" + index;
      holder.textContent = code.textContent;
      pre.replaceWith(holder);
    });
    window.mermaid.run();
  }

  function addCopyButtons() {
    document.querySelectorAll("article .content pre").forEach(function (pre) {
      if (pre.parentNode.classList.contains("code-wrapper")) return;
      var wrapper = document.createElement("div");
      wrapper.className = "code-wrapper";
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      var copy = document.createElement("button");
      copy.className = "copy-button";
      copy.type = "button";
      copy.textContent = "Copy";
      copy.addEventListener("click", function () {
        var code = pre.querySelector("code") || pre;
        navigator.clipboard.writeText(code.innerText).then(function () {
          copy.textContent = "Copied";
          setTimeout(function () {
            copy.textContent = "Copy";
          }, 1200);
        });
      });
      wrapper.appendChild(copy);
    });
  }

  function applyFilter(filter) {
    var buttons = document.querySelectorAll(".filters button[data-filter]");
    var rows = document.querySelectorAll("[data-kind]");
    var years = document.querySelectorAll(".year");

    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
    });
    rows.forEach(function (row) {
      var kinds = (row.getAttribute("data-kind") || "").split(/\s+/);
      row.hidden = filter !== "all" && kinds.indexOf(filter) === -1;
    });
    years.forEach(function (year) {
      year.hidden = year.querySelectorAll("li:not([hidden])").length === 0;
    });
  }

  function bootFilters() {
    var filters = document.querySelector(".filters");
    var forced = document.querySelector("[data-default-filter]");
    if (filters) {
      filters.hidden = false;
      filters.querySelectorAll("button[data-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyFilter(btn.dataset.filter);
        });
      });
    }
    if (forced) applyFilter(forced.getAttribute("data-default-filter"));
  }

  function boot() {
    renderMermaid();
    addCopyButtons();
    bootFilters();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
