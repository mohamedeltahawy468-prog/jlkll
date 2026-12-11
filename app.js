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
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/%D8%B7%D8%A7%D8%AC%D9%86_%D8%A8%D8%A7%D9%85%D9%8A%D8%A9_%D8%A8%D8%A7%D9%84%D9%84%D8%AD%D9%85%D8%A9_01.jpg/500px-%D8%B7%D8%A7%D8%AC%D9%86_%D8%A8%D8%A7%D9%85%D9%8A%D8%A9_%D8%A8%D8%A7%D9%84%D9%84%D8%AD%D9%85%D8%A9_01.jpg",
    source: "https://commons.wikimedia.org/wiki/File:%D8%B7%D8%A7%D8%AC%D9%86_%D8%A8%D8%A7%D9%85%D9%8A%D8%A9_%D8%A8%D8%A7%D9%84%D9%84%D8%AD%D9%85%D8%A9_01.jpg",
    author: "Smilebocy",
    license: "CC BY-SA 4.0",
    licenseUrl: LICENSES.bySa40,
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
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Ordinary_chickpeas_in_a_ceramic_bowl.jpg/500px-Ordinary_chickpeas_in_a_ceramic_bowl.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Ordinary_chickpeas_in_a_ceramic_bowl.jpg",
    author: "AlixSaz",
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
  { id: "koshary-small", name: "علبة كشري صغيرة", category: "koshary", price: 25, image: IMAGES.koshari, description: "أرز وعدس ومكرونة بالصلصة والبصل المحمّر، حجم يكفي فرد." },
  { id: "koshary-medium", name: "علبة كشري وسط", category: "koshary", price: 30, image: IMAGES.koshari, description: "نفس الخلطة بحجم وسط، العدس والمكرونة مضبوطين." },
  { id: "koshary-large", name: "علبة كشري كبيرة", category: "koshary", price: 35, image: IMAGES.koshari, description: "حجم كبير للجوع الحقيقي، بصل محمّر زيادة على الوش." },
  { id: "koshary-jumbo", name: "علبة كشري جامبو", category: "koshary", price: 40, image: IMAGES.koshari, description: "جامبو للعيلة الصغيرة، الصلصة والدقة جنبه." },
  { id: "koshary-super", name: "علبة كشري سوبر جامبو", category: "koshary", price: 50, image: IMAGES.koshari, description: "سوبر جامبو يكفي اتنين بألف هنا." },
  { id: "koshary-gendy", name: "علبة كشري الجندي", category: "koshary", price: 60, image: IMAGES.koshari, description: "حجم الجندي، أكبر علبة بنقدمها لواحد." },
  { id: "koshary-grand", name: "علبة كشري جراند", category: "koshary", price: 70, image: IMAGES.koshari, description: "جراند للملمة الشلة، أكبر حجم عندنا." },
  { id: "tagen-meat", name: "طاجن لحمة", category: "casserole", price: 50, image: IMAGES.meatCasserole, description: "لحمة متسبكة على رز مخبوز في طاجن فخار، خارج سخن." },
  { id: "tagen-chicken", name: "طاجن فراخ", category: "casserole", price: 55, image: IMAGES.chickenCasserole, description: "قطع فراخ طرية على رز بالصلصة في طاجن فخار." },
  { id: "tagen-mozzarella-meat", name: "طاجن موتزاريلا لحمة", category: "casserole", price: 70, image: IMAGES.mozzarella, description: "لحمة ورز مغطيين بطبقة موتزاريلا سايحة من الفرن." },
  { id: "tagen-mozzarella-chicken", name: "طاجن موتزاريلا فراخ", category: "casserole", price: 75, image: IMAGES.mozzarella, description: "فراخ ورز تحت طبقة موتزاريلا سايحة ومحمّرة." },
  { id: "tagen-mix-meat", name: "طاجن ميكس لحمة", category: "casserole", price: 70, image: IMAGES.meatCasserole, description: "لحمة وسجق وموتزاريلا على وش الطاجن." },
  { id: "tagen-mix-chicken", name: "طاجن ميكس فراخ", category: "casserole", price: 75, image: IMAGES.chickenCasserole, description: "فراخ وسجق وموتزاريلا على وش الطاجن." },
  { id: "spag-plain", name: "إسباجيتي سادة", category: "spaghetti", price: 45, image: IMAGES.tomatoPasta, description: "إسباجيتي بصلصة طماطم متسبكة على نار هادية." },
  { id: "spag-liver", name: "إسباجيتي كبدة", category: "spaghetti", price: 65, image: IMAGES.liver, description: "إسباجيتي بكبدة مسبكة بالبصل والفلفل." },
  { id: "spag-sausage", name: "إسباجيتي سجق", category: "spaghetti", price: 70, image: IMAGES.sausage, description: "إسباجيتي بسجق محمّر ومقطع على الوش." },
  { id: "spag-minced", name: "إسباجيتي لحمة مفرومة", category: "spaghetti", price: 70, image: IMAGES.meatCasserole, description: "إسباجيتي بلحمة مفرومة متبلة ومتسبكة." },
  { id: "spag-mushroom", name: "إسباجيتي مشروم", category: "spaghetti", price: 65, image: IMAGES.tomatoPasta, description: "إسباجيتي بمشروم متسوح في الزبدة." },
  { id: "spag-chicken", name: "إسباجيتي فراخ", category: "spaghetti", price: 75, image: IMAGES.chickenCasserole, description: "إسباجيتي بقطع فراخ متبلة ومشوّحة." },
  { id: "spag-mozzarella", name: "إسباجيتي موتزاريلا (إضافة)", category: "spaghetti", price: 20, image: IMAGES.mozzarella, description: "طبقة موتزاريلا سايحة تتحط على أي طبق إسباجيتي." },
  { id: "extra-meat", name: "إضافة لحمة", category: "extras", price: 40, image: IMAGES.meatCasserole, description: "طبق صغير لحمة متسبكة تزوده على طبقك." },
  { id: "extra-mushroom", name: "إضافة مشروم", category: "extras", price: 35, image: IMAGES.tomatoPasta, description: "طبق صغير مشروم متسوح." },
  { id: "extra-liver", name: "إضافة كبدة", category: "extras", price: 40, image: IMAGES.liver, description: "طبق صغير كبدة مسبكة بالبصل." },
  { id: "extra-sausage", name: "إضافة سجق", category: "extras", price: 50, image: IMAGES.sausage, description: "طبق صغير سجق محمّر ومقطع." },
  { id: "extra-chicken", name: "إضافة فراخ", category: "extras", price: 50, image: IMAGES.chickenCasserole, description: "طبق صغير فراخ مفتتة تزودها على أي طبق." },
  { id: "extra-onions", name: "إضافة تقلية", category: "extras", price: 10, image: IMAGES.friedOnions, description: "بصل محمّر مقرمش زيادة، السر في القرمشة." },
  { id: "extra-lentils", name: "إضافة عدس", category: "extras", price: 10, image: IMAGES.lentils, description: "عدس مطبوخ زيادة على طبقك." },
  { id: "extra-chickpeas", name: "إضافة حمص", category: "extras", price: 10, image: IMAGES.chickpeas, description: "حمص مسلوق زيادة." },
  { id: "extra-cucumber", name: "إضافة خيار", category: "extras", price: 10, image: IMAGES.pickles, description: "طبق خيار طازة جنب الأكل." },
  { id: "extra-salad", name: "إضافة سلطة", category: "extras", price: 10, image: IMAGES.salad, description: "سلطة خضراء طازة." },
  { id: "extra-tomato", name: "إضافة طماطم", category: "extras", price: 10, image: IMAGES.tomatoSauce, description: "طبق طماطم طازة." },
  { id: "extra-pickles", name: "إضافة مخلل", category: "extras", price: 10, image: IMAGES.pickles, description: "مخلل مقرمش يكسر دسم الأكل." },
  { id: "extra-daqqa", name: "إضافة دقة", category: "extras", price: 5, image: IMAGES.tomatoSauce, description: "دقة توم وخل وكمون على أصولها." },
  { id: "extra-chili", name: "إضافة شطة زيت", category: "extras", price: 10, image: IMAGES.chiliOil, description: "شطة في الزيت لمحبي الحريق." },
  { id: "extra-hummus-sham", name: "إضافة حمص الشام", category: "extras", price: 15, image: IMAGES.chickpeas, description: "حمص الشام بالكمون والليمون." },
  { id: "extra-sauce", name: "إضافة صلصة", category: "extras", price: 10, image: IMAGES.tomatoSauce, description: "صلصة كشري زيادة." },
  { id: "extra-toast", name: "عيش توست", category: "extras", price: 10, image: IMAGES.toast, description: "شرائح توست محمّصة مع الطلب." },
  { id: "rice-pudding", name: "رز بلبن سادة", category: "dessert", price: 25, image: IMAGES.ricePudding, description: "رز بلبن كريمي بطعم البيت، يتقدم بارد." },
  { id: "rice-pudding-oven", name: "رز بلبن فرن", category: "dessert", price: 28, image: IMAGES.bakedRicePudding, description: "رز بلبن بوش محمّر في الفرن، دافي." },
  { id: "rice-pudding-nuts", name: "رز بلبن مكسرات", category: "dessert", price: 35, image: IMAGES.ricePuddingNuts, description: "رز بلبن مغطى بمكسرات محمصة." },
  { id: "drink-cola", name: "كولا", category: "drinks", price: 20, image: IMAGES.pepsi, description: "كولا ساقعة على التلج." },
  { id: "drink-seven", name: "سفن", category: "drinks", price: 20, image: IMAGES.pepsi, description: "سفن ساقع مع الأكل." },
  { id: "drink-pineapple", name: "أناناس", category: "drinks", price: 20, image: IMAGES.juice, description: "عصير أناناس بارد." },
  { id: "drink-water", name: "مياه", category: "drinks", price: 10, image: IMAGES.water, description: "زجاجة مياه صغيرة." },
];

