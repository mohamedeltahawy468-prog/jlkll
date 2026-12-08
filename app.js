const LICENSES = {
  by20: "https://creativecommons.org/licenses/by/2.0/",
  by30: "https://creativecommons.org/licenses/by/3.0/",
  by40: "https://creativecommons.org/licenses/by/4.0/",
  bySa10: "https://creativecommons.org/licenses/by-sa/1.0/",
  bySa20: "https://creativecommons.org/licenses/by-sa/2.0/",
  bySa40: "https://creativecommons.org/licenses/by-sa/4.0/",
  cc0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

const IMAGES = {
  koshari: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Egyptian_Koshari.jpg/960px-Egyptian_Koshari.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Egyptian_Koshari.jpg",
    author: "Basma",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  mahalabia: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Mhallabiyyeh_%28Arabic_milk_pudding%29.jpg/500px-Mhallabiyyeh_%28Arabic_milk_pudding%29.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Mhallabiyyeh_(Arabic_milk_pudding).jpg",
    author: "Jktab",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  meatCasserole: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Braised_Beef_Cheek_Casserole_with_Seasonal_Vegetables_-_La_Terrasse%2C_Rouen_2026-05-10_%281%29.jpg/960px-Braised_Beef_Cheek_Casserole_with_Seasonal_Vegetables_-_La_Terrasse%2C_Rouen_2026-05-10_%281%29.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Braised_Beef_Cheek_Casserole_with_Seasonal_Vegetables_-_La_Terrasse,_Rouen_2026-05-10_(1).jpg",
    author: "Andy Li",
    license: "CC0",
    licenseUrl: LICENSES.cc0,
  },
  chickenCasserole: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Baked_chicken_steak_pasta_with_tomato_sauce.jpg/960px-Baked_chicken_steak_pasta_with_tomato_sauce.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Baked_chicken_steak_pasta_with_tomato_sauce.jpg",
    author: "Apeach316",
    license: "CC BY-SA 2.0",
    licenseUrl: LICENSES.bySa20,
  },
  liver: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Cuban_liver_with_onions_%26_peppers.jpg/960px-Cuban_liver_with_onions_%26_peppers.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Cuban_liver_with_onions_%26_peppers.jpg",
    author: "SaucyGlo",
    license: "CC BY 2.0",
    licenseUrl: LICENSES.by20,
  },
  sausage: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Sausage_Breakfast_Casserole.jpg/500px-Sausage_Breakfast_Casserole.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Sausage_Breakfast_Casserole.jpg",
    author: "MarkTraceur",
    license: "CC BY-SA 1.0",
    licenseUrl: LICENSES.bySa10,
  },
  mozzarella: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Baked_feta_pasta.jpg/960px-Baked_feta_pasta.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Baked_feta_pasta.jpg",
    author: "Delicious Adventures",
    license: "CC BY 3.0",
    licenseUrl: LICENSES.by30,
  },
  tomatoPasta: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Liat_Portal_for_Foodie_Disorder_-_Spaghetti_in_tomato_sauce_with_peas.jpg/500px-Liat_Portal_for_Foodie_Disorder_-_Spaghetti_in_tomato_sauce_with_peas.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Spaghetti_in_tomato_sauce_with_peas.jpg",
    author: "HaJunkiyada",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  ricePudding: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Rice_pudding_%282283734405%29.jpg/960px-Rice_pudding_%282283734405%29.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Rice_pudding_(2283734405).jpg",
    author: "stu_spivack",
    license: "CC BY-SA 2.0",
    licenseUrl: LICENSES.bySa20,
  },
  ricePuddingNuts: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Shahi_Rice_Kheer.jpg/500px-Shahi_Rice_Kheer.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Shahi_Rice_Kheer.jpg",
    author: "Teena Sometimes",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  bakedRicePudding: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Baked_Rice_Pudding_11.06.2025.jpg/500px-Baked_Rice_Pudding_11.06.2025.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Baked_Rice_Pudding_11.06.2025.jpg",
    author: "Wiki leylek",
    license: "CC BY 4.0",
    licenseUrl: LICENSES.by40,
  },
  omAli: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg/500px-Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Traditional_Om_Ali_Dessert_Served_Warm_with_Nuts.jpg",
    author: "Rotana",
    license: "CC BY 4.0",
    licenseUrl: LICENSES.by40,
  },
  mangoPudding: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Mango_Phirni%2C_Southern_Asia%2C_India%2C_Img_0001.jpg/500px-Mango_Phirni%2C_Southern_Asia%2C_India%2C_Img_0001.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Mango_Phirni,_Southern_Asia,_India,_Img_0001.jpg",
    author: "Misbah Khimani",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  salad: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Egyptian_Green_Salad.JPG/500px-Egyptian_Green_Salad.JPG",
    source: "https://commons.wikimedia.org/wiki/File:Egyptian_Green_Salad.JPG",
    author: "Dina Said",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  pickles: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/A_jar_of_sliced_pickled_cucumber.jpg/500px-A_jar_of_sliced_pickled_cucumber.jpg",
    source: "https://commons.wikimedia.org/wiki/File:A_jar_of_sliced_pickled_cucumber.jpg",
    author: "W.carter",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  chiliOil: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Chili_oil.jpg/500px-Chili_oil.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Chili_oil.jpg",
    author: "Fumikas Sagisavas",
    license: "CC0",
    licenseUrl: LICENSES.cc0,
  },
  tomatoSauce: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Pasta_sauce_in_a_bowl.webp/500px-Pasta_sauce_in_a_bowl.webp",
    source: "https://commons.wikimedia.org/wiki/File:Pasta_sauce_in_a_bowl.webp",
    author: "Rakeshgermans",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  toast: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Toast_bread_slice.jpg/500px-Toast_bread_slice.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Toast_bread_slice.jpg",
    author: "Gnu-Bricoleur",
    license: "CC BY 4.0",
    licenseUrl: LICENSES.by40,
  },
  friedOnions: {
    url: "https://upload.wikimedia.org/wikipedia/commons/2/24/Fried_onions_%283084733747%29.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Fried_onions_(3084733747).jpg",
    author: "Josefine Stenudd",
    license: "CC BY 2.0",
    licenseUrl: LICENSES.by20,
  },
  chickpeas: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Liat_Portal_for_Foodie_Disorder_-_Hummus_with_spiced_chickpeas.jpg/500px-Liat_Portal_for_Foodie_Disorder_-_Hummus_with_spiced_chickpeas.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Hummus_with_spiced_chickpeas.jpg",
    author: "HaJunkiyada",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  lentils: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Liat_Portal_for_Foodie_Disorder_-_Cooked_Lentils_with_Caramelized_Onions.jpg/500px-Liat_Portal_for_Foodie_Disorder_-_Cooked_Lentils_with_Caramelized_Onions.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Cooked_Lentils_with_Caramelized_Onions.jpg",
    author: "HaJunkiyada",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
  },
  pepsi: {
    url: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Pepsi_AM_can_and_bottle.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Pepsi_AM_can_and_bottle.jpg",
    author: "Tatsnorad",
    license: "CC0",
    licenseUrl: LICENSES.cc0,
  },
  juice: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/500px-Orange_juice_1_edit1.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg",
    author: "USDA / Arad",
    license: "Public domain",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
  },
  water: {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Bottle_of_Water.jpg/500px-Bottle_of_Water.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Bottle_of_Water.jpg",
    author: "Jiafei Slay Queen",
    license: "CC0",
    licenseUrl: LICENSES.cc0,
  },
};

