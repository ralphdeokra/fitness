// Compare page: pick up to three products and show them side by side
(function () {
  var selects = [
    document.getElementById('compare-1'),
    document.getElementById('compare-2'),
    document.getElementById('compare-3')
  ];
  var output = document.getElementById('compare-result');
  if (!output || typeof PRODUCTS === 'undefined') return;
  for (var i = 0; i < selects.length; i++) { if (!selects[i]) return; }

  // The rows of the table: [label, field name in the product list]
  var rows = [['Category', 'category'], ['Price (sample)', 'price'], ['Weight', 'weight'],
              ['Material', 'material'], ['Best for', 'bestFor'], ['Sizing tip', 'sizing']];

  // Fill each dropdown with all products
  var params = new URLSearchParams(window.location.search);
  var keys = ['a', 'b', 'c'];
  var options = '<option value="">Choose a product</option>';
  PRODUCTS.forEach(function (p) {
    options += '<option value="' + p.id + '">' + esc(p.name) + ' (' + money(p.price) + ')</option>';
  });
  selects.forEach(function (select, index) {
    select.innerHTML = options;
    select.value = params.get(keys[index]) || '';
    select.addEventListener('change', showComparison);
  });

  function showComparison() {
    // Collect the products that were chosen
    var chosen = [];
    selects.forEach(function (select) {
      PRODUCTS.forEach(function (p) { if (p.id === select.value) chosen.push(p); });
    });

    if (chosen.length < 2) {
      output.innerHTML = '<p>Choose at least two products to see them side by side.</p>';
      return;
    }

    // Build the table
    var html = '<div class="table-responsive"><table class="table table-bordered compare-table"><thead><tr><th scope="col">Feature</th>';
    chosen.forEach(function (p) { html += '<th scope="col">' + esc(p.name) + '</th>'; });
    html += '</tr></thead><tbody>';
    rows.forEach(function (row) {
      html += '<tr><th scope="row">' + row[0] + '</th>';
      chosen.forEach(function (p) {
        html += '<td>' + (row[1] === 'price' ? money(p.price) : esc(p[row[1]])) + '</td>';
      });
      html += '</tr>';
    });
    output.innerHTML = html + '</tbody></table></div>';
  }
  showComparison();
})();