const EXTRA_PRODUCTS = PRODUCTS.filter((product) => product.category === "extras");
const PRODUCT_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));
const EXTRA_BY_ID = new Map(EXTRA_PRODUCTS.map((product) => [product.id, product]));
// extras only show where they make sense: koshary toppings on the boxes,
// meats and mozzarella on the spaghetti, bread and salad with the trays.
const EXTRAS_BY_CATEGORY = {
  koshary: ["extra-onions", "extra-lentils", "extra-chickpeas", "extra-hummus-sham", "extra-daqqa", "extra-chili", "extra-sauce", "extra-tomato", "extra-pickles", "extra-cucumber", "extra-salad"],
  casserole: ["extra-toast", "extra-salad"],
  spaghetti: ["extra-meat", "extra-liver", "extra-sausage", "extra-chicken", "extra-mushroom", "spag-mozzarella"],
  extras: [],
  dessert: [],
  drinks: [],
};
function extrasFor(product) {
  if (!product) return [];
  return (EXTRAS_BY_CATEGORY[product.category] || [])
    .filter((id) => id !== product.id)
    .map((id) => PRODUCT_BY_ID.get(id))
    .filter(Boolean);
}
function allowedExtraIds(product) {
  return new Set(extrasFor(product).map((extra) => extra.id));
}
const CATEGORY_NAMES = {
  koshary: "قسم العلب",
  casserole: "قسم الطواجن",
  spaghetti: "قسم الإسباجيتي",
  extras: "قسم الإضافات",
  dessert: "قسم الحلو",
  drinks: "قسم المشروبات",
};
const STORAGE_KEY = "koshary-elgendy-cart-v2";
const formatNumber = (amount) => new Intl.NumberFormat("ar-EG").format(amount);
const formatPrice = (amount) => `${formatNumber(amount)} ج.م`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character]));
const productGrid = document.querySelector("#product-grid");
const cartItems = document.querySelector("#cart-items");
const storePage = document.querySelector("#store-page");
const productPage = document.querySelector("#product-page");
const cartPage = document.querySelector("#cart-page");
const checkoutPage = document.querySelector("#checkout-page");
const confirmedPage = document.querySelector("#confirmed-page");
const detailImage = document.querySelector("#detail-image");
const detailExtras = document.querySelector("#detail-extras");
let activeCategory = "all";
let searchQuery = "";
let selectedProduct = null;
let detailQuantity = 1;
let cart = loadCart();
let toastTimer;
let lastOrder = null;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((item) =>
        item &&
        PRODUCT_BY_ID.has(item.productId) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Array.isArray(item.extras)
      )
      .map((item) => {
        const allowed = allowedExtraIds(PRODUCT_BY_ID.get(item.productId));
        return { ...item, extras: item.extras.filter((id) => allowed.has(id)).sort() };
      });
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
  return extraIds.reduce((total, id) => total + (PRODUCT_BY_ID.get(id)?.price || 0), 0);
}