const PRODUCTS = [
  { id: "koshary-small", name: "علبة كشري صغيرة", category: "koshary", price: 20, image: IMAGES.koshari, description: "علبة كشري مصري بالعدس والمكرونة والأرز والصلصة والبصل المحمّر." },
  { id: "koshary-25", name: "علبة كشري", category: "koshary", price: 25, image: IMAGES.koshari, description: "كشري مصري متظبط بالصلصة والدقة والبصل المحمّر." },
  { id: "koshary-30", name: "علبة كشري", category: "koshary", price: 30, image: IMAGES.koshari, description: "كشري مصري متظبط بالصلصة والدقة والبصل المحمّر." },
  { id: "koshary-medium", name: "علبة كشري وسط", category: "koshary", price: 40, image: IMAGES.koshari, description: "حجم وسط من الكشري المصري بطبقاته المعروفة." },
  { id: "koshary-45", name: "علبة كشري", category: "koshary", price: 45, image: IMAGES.koshari, description: "كشري مصري متظبط بالصلصة والدقة والبصل المحمّر." },
  { id: "koshary-large", name: "علبة كشري كبيرة", category: "koshary", price: 50, image: IMAGES.koshari, description: "حجم كبير من الكشري المصري، بالعدس والمكرونة والصلصة." },
  { id: "koshary-cellophane", name: "علبة كشري سولوفان", category: "koshary", price: 50, image: IMAGES.koshari, description: "علبة كشري سولوفان بالخلطة المصرية والصلصة." },
  { id: "koshary-jumbo", name: "علبة كشري جامبو", category: "koshary", price: 70, image: IMAGES.koshari, description: "حجم جامبو لعشاق الكشري المصري الأصيل." },
  { id: "koshary-special", name: "علبة كشري الجندي الخاص", category: "koshary", price: 70, image: IMAGES.koshari, description: "خلطة كشري الجندي الخاصة، مع الصلصة والدقة والبصل المحمّر." },

  { id: "casserole-plain", name: "طاجن كشري سادة", category: "casserole", price: 35, image: IMAGES.koshari, description: "كشري مصري بالعدس والمكرونة والصلصة، متسبّك في الطاجن." },
  { id: "casserole-meat", name: "طاجن كشري لحمة", category: "casserole", price: 50, image: IMAGES.meatCasserole, description: "طاجن كشري مع اللحمة وصوص الطماطم، خارج سخن من الفرن." },
  { id: "casserole-chicken", name: "طاجن كشري فراخ", category: "casserole", price: 50, image: IMAGES.chickenCasserole, description: "طاجن كشري بالفراخ وصوص الطماطم، متسبّك في الفرن." },
  { id: "casserole-liver", name: "طاجن كشري كبدة", category: "casserole", price: 50, image: IMAGES.liver, description: "طاجن كشري بالكبدة والبصل والتوابل المصرية." },
  { id: "casserole-sausage", name: "طاجن كشري سجق", category: "casserole", price: 50, image: IMAGES.sausage, description: "كشري في طاجن مع السجق وصوص المطعم." },
  { id: "casserole-mozzarella", name: "طاجن كشري موزاريلا", category: "casserole", price: 50, image: IMAGES.mozzarella, description: "طاجن كشري بالصلصة وطبقة موزاريلا سايحة." },
  { id: "casserole-mozzarella-large", name: "طاجن كشري موزاريلا كبير", category: "casserole", price: 100, image: IMAGES.mozzarella, description: "حجم كبير من طاجن الكشري بطبقة موزاريلا سايحة." },
  { id: "pasta-tomato", name: "طاجن مكرونة بالصلصة", category: "casserole", price: 40, image: IMAGES.tomatoPasta, description: "مكرونة بصوص الطماطم المتسبّك، ساخنة من الفرن." },

  { id: "rice-pudding-15", name: "رز بلبن عادي", category: "dessert", price: 15, image: IMAGES.ricePudding, description: "رز بلبن كريمي بطعم بيتي." },
  { id: "rice-pudding-20", name: "رز بلبن", category: "dessert", price: 20, image: IMAGES.ricePudding, description: "رز بلبن كريمي، حلو خفيف بعد الأكل." },
  { id: "rice-pudding-oven", name: "رز بلبن فرن", category: "dessert", price: 30, image: IMAGES.bakedRicePudding, description: "رز بلبن بوش متحمّر في الفرن، يتقدم دافي." },
  { id: "rice-pudding-nuts", name: "رز بلبن بالمكسرات", category: "dessert", price: 35, image: IMAGES.ricePuddingNuts, description: "رز بلبن كريمي ومزيّن بالمكسرات." },
  { id: "mahalabia", name: "مهلبية", category: "dessert", price: 20, image: IMAGES.mahalabia, description: "مهلبية ناعمة وباردة بطعم الحليب." },
  { id: "om-ali", name: "أم علي", category: "dessert", price: 35, image: IMAGES.omAli, description: "أم علي مصرية دافية بالمكسرات." },
  { id: "rice-pudding-mango", name: "رز بلبن بالمانجو", category: "dessert", price: 40, image: IMAGES.mangoPudding, description: "رز بلبن كريمي مع المانجو." },

  { id: "extra-sauce", name: "صلصة زيادة", category: "extras", price: 5, image: IMAGES.tomatoSauce, description: "علبة صلصة طماطم زيادة للكشري." },
  { id: "extra-dakka", name: "دقة زيادة", category: "extras", price: 5, image: IMAGES.koshari, description: "دقة كشري متبّلة بطعم الليمون والخل." },
  { id: "extra-chili-oil", name: "شطة زيت", category: "extras", price: 5, image: IMAGES.chiliOil, description: "شطة بالزيت لمحبي الطعم الحار." },
  { id: "extra-onions", name: "بصل محمّر زيادة", category: "extras", price: 10, image: IMAGES.friedOnions, description: "بصل محمّر مقرمش زيادة على طلبك." },
  { id: "extra-chickpeas", name: "حمص زيادة", category: "extras", price: 10, image: IMAGES.chickpeas, description: "حمص مطبوخ يضاف لطبق الكشري." },
  { id: "extra-lentils", name: "عدس زيادة", category: "extras", price: 10, image: IMAGES.lentils, description: "عدس مطبوخ زيادة لطبقك." },
  { id: "extra-kamala-small", name: "كمالة صغيرة", category: "extras", price: 10, image: IMAGES.koshari, description: "كمالة كشري صغيرة." },
  { id: "extra-kamala-large", name: "كمالة كبيرة", category: "extras", price: 20, image: IMAGES.koshari, description: "كمالة كشري كبيرة." },
  { id: "extra-toast", name: "عيش توست", category: "extras", price: 5, image: IMAGES.toast, description: "شرائح عيش توست محمّصة." },
  { id: "extra-pickles", name: "خيار مخلل", category: "extras", price: 10, image: IMAGES.pickles, description: "خيار مخلل مقرمش." },
  { id: "extra-salad", name: "سلطة خضراء", category: "extras", price: 15, image: IMAGES.salad, description: "سلطة خضراء طازة." },

  { id: "water-small", name: "مياه صغيرة", category: "drinks", price: 10, image: IMAGES.water, description: "زجاجة مياه صغيرة." },
  { id: "pepsi", name: "بيبسي", category: "drinks", price: 20, image: IMAGES.pepsi, description: "مشروب بيبسي بارد." },
  { id: "juice", name: "عصير", category: "drinks", price: 25, image: IMAGES.juice, description: "كوب عصير فاكهة بارد." },
];

