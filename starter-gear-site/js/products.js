// MASTER LIST of every product. All pages read from this one file,
// so names and prices are always the same everywhere.
// Prices and specs are SAMPLE data for a school project, not real store prices.
var PRODUCTS = [
  {
    "id": "dumbbell-set",
    "name": "Adjustable Dumbbell Pair",
    "category": "Strength & Weights",
    "price": 89,
    "weight": "2 to 10 kg per hand",
    "material": "Steel with rubber grips",
    "bestFor": "Home strength training",
    "sizing": "Start with a weight you can lift 10 to 12 times with good form.",
    "img": "strength.jpg"
  },
  {
    "id": "resistance-bands",
    "name": "Resistance Band Set",
    "category": "Strength & Weights",
    "price": 19,
    "weight": "Under 1 kg for the set",
    "material": "Natural latex",
    "bestFor": "Beginners and travel workouts",
    "sizing": "Start with the lightest band and move up when 15 reps feel easy.",
    "img": "strength.jpg"
  },
  {
    "id": "jump-rope",
    "name": "Speed Jump Rope",
    "category": "Cardio Equipment",
    "price": 12,
    "weight": "About 150 g",
    "material": "PVC cord with plastic handles",
    "bestFor": "Short cardio sessions",
    "sizing": "Stand on the middle of the rope; the handles should reach your armpits.",
    "img": "cardio.jpg"
  },
  {
    "id": "yoga-mat",
    "name": "Yoga Mat 6 mm",
    "category": "Yoga & Mobility",
    "price": 28,
    "weight": "About 1.2 kg",
    "material": "TPE foam, 6 mm thick",
    "bestFor": "Yoga and floor exercises",
    "sizing": "A 6 mm mat cushions knees; choose a thinner mat for better balance.",
    "img": "yoga.jpg"
  },
  {
    "id": "foam-roller",
    "name": "Foam Roller 33 cm",
    "category": "Yoga & Mobility",
    "price": 24,
    "weight": "About 0.5 kg",
    "material": "EVA foam",
    "bestFor": "Easing tight muscles after workouts",
    "sizing": "Choose a softer roller if you are new to foam rolling.",
    "img": "yoga.jpg"
  },
  {
    "id": "training-tee",
    "name": "Moisture-Wicking Training Tee",
    "category": "Activewear & Apparel",
    "price": 22,
    "weight": "About 150 g",
    "material": "Polyester",
    "bestFor": "Gym sessions and running",
    "sizing": "Check the size chart and pick the size that lets your shoulders move freely.",
    "img": "apparel.jpg"
  },
  {
    "id": "running-shoes",
    "name": "Everyday Running Shoes",
    "category": "Athletic Footwear",
    "price": 65,
    "weight": "About 280 g per shoe",
    "material": "Mesh upper with foam sole",
    "bestFor": "Walking and easy running",
    "sizing": "Try them on in the afternoon and leave a thumb's width of space at the toe.",
    "img": "footwear.jpg"
  },
  {
    "id": "gym-duffel",
    "name": "Gym Duffel Bag",
    "category": "Gym Bags & Hydration",
    "price": 35,
    "weight": "About 700 g",
    "material": "Water-resistant polyester",
    "bestFor": "Carrying gear and a change of clothes",
    "sizing": "A bag of 30 to 40 litres fits clothes and shoes for most people.",
    "img": "bags.jpg"
  },
  {
    "id": "water-bottle",
    "name": "Steel Water Bottle 750 ml",
    "category": "Gym Bags & Hydration",
    "price": 18,
    "weight": "About 350 g",
    "material": "Stainless steel",
    "bestFor": "Keeping drinks cold at the gym",
    "sizing": "750 ml is enough for a short workout; refill whenever you need.",
    "img": "bags.jpg"
  },
  {
    "id": "lifting-straps",
    "name": "Lifting Straps",
    "category": "Lifting & Training Accessories",
    "price": 14,
    "weight": "About 100 g",
    "material": "Cotton webbing",
    "bestFor": "Helping your grip on pulling exercises",
    "sizing": "Choose straps about 60 cm long and trim any loose ends.",
    "img": "accessories.jpg"
  },
  {
    "id": "basketball",
    "name": "Basketball Size 7",
    "category": "Team & Court Sports",
    "price": 30,
    "weight": "About 600 g",
    "material": "Rubber",
    "bestFor": "Indoor and outdoor court games",
    "sizing": "Size 7 is the standard adult size; younger players often use a smaller size.",
    "img": "team.jpg"
  },
  {
    "id": "boxing-gloves",
    "name": "Boxing Gloves 12 oz",
    "category": "Combat Sports",
    "price": 45,
    "weight": "12 oz per pair",
    "material": "Synthetic leather",
    "bestFor": "Bag work and light sparring",
    "sizing": "Ask your coach which glove weight fits your body size and training.",
    "img": "combat.jpg"
  },
  {
    "id": "cycling-helmet",
    "name": "Cycling Helmet",
    "category": "Cycling & Outdoor",
    "price": 40,
    "weight": "About 280 g",
    "material": "Foam shell with plastic cover",
    "bestFor": "Road and city rides",
    "sizing": "Measure around your head above the eyebrows; the helmet should sit level and snug.",
    "img": "cycling.jpg"
  }
];

// Make text safe to put inside HTML
function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Show a number as a price, like $12.00
function money(number) {
  return '$' + Number(number).toFixed(2);
}

// Build the HTML for one product card (used by the Home and Catalog pages)
function cardHtml(p) {
  return '<div class="col-sm-6 col-lg-4"><article class="card gear-card h-100">' +
    '<img src="images/' + p.img + '" class="card-img-top" alt="Illustration for ' + esc(p.category) + '">' +
    '<div class="card-body d-flex flex-column">' +
    '<h3 class="h5 card-title">' + esc(p.name) + '</h3>' +
    '<p class="small mb-1">' + esc(p.category) + '</p>' +
    '<p class="price mb-3">' + money(p.price) + '</p>' +
    '<a class="btn btn-track mt-auto" href="product.html?id=' + p.id + '">View details' +
    '<span class="visually-hidden">: ' + esc(p.name) + '</span></a>' +
    '</div></article></div>';
}