function getLinePrice(item) {
  const product = getProduct(item.productId);
  return product ? (product.price + getExtrasPrice(item.extras)) * item.quantity : 0;
}

function cartSubtotal() {
  return cart.reduce((total, item) => total + getLinePrice(item), 0);
}

const CATEGORY_ORDER = ["koshary", "casserole", "spaghetti", "extras", "dessert", "drinks"];
const CATEGORY_ICONS = { koshary: "🍲", casserole: "🥘", spaghetti: "🍝", extras: "🥣", dessert: "🍮", drinks: "🥤" };

function productRow(product) {
  return `
    <article class="menu-row" data-open-product="${product.id}">
      <button class="row-photo" type="button" aria-label="تفاصيل ${product.name}">
        <img src="${product.image.url}" alt="${product.name}" loading="lazy" />
      </button>
      <div class="row-text">
        <div class="row-title">
          <h3>${product.name}</h3>
          <span class="row-leader" aria-hidden="true"></span>
          <span class="row-price">${formatPrice(product.price)}</span>
        </div>
        <p>${product.description}</p>
      </div>
      <button class="add-product" type="button" data-add-product="${product.id}" aria-label="أضف ${product.name} للسلة">+</button>
    </article>`;
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -36px 0px" })
  : null;

const REVEAL_SELECTOR = ".menu-row, .dish-card, .row-group, .reveal";

function revealInViewport() {
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.classList.contains("in-view")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96 && rect.bottom > -40) el.classList.add("in-view");
  });
}