const EXTRA_PRODUCTS = PRODUCTS.filter((product) => product.category === "extras");
const EXTRA_BY_ID = new Map(EXTRA_PRODUCTS.map((product) => [product.id, product]));
const CATEGORY_NAMES = {
  koshary: "قسم الكشري",
  casserole: "قسم الطواجن",
  dessert: "قسم الحلو",
  extras: "قسم الإضافات",
  drinks: "قسم المشروبات",
};
const STORAGE_KEY = "koshary-elgendy-cart-v2";
const formatNumber = (amount) => new Intl.NumberFormat("ar-EG").format(amount);
const formatPrice = (amount) => `${formatNumber(amount)} ج.م`;
const productGrid = document.querySelector("#product-grid");
const cartItems = document.querySelector("#cart-items");
const storePage = document.querySelector("#store-page");
const productPage = document.querySelector("#product-page");
const cartPage = document.querySelector("#cart-page");
const checkoutPage = document.querySelector("#checkout-page");
const detailImage = document.querySelector("#detail-image");
const detailExtras = document.querySelector("#detail-extras");
let activeCategory = "all";
let searchQuery = "";
let selectedProduct = null;
let detailQuantity = 1;
let cart = loadCart();
let toastTimer;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) =>
      item &&
      PRODUCTS.some((product) => product.id === item.productId) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      Array.isArray(item.extras) &&
      item.extras.every((id) => EXTRA_BY_ID.has(id))
    );
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function getProduct(productId) {
  return PRODUCTS.find((product) => product.id === productId);
}

