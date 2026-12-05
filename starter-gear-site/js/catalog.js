// Catalog page: search, filter by category, and sort
(function () {
  var list = document.getElementById('product-list');
  var search = document.getElementById('search-box');
  var category = document.getElementById('category-select');
  var sort = document.getElementById('sort-select');
  var count = document.getElementById('result-count');
  if (!list || !search || !category || !sort || !count || typeof PRODUCTS === 'undefined') return;

  // If the link has ?cat=Name, start with that category selected
  var startCategory = new URLSearchParams(window.location.search).get('cat');
  if (startCategory) category.value = startCategory;

  function showProducts() {
    var text = search.value.trim().toLowerCase();

    // 1. Keep only products that match the search text and the category
    var results = PRODUCTS.filter(function (p) {
      var words = (p.name + ' ' + p.category + ' ' + p.bestFor).toLowerCase();
      var textMatches = words.indexOf(text) !== -1;
      var categoryMatches = category.value === '' || p.category === category.value;
      return textMatches && categoryMatches;
    });

    // 2. Sort the results
    results.sort(function (a, b) {
      if (sort.value === 'price-low') return a.price - b.price;
      if (sort.value === 'price-high') return b.price - a.price;
      return a.name.localeCompare(b.name);
    });

    // 3. Show the cards and the count
    var html = '';
    results.forEach(function (p) { html += cardHtml(p); });
    if (html === '') html = '<div class="col-12"><p>No products match. Try a different search or choose All categories.</p></div>';
    list.innerHTML = html;
    count.textContent = results.length + (results.length === 1 ? ' product shown' : ' products shown');
  }

  search.addEventListener('input', showProducts);
  category.addEventListener('change', showProducts);
  sort.addEventListener('change', showProducts);
  showProducts();
})();
