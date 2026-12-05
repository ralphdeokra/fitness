// Home page: show three featured products from the master list
(function () {
  var box = document.getElementById('featured-list');
  if (!box || typeof PRODUCTS === 'undefined') return;
  var featuredIds = ['yoga-mat', 'running-shoes', 'water-bottle'];
  var html = '';
  PRODUCTS.forEach(function (p) {
    if (featuredIds.indexOf(p.id) !== -1) html += cardHtml(p);
  });
  box.innerHTML = html;
})();