function getExtrasPrice(extraIds) {
  return extraIds.reduce((total, id) => total + (EXTRA_BY_ID.get(id)?.price || 0), 0);
}

function getLinePrice(item) {
  const product = getProduct(item.productId);
  return product ? (product.price + getExtrasPrice(item.extras)) * item.quantity : 0;
}

function cartSubtotal() {
  return cart.reduce((total, item) => total + getLinePrice(item), 0);
}

function renderProducts() {
  const filtered = PRODUCTS.filter((product) => {
    const categoryMatches = activeCategory === "all" || product.category === activeCategory;
    const queryMatches = `${product.name} ${product.description} ${CATEGORY_NAMES[product.category]}`.includes(searchQuery.trim());
    return categoryMatches && queryMatches;
  });
  const sectionName = activeCategory === "all" ? "كل الأقسام" : CATEGORY_NAMES[activeCategory];
  document.querySelector("#menu-results").textContent = `${sectionName} · ${formatNumber(filtered.length)} صنف`;
  document.querySelector("#empty-search").classList.toggle("hidden", filtered.length > 0);
  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card" data-open-product="${product.id}">
      <button class="product-image" type="button" aria-label="تفاصيل ${product.name}">
        <img src="${product.image.url}" alt="${product.name}" loading="lazy" />
      </button>
      <div class="product-info">
        <button class="product-title-button" type="button">
          <h3>${product.name}</h3>
        </button>
        <p>${product.description}</p>
        <div class="product-card-footer">
          <span class="product-price" dir="ltr">${formatPrice(product.price)}</span>
          <button class="add-product" type="button" data-add-product="${product.id}" aria-label="أضف ${product.name} للسلة">+</button>
        </div>
      </div>
    </article>`).join("");
}

function renderImageCredits() {
  const usedImages = [...new Map(PRODUCTS.map((product) => [product.image.source, product.image])).values()];
  document.querySelector("#photo-credits").innerHTML = `
    <strong>مصادر الصور الفوتوغرافية:</strong>
    ${usedImages.map((image) => `
      <span><a href="${image.source}" target="_blank" rel="noreferrer">${image.author}</a> ·
        <a href="${image.licenseUrl}" target="_blank" rel="noreferrer">${image.license}</a></span>
    `).join("")}
    <span>تم قص بعض الصور لتناسب بطاقات المنيو.</span>`;
}

function renderProductDetail() {
  if (!selectedProduct) return;
  detailImage.src = selectedProduct.image.url;
  detailImage.alt = selectedProduct.name;
  document.querySelector("#detail-category").textContent = CATEGORY_NAMES[selectedProduct.category];
  document.querySelector("#detail-title").textContent = selectedProduct.name;
  document.querySelector("#detail-description").textContent = selectedProduct.description;
  document.querySelector("#detail-product-price").textContent = formatPrice(selectedProduct.price);
  document.querySelector("#detail-quantity").textContent = formatNumber(detailQuantity);
  detailExtras.innerHTML = EXTRA_PRODUCTS.map((extra) => `
    <label class="detail-extra-option">
      <input type="checkbox" value="${extra.id}" />
      <span>${extra.name}</span>
      <strong>${formatPrice(extra.price)}</strong>
    </label>`).join("");
  updateDetailTotal();
}

function selectedExtraIds() {
  return [...detailExtras.querySelectorAll("input:checked")].map((input) => input.value).sort();
}

function updateDetailTotal() {
  const total = (selectedProduct.price + getExtrasPrice(selectedExtraIds())) * detailQuantity;
  document.querySelector("#detail-total").textContent = formatPrice(total);
  document.querySelector("#detail-quantity").textContent = formatNumber(detailQuantity);
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartSubtotal();
  document.querySelectorAll("[data-cart-count]").forEach((element) => { element.textContent = formatNumber(count); });
  document.querySelector("[data-mobile-count]").textContent = formatNumber(count);
  document.querySelector("#mobile-total").textContent = formatPrice(subtotal);
  document.querySelector("#mobile-cart-button").classList.toggle("hidden", count === 0);
  document.querySelector("#subtotal").textContent = formatPrice(subtotal);
  document.querySelector("#total").textContent = formatPrice(subtotal);
  document.querySelector("#checkout-total").textContent = formatPrice(subtotal);
  document.querySelector("#go-checkout").classList.toggle("disabled", count === 0);

  if (count === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty-page">
        <span aria-hidden="true">🥣</span>
        <h2>السلة لسه فاضية</h2>
        <p>اختار أكلك المفضل من المنيو وهنجهزهولك.</p>
        <a class="button button-red" href="#menu">روح للمنيو</a>
      </div>`;
  } else {
    cartItems.innerHTML = cart.map((item, index) => {
      const product = getProduct(item.productId);
      const extras = item.extras.map((id) => EXTRA_BY_ID.get(id)).filter(Boolean);
      const extrasText = extras.length
        ? extras.map((extra) => `${extra.name} (+${formatPrice(extra.price)})`).join("، ")
        : "من غير إضافات";
      return `
        <article class="cart-page-item">
          <img src="${product.image.url}" alt="" loading="lazy" />
          <div class="cart-page-item-info">
            <h2>${product.name}</h2>
            <p>${extrasText}</p>
            <div class="cart-page-item-tools">
              <div class="quantity-control">
                <button type="button" data-cart-action="increase" data-index="${index}" aria-label="زيادة ${product.name}">+</button>
                <strong>${formatNumber(item.quantity)}</strong>
                <button type="button" data-cart-action="decrease" data-index="${index}" aria-label="تقليل ${product.name}">−</button>
              </div>
              <button class="remove-item" type="button" data-cart-action="remove" data-index="${index}">حذف</button>
            </div>
          </div>
          <strong class="cart-page-item-price">${formatPrice(getLinePrice(item))}</strong>
        </article>`;
    }).join("");
  }

  document.querySelector("#checkout-items").innerHTML = cart.length
    ? cart.map((item) => {
      const product = getProduct(item.productId);
      const extrasText = item.extras.map((id) => EXTRA_BY_ID.get(id)?.name).filter(Boolean).join("، ");
      return `<p><span>${product.name} × ${formatNumber(item.quantity)}${extrasText ? ` · ${extrasText}` : ""}</span><strong>${formatPrice(getLinePrice(item))}</strong></p>`;
    }).join("")
    : `<p class="checkout-empty">السلة فاضية. <a href="#menu">ارجع للمنيو</a></p>`;
}

