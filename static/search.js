(function () {
  var input = document.getElementById("search-input");
  var results = document.getElementById("search-results");
  if (!input || !results || !window.searchIndex || !window.searchIndex.documentStore) return;

  var docs = Object.keys(window.searchIndex.documentStore.docs).map(function (id) {
    return window.searchIndex.documentStore.docs[id];
  });

  function render(items) {
    results.innerHTML = "";
    items.forEach(function (doc) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "wiki-link";
      a.href = doc.id;
      a.textContent = doc.title;
      li.appendChild(a);
      results.appendChild(li);
    });
  }

  input.addEventListener("input", function () {
    var query = input.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = "";
      return;
    }
    var items = docs.filter(function (doc) {
      if (!doc || !doc.title) return false;
      if (doc.id && (doc.id.endsWith("/search/") || doc.id.endsWith("/search"))) return false;
      var hay = ((doc.title || "") + " " + (doc.body || "")).toLowerCase();
      return hay.indexOf(query) !== -1;
    }).slice(0, 20);
    render(items);
  });
})();