let revealQueued = false;
function queueReveal() {
  if (revealQueued) return;
  revealQueued = true;
  const run = () => { revealQueued = false; revealInViewport(); };
  if (window.requestAnimationFrame) requestAnimationFrame(run); else setTimeout(run, 16);
}

window.addEventListener("scroll", queueReveal, { passive: true });
window.addEventListener("resize", queueReveal);
window.addEventListener("load", queueReveal);
setTimeout(queueReveal, 300);
setTimeout(queueReveal, 1200);

function observeReveals(root = document) {
  const targets = root.querySelectorAll(".menu-row, .dish-card, .row-group, .reveal");
  targets.forEach((target, index) => {
    if (target.classList.contains("in-view")) return;
    target.style.animationDelay = `${Math.min(index, 9) * 45}ms`;
    if (revealObserver) revealObserver.observe(target);
    else target.classList.add("in-view");
  });
}

function dishCard(product) {
  return `
    <article class="dish-card" data-open-product="${product.id}">
      <button class="dish-photo" type="button" aria-label="تفاصيل ${product.name}">
        <img src="${product.image.url}" alt="${product.name}" loading="lazy" />
      </button>
      <div class="dish-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="dish-foot">
          <span class="dish-price">${formatPrice(product.price)}</span>
          <button class="add-product" type="button" data-add-product="${product.id}" aria-label="أضف ${product.name} للسلة">+</button>
        </div>
      </div>
    </article>`;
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

  const renderGroup = (category, items) => {
    const head = `<div class="row-group"><i aria-hidden="true">${CATEGORY_ICONS[category]}</i> ${CATEGORY_NAMES[category]}</div>`;
    const body = category === "casserole"
      ? `<div class="dish-grid">${items.map(dishCard).join("")}</div>`
      : items.map(productRow).join("");
    return head + body;
  };

  if (activeCategory === "all") {
    productGrid.innerHTML = CATEGORY_ORDER.map((category) => {
      const rows = filtered.filter((product) => product.category === category);
      if (!rows.length) return "";
      return renderGroup(category, rows);
    }).join("");
  } else {
    productGrid.innerHTML = filtered.length
      ? renderGroup(activeCategory, filtered)
      : "";
  }
  observeReveals(productGrid);
}