function addToCart(productId, extras = [], quantity = 1) {
  const normalizedExtras = [...new Set(extras)].sort();
  const existing = cart.find((item) =>
    item.productId === productId &&
    JSON.stringify(item.extras) === JSON.stringify(normalizedExtras)
  );
  if (existing) existing.quantity += quantity;
  else cart.push({ productId, extras: normalizedExtras, quantity });
  saveCart();
  renderCart();
  showToast("اتضاف الصنف للسلة بنجاح");
}

function addSelectedProduct() {
  if (!selectedProduct) return;
  addToCart(selectedProduct.id, selectedExtraIds(), detailQuantity);
  location.hash = "#cart";
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function renderPage() {
  const route = decodeURIComponent(location.hash.slice(1) || "home");
  const scrollToTop = () => window.setTimeout(() => window.scrollTo(0, 0), 30);
  [storePage, productPage, cartPage, checkoutPage].forEach((page) => page.classList.add("hidden"));

  if (route.startsWith("item/")) {
    selectedProduct = getProduct(route.slice(5));
    if (!selectedProduct) {
      location.hash = "#menu";
      return;
    }
    detailQuantity = 1;
    renderProductDetail();
    productPage.classList.remove("hidden");
    scrollToTop();
  } else if (route === "cart") {
    cartPage.classList.remove("hidden");
    scrollToTop();
  } else if (route === "checkout") {
    if (cart.length === 0) {
      location.hash = "#cart";
      return;
    }
    checkoutPage.classList.remove("hidden");
    scrollToTop();
  } else {
    storePage.classList.remove("hidden");
    if (route === "menu" || route === "about" || route === "contact") {
      requestAnimationFrame(() => document.getElementById(route)?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${route}`);
  });
  renderCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#mobile-cart-button").classList.toggle("hidden", cartCount === 0 || route === "cart");
}

function updateCartItem(index, action) {
  const item = cart[index];
  if (!item) return;
  if (action === "remove") cart.splice(index, 1);
  if (action === "increase") item.quantity += 1;
  if (action === "decrease") {
    item.quantity -= 1;
    if (item.quantity <= 0) cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

document.querySelector("#category-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderProducts();
});

document.querySelector("#menu-search").addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderProducts();
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-product]");
  if (addButton) {
    addToCart(addButton.dataset.addProduct);
    return;
  }
  const productButton = event.target.closest("[data-open-product]");
  if (productButton) location.hash = `#item/${productButton.dataset.openProduct}`;
});

detailExtras.addEventListener("change", updateDetailTotal);
document.querySelectorAll("[data-detail-quantity]").forEach((button) => {
  button.addEventListener("click", () => {
    detailQuantity = Math.max(1, detailQuantity + (button.dataset.detailQuantity === "increase" ? 1 : -1));
    updateDetailTotal();
  });
});
document.querySelector("#add-to-cart").addEventListener("click", addSelectedProduct);

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (button) updateCartItem(Number(button.dataset.index), button.dataset.cartAction);
});

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (cart.length === 0) {
    showToast("السلة فاضية، اختار أكلك الأول");
    return;
  }
  const formData = new FormData(event.currentTarget);
  const name = formData.get("name").trim();
  const phone = formData.get("phone").trim();
  const address = formData.get("address").trim();
  const lines = cart.map((item) => {
    const product = getProduct(item.productId);
    const extras = item.extras.map((id) => EXTRA_BY_ID.get(id)?.name).filter(Boolean);
    return `• ${product.name} × ${item.quantity}${extras.length ? ` (إضافات: ${extras.join("، ")})` : ""} = ${formatPrice(getLinePrice(item))}`;
  });
  const message = [
    "السلام عليكم، عايز أأكد الطلب ده من كشري الجندي الأصلي:",
    "",
    ...lines,
    "",
    `إجمالي الأصناف: ${formatPrice(cartSubtotal())}`,
    "التوصيل: داخل المنصورية فقط",
    "",
    `الاسم: ${name}`,
    `الموبايل: ${phone}`,
    `العنوان: ${address}`,
  ].join("\n");
  window.open(`https://wa.me/201120922725?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

window.addEventListener("hashchange", renderPage);
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProducts();
renderImageCredits();
renderCart();
renderPage();
