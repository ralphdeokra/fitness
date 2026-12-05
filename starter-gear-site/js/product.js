// Product page: find the product using the ?id= part of the link
(function () {
  var box = document.getElementById('product-detail');
  if (!box || typeof PRODUCTS === 'undefined') return;

  var id = new URLSearchParams(window.location.search).get('id');
  var product = null;
  PRODUCTS.forEach(function (p) { if (p.id === id) product = p; });

  if (!product) {
    box.innerHTML = '<p>We could not find that product. <a href="catalog.html">Go back to the catalog</a>.</p>';
    return;
  }

  document.title = product.name + ' | Starter Gear Co.';
  box.innerHTML =
    '<div class="row g-4"><div class="col-md-5">' +
    '<img class="img-fluid rounded" src="images/' + product.img + '" alt="Illustration for ' + esc(product.category) + '"></div>' +
    '<div class="col-md-7"><h2>' + esc(product.name) + '</h2>' +
    '<p class="price fs-4">' + money(product.price) + ' <span class="small fw-normal">(sample price)</span></p>' +
    '<table class="table"><tbody>' +
    '<tr><th scope="row">Category</th><td>' + esc(product.category) + '</td></tr>' +
    '<tr><th scope="row">Weight</th><td>' + esc(product.weight) + '</td></tr>' +
    '<tr><th scope="row">Material</th><td>' + esc(product.material) + '</td></tr>' +
    '<tr><th scope="row">Best for</th><td>' + esc(product.bestFor) + '</td></tr>' +
    '</tbody></table>' +
    '<div class="tip-box mb-3"><h3 class="h6">Sizing tip</h3><p class="mb-0">' + esc(product.sizing) + '</p></div>' +
    '<a class="btn btn-track me-2" href="compare.html?a=' + product.id + '">Compare this product</a>' +
    '<a class="btn btn-outline-track" href="catalog.html">Back to catalog</a>' +
    '</div></div>';
})();