function renderHeroImages() {
  document.querySelectorAll("[data-float]").forEach((slot) => {
    if (slot.querySelector("img")) return;
    const source = IMAGES[slot.dataset.float];
    if (!source) return;
    const image = document.createElement("img");
    image.src = source.url;
    image.alt = "";
    image.loading = "lazy";
    slot.append(image);
  });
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
  const availableExtras = extrasFor(selectedProduct);
  detailExtras.innerHTML = availableExtras.map((extra) => `
    <label class="detail-extra-option">
      <input type="checkbox" value="${extra.id}" />
      <span>${extra.name}</span>
      <strong>${formatPrice(extra.price)}</strong>
    </label>`).join("");
  const extrasSection = detailExtras.closest(".detail-extras-section");
  if (extrasSection) extrasSection.classList.toggle("hidden", availableExtras.length === 0);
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
      const extras = item.extras.map((id) => PRODUCT_BY_ID.get(id)).filter(Boolean);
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
      const extrasText = item.extras.map((id) => PRODUCT_BY_ID.get(id)?.name).filter(Boolean).join("، ");
      return `<p><span>${product.name} × ${formatNumber(item.quantity)}${extrasText ? ` · ${extrasText}` : ""}</span><strong>${formatPrice(getLinePrice(item))}</strong></p>`;
    }).join("")
    : `<p class="checkout-empty">السلة فاضية. <a href="#menu">ارجع للمنيو</a></p>`;

  const sideCart = document.querySelector("#side-cart-items");
  if (sideCart) {
    sideCart.innerHTML = cart.length
      ? cart.map((item) => {
        const product = getProduct(item.productId);
        const extrasMark = item.extras.length ? " + إضافات" : "";
        return `<div class="side-cart-line"><span>${formatNumber(item.quantity)} × ${product.name}${extrasMark}</span><strong>${formatPrice(getLinePrice(item))}</strong></div>`;
      }).join("")
      : `<p class="side-cart-empty">لسه مفيش حاجة في السلة.<br />دوس + على أي صنف يعجبك.</p>`;
    document.querySelector("#side-cart-total").textContent = formatPrice(subtotal);
  }
}

function buildOrderMessage(order) {
  return [
    "السلام عليكم، عايز أأكد الطلب ده من كشري الجندي الأصلي:",
    "",
    ...order.items.map((item) => `• ${item.label} = ${formatPrice(item.price)}`),
    "",
    `إجمالي الأصناف: ${formatPrice(order.total)}`,
    "التوصيل: داخل المنصورية فقط",
    "",
    `الاسم: ${order.name}`,
    `الموبايل: ${order.phone}`,
    `العنوان: ${order.address}`,
    `رقم الطلب: ${order.number}`,
  ].join("\n");
}

function renderOrder() {
  const order = lastOrder;
  if (!order) return;
  document.querySelector("#confirmed-name").textContent = order.name.split(" ")[0];
  document.querySelector("#confirmed-number").textContent = order.number;
  document.querySelector("#confirmed-total").textContent = formatPrice(order.total);
  document.querySelector("#confirmed-items").innerHTML = order.items
    .map((item) => `<p><span>${item.label}</span><strong>${formatPrice(item.price)}</strong></p>`)
    .join("");
  document.querySelector("#confirmed-details").innerHTML =
    `<p><strong>العنوان</strong><span>${escapeHtml(order.address)}</span></p>` +
    `<p><strong>هنكلمك على</strong><span dir="ltr">${escapeHtml(order.phone)}</span></p>` +
    `<p><strong>التوصيل</strong><span>داخل المنصورية فقط · فاتحين ٢٤ ساعة</span></p>`;
  document.querySelector("#confirmed-send").href =
    `https://wa.me/201120922725?text=${encodeURIComponent(order.message)}`;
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
  [storePage, productPage, cartPage, checkoutPage, confirmedPage].forEach((page) => page.classList.add("hidden"));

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
  } else if (route === "order") {
    if (!lastOrder) {
      location.hash = "#menu";
      return;
    }
    renderOrder();
    confirmedPage.classList.remove("hidden");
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
  const items = cart.map((item) => {
    const product = getProduct(item.productId);
    const extras = item.extras.map((id) => PRODUCT_BY_ID.get(id)?.name).filter(Boolean);
    const label = `${formatNumber(item.quantity)} × ${product.name}${extras.length ? ` (إضافات: ${extras.join("، ")})` : ""}`;
    return { label, price: getLinePrice(item) };
  });
  lastOrder = {
    number: `#${String(Date.now()).slice(-6)}`,
    name,
    phone,
    address,
    items,
    total: cartSubtotal(),
  };
  lastOrder.message = buildOrderMessage(lastOrder);
  cart = [];
  saveCart();
  renderCart();
  location.hash = "#order";
});

window.addEventListener("hashchange", renderPage);
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProducts();
renderHeroImages();
renderImageCredits();
observeReveals();
renderCart();
renderPage();
