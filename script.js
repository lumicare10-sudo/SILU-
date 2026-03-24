const products = [
  {id:1,name:'Mango Deshidratado',nameEn:'Dried Mango',emoji:'🥭',image:'img/MANGO.png',desc:'Dulce, tropical y lleno de vitamina C.',descEn:'Sweet, tropical, and packed with vitamin C.',price:8.99,badge:'Popular',badgeEn:'Popular',colors:['#FFF3CD','#FFE0A3'],packs:[{size:'50g',price:8.99,best:false},{size:'100g',price:15.99,best:false},{size:'250g',price:32.99,best:true},{size:'500g',price:58.99,best:false}],features:['100% mango natural sin azucar','Concentrado en vitamina C y antioxidantes','Textura suave y flexible','Sin conservantes ni colorantes'],featuresEn:['100% natural mango, no added sugar','Packed with vitamin C and antioxidants','Soft and flexible texture','No preservatives or artificial colors'],nutrition:{'Calorias':'320 kcal','Proteinas':'3.2g','Carbohidratos':'78g','Azucares (nat.)':'60g','Grasas':'0.8g','Fibra':'4.5g'},longDesc:'Nuestro Mango Deshidratado es el snack tropical por excelencia. Seleccionamos unicamente mangos en su punto optimo de madurez para deshidratarlos lentamente, preservando cada gramo de sabor, vitaminas y enzimas digestivas. Es dulce de forma natural, sin necesidad de azucar anadida, y tiene una textura suave que se deshace en la boca.',longDescEn:'Our Dried Mango is the ultimate tropical snack. We select mangoes at peak ripeness and dehydrate them slowly to preserve flavor, vitamins, and digestive enzymes. It is naturally sweet, with no added sugar, and has a soft texture that melts in your mouth.',rating:4.8,reviewCount:312,boughtMonth:150},
  {id:2,name:'Fresa Deshidratada',nameEn:'Dried Strawberry',emoji:'🍓',image:'img/FRESAA.png',desc:'Antioxidantes con sabor acido-dulce.',descEn:'Antioxidants with a sweet-tart flavor.',price:9.49,badge:'Nuevo',badgeEn:'New',colors:['#FFE4E8','#FFC0CB'],packs:[{size:'50g',price:9.49,best:false},{size:'100g',price:16.99,best:false},{size:'250g',price:35.99,best:true},{size:'500g',price:62.99,best:false}],features:['Fresas seleccionadas en punto de madurez','Alto contenido en vitamina C','Sabor acido-dulce intenso','Perfectas para reposteria o snack directo'],featuresEn:['Strawberries selected at peak ripeness','High in vitamin C','Intense sweet-tart flavor','Perfect for baking or direct snacking'],nutrition:{'Calorias':'280 kcal','Proteinas':'2.8g','Carbohidratos':'68g','Azucares (nat.)':'52g','Grasas':'0.5g','Fibra':'6.2g'},longDesc:'Nuestras Fresas Deshidratadas concentran todo el poder antioxidante de la fresa fresca en un formato practico y delicioso. Con ese caracteristico sabor acido-dulce, son perfectas para anadir a yogures, cereales o simplemente disfrutar solas.',longDescEn:'Our Dried Strawberries concentrate all the antioxidant power of fresh strawberries in a practical and delicious format. With their signature sweet-tart flavor, they are perfect for yogurt, cereal, or enjoying on their own.',rating:4.7,reviewCount:218,boughtMonth:98},
  {id:3,name:'Piña Deshidratada',nameEn:'Dried Pineapple',emoji:'🍍',image:'img/PIÑA.png',desc:'Fresca, digestiva y perfecta de media tarde.',descEn:'Fresh, digestive, and perfect for mid-afternoon.',price:7.99,badge:null,badgeEn:null,colors:['#E8F8E8','#C8ECC8'],packs:[{size:'50g',price:7.99,best:false},{size:'100g',price:13.99,best:false},{size:'250g',price:28.99,best:true},{size:'500g',price:51.99,best:false}],features:['Rica en bromelina para la digestion','Sabor tropical refrescante','Baja en calorias','Excelente para recetas y postres'],featuresEn:['Rich in bromelain for digestion','Refreshing tropical flavor','Low in calories','Excellent for recipes and desserts'],nutrition:{'Calorias':'295 kcal','Proteinas':'2.1g','Carbohidratos':'74g','Azucares (nat.)':'58g','Grasas':'0.4g','Fibra':'5.1g'},longDesc:'La Piña Deshidratada SILU es la companera perfecta para despues de comer. Naturalmente rica en bromelina, una enzima que facilita la digestion, tiene un sabor tropical intenso y refrescante.',longDescEn:'SILU Dried Pineapple is the perfect snack after meals. Naturally rich in bromelain, an enzyme that supports digestion, it has an intense and refreshing tropical flavor.',rating:4.6,reviewCount:175,boughtMonth:82},
  {id:4,name:'Banano Deshidratado',nameEn:'Dried Banana',emoji:'🍌',image:'img/BANANO.png',desc:'Energia natural para el gym o el trabajo.',descEn:'Natural energy for the gym or work.',price:6.99,badge:'Energia',badgeEn:'Energy',colors:['#FFFDE7','#FFF9C4'],packs:[{size:'50g',price:6.99,best:false},{size:'100g',price:12.49,best:false},{size:'250g',price:25.99,best:true},{size:'500g',price:46.99,best:false}],features:['Rico en potasio y magnesio','Carbohidratos de rapida absorcion','Ideal para pre o post entrenamiento','Sabor naturalmente dulce'],featuresEn:['Rich in potassium and magnesium','Fast-absorbing carbohydrates','Ideal pre or post workout','Naturally sweet flavor'],nutrition:{'Calorias':'346 kcal','Proteinas':'3.9g','Carbohidratos':'88g','Azucares (nat.)':'62g','Grasas':'0.6g','Fibra':'3.8g'},longDesc:'El Banano Deshidratado SILU es el snack de los deportistas. Con alto contenido en potasio, magnesio y carbohidratos de rapida absorcion, es el companero perfecto antes o despues del entrenamiento.',longDescEn:'SILU Dried Banana is the athletes snack. With a high content of potassium, magnesium, and fast-absorbing carbohydrates, it is the perfect companion before or after training.',rating:4.9,reviewCount:401,boughtMonth:195},
  {id:5,name:'Manzana Deshidratada',nameEn:'Dried Apple',emoji:'🍎',image:'img/MANZANA.png',desc:'Crujiente, natural y facil de llevar.',descEn:'Crunchy, natural, and easy to carry.',price:7.49,badge:null,badgeEn:null,colors:['#FCE8E8','#F8C8C8'],packs:[{size:'50g',price:7.49,best:false},{size:'100g',price:13.49,best:false},{size:'250g',price:27.99,best:true},{size:'500g',price:49.99,best:false}],features:['Textura crujiente unica','Rica en quercetina y flavonoides','Sabor dulce con toque acido','La preferida de los ninos'],featuresEn:['Unique crunchy texture','Rich in quercetin and flavonoids','Sweet flavor with a tangy touch','Kids favorite'],nutrition:{'Calorias':'265 kcal','Proteinas':'1.4g','Carbohidratos':'66g','Azucares (nat.)':'54g','Grasas':'0.3g','Fibra':'7.8g'},longDesc:'Las chips de Manzana Deshidratada SILU tienen esa textura crujiente irresistible. Ricas en quercetina y flavonoides, son perfectas para picar sin culpa. El sabor equilibrado entre dulce y acido las hace ideales para toda la familia.',longDescEn:'SILU Dried Apple chips have that irresistible crunchy texture. Rich in quercetin and flavonoids, they are perfect for guilt-free snacking. Their balanced sweet and tart taste makes them ideal for the whole family.',rating:4.7,reviewCount:256,boughtMonth:110},
  {id:6,name:'Mix SILU Premium',nameEn:'SILU Premium Mix',emoji:'🌈',image:'img/MIX.png',desc:'La combinacion perfecta de todas las frutas.',descEn:'The perfect combination of all fruits.',price:13.99,badge:'Best Seller',badgeEn:'Best Seller',colors:['#E8F4F8','#D0E8F0'],packs:[{size:'100g',price:13.99,best:false},{size:'200g',price:24.99,best:false},{size:'400g',price:44.99,best:true},{size:'1kg',price:99.99,best:false}],features:['Mezcla de las 5 frutas mas populares','Balance perfecto de sabores y nutrientes','Ideal para regalar o compartir','Empaque resellable para maxima frescura'],featuresEn:['Mix of the 5 most popular fruits','Perfect balance of flavor and nutrition','Ideal for gifting or sharing','Resealable packaging for maximum freshness'],nutrition:{'Calorias':'305 kcal','Proteinas':'2.8g','Carbohidratos':'75g','Azucares (nat.)':'58g','Grasas':'0.5g','Fibra':'5.5g'},longDesc:'El Mix SILU Premium es nuestra mezcla estrella. Combinamos las proporciones perfectas de mango, fresa, pina, banano y manzana en un empaque resellable que garantiza frescura. Es nuestro producto mas vendido y el regalo perfecto.',longDescEn:'SILU Premium Mix is our signature blend. We combine the perfect proportions of mango, strawberry, pineapple, banana, and apple in a resealable package that guarantees freshness. It is our best-selling product and the perfect gift.',rating:4.9,reviewCount:628,boughtMonth:310}
];

let cart = {};
let currentDetailId = null;
let currentPack = null;
let currentQty = 1;
let currentCurrency = 'USD';
let currentLanguage = 'es';
const COP_RATE = 4000;

const uiText = {
  es: {
    nav:{inicio:'Inicio',productos:'Productos',nosotros:'Nosotros',beneficios:'Beneficios',contacto:'Contacto',orderNow:'Pedir ahora',whatsapp:'Pedir por WhatsApp'},
    hero:{badge:'100% Natural · Premium',title:'Snacks que te <span class="av">elevan</span> de <span class="am">verdad.</span>',sub:'Fruta deshidratada premium, llena de sabor natural y beneficios reales. Sin azucar anadida, sin conservantes, sin compromisos.',viewProducts:'Ver productos',tag1:'Sin azucar anadida',tag2:'Sin conservantes',tag3:'Envio internacional'},
    sections:{storyTag:'Nuestra historia',storyTitle:'Snacks con <span class="av">proposito</span>',storySub:'Creamos SILU con una mision simple: ofrecer snacks verdaderamente naturales que sepan increible. Sin trucos, sin ingredientes extranos.',contactTag:'Habla con nosotros',contactTitle:'Tienes preguntas?',contactSub:'Estamos aqui para ayudarte.',catalogTag:'Catalogo completo',catalogTitle:'Nuestros productos',catalogSub:'Cada fruta seleccionada con cuidado, deshidratada para preservar todo su sabor y nutricion.'},
    cart:{title:'Tu carrito 🛒',empty:'Tu carrito esta vacio',total:'Total',order:'Pedir por WhatsApp',added:'agregado al carrito'},
    detail:{premium:'SILU Premium',reviews:'Resenas de clientes',related:'Tambien te puede gustar',packLabel:'Tamano / Paquete',descTab:'Descripcion',nutriTab:'Nutricion',shipTab:'Envio',add:'Agregar al carrito',buy:'Comprar por WhatsApp',qty:'Cantidad',seller:'Vendido por',guarantee:'Si no estas satisfecho, te devolvemos tu dinero',stock:'✓ En stock',freeReturn:'✓ Devolucion gratis',delivery:'✓ Entrega en 5-10 dias habiles',freeShip:'✓ Envio gratis en pedidos +$30',bestValue:'Mejor valor',back:'Volver al catalogo',bought:'comprados este mes',verified:'Compra verificada'},
    misc:{consult:'Consulta general',shipping:'Informacion de envio',other:'Otro',sendWa:'Enviar por WhatsApp',messageSent:'Mensaje enviado por WhatsApp',cartEmptyToast:'Tu carrito esta vacio',payQuestion:'Como puedo pagar?',orderIntro:'Hola SILU! Quiero pedir:',checkoutIntro:'Hola SILU! Quiero hacer este pedido:'}
  },
  en: {
    nav:{inicio:'Home',productos:'Products',nosotros:'About',beneficios:'Benefits',contacto:'Contact',orderNow:'Order now',whatsapp:'Order via WhatsApp'},
    hero:{badge:'100% Natural · Premium',title:'Snacks that <span class="av">lift</span> you up <span class="am">for real.</span>',sub:'Premium dried fruit full of natural flavor and real benefits. No added sugar, no preservatives, no compromises.',viewProducts:'View products',tag1:'No added sugar',tag2:'No preservatives',tag3:'International shipping'},
    sections:{storyTag:'Our story',storyTitle:'Snacks with <span class="av">purpose</span>',storySub:'We created SILU with one simple mission: to offer truly natural snacks that taste incredible. No tricks, no strange ingredients.',contactTag:'Talk to us',contactTitle:'Do you have questions?',contactSub:'We are here to help you.',catalogTag:'Full catalog',catalogTitle:'Our products',catalogSub:'Each fruit is carefully selected and dehydrated to preserve its full flavor and nutrition.'},
    cart:{title:'Your cart 🛒',empty:'Your cart is empty',total:'Total',order:'Order via WhatsApp',added:'added to cart'},
    detail:{premium:'SILU Premium',reviews:'Customer reviews',related:'You may also like',packLabel:'Size / Pack',descTab:'Description',nutriTab:'Nutrition',shipTab:'Shipping',add:'Add to cart',buy:'Buy via WhatsApp',qty:'Quantity',seller:'Sold by',guarantee:'If you are not satisfied, we will refund your money',stock:'✓ In stock',freeReturn:'✓ Free returns',delivery:'✓ Delivery in 5-10 business days',freeShip:'✓ Free shipping on orders over $30',bestValue:'Best value',back:'Back to catalog',bought:'bought this month',verified:'Verified purchase'},
    misc:{consult:'General inquiry',shipping:'Shipping information',other:'Other',sendWa:'Send via WhatsApp',messageSent:'Message sent via WhatsApp',cartEmptyToast:'Your cart is empty',payQuestion:'How can I pay?',orderIntro:'Hi SILU! I would like to order:',checkoutIntro:'Hi SILU! I want to place this order:'}
  }
};

const NAV_MAP = {
  inicio: {page:'inicio',section:'section-inicio'},
  productos: {page:'productos',section:null},
  nosotros: {page:'inicio',section:'section-sobre'},
  beneficios: {page:'inicio',section:'section-beneficios'},
  contacto: {page:'inicio',section:'section-contacto'},
};

function goTo(dest) {
  const map = NAV_MAP[dest];
  if (!map) return;
  closeMobile();
  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  const pageEl = document.getElementById('page-' + map.page);
  pageEl.classList.add('active');
  if (map.page === 'productos') renderProducts();
  window.scrollTo({top:0,behavior:'auto'});
  setActiveLink(dest);
  if (map.section) {
    setTimeout(() => {
      const sec = document.getElementById(map.section);
      if (sec) sec.scrollIntoView({behavior:'smooth', block:'start'});
    }, 80);
  }
  setTimeout(observeFadeIn, 100);
}

function t(path) {
  return path.split('.').reduce((acc, key) => acc && acc[key], uiText[currentLanguage]) || path;
}

function formatPrice(value) {
  const amount = currentCurrency === 'COP' ? value * COP_RATE : value;
  return new Intl.NumberFormat(currentLanguage === 'es' ? 'es-CO' : 'en-US', {style:'currency', currency: currentCurrency, maximumFractionDigits: currentCurrency === 'COP' ? 0 : 2}).format(amount);
}

function getProductName(p) {
  return currentLanguage === 'en' ? (p.nameEn || p.name) : p.name;
}

function getProductDesc(p) {
  return currentLanguage === 'en' ? (p.descEn || p.desc) : p.desc;
}

function getProductBadge(p) {
  return currentLanguage === 'en' ? (p.badgeEn || p.badge) : p.badge;
}

function getProductFeatures(p) {
  return currentLanguage === 'en' ? (p.featuresEn || p.features) : p.features;
}

function getProductLongDesc(p) {
  return currentLanguage === 'en' ? (p.longDescEn || p.longDesc) : p.longDesc;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLanguage;
  const navMap = {inicio:'nl-inicio',productos:'nl-productos',nosotros:'nl-nosotros',beneficios:'nl-beneficios',contacto:'nl-contacto'};
  Object.entries(navMap).forEach(([key,id]) => { const el = document.getElementById(id); if (el) el.textContent = t('nav.' + key); });
  const mobileLinks = document.querySelectorAll('#mobile-menu a');
  if (mobileLinks[0]) mobileLinks[0].textContent = t('nav.inicio');
  if (mobileLinks[1]) mobileLinks[1].textContent = t('nav.productos');
  if (mobileLinks[2]) mobileLinks[2].textContent = t('nav.nosotros');
  if (mobileLinks[3]) mobileLinks[3].textContent = t('nav.beneficios');
  if (mobileLinks[4]) mobileLinks[4].textContent = t('nav.contacto');
  if (mobileLinks[5]) mobileLinks[5].textContent = t('nav.whatsapp');
  const navCta = document.getElementById('nav-cta-label'); if (navCta) navCta.textContent = t('nav.orderNow');
  const heroBadge = document.querySelector('.hero-badge'); if (heroBadge) heroBadge.innerHTML = '<span></span>' + t('hero.badge');
  const heroTitle = document.querySelector('.hero-title'); if (heroTitle) heroTitle.innerHTML = t('hero.title');
  const heroSub = document.querySelector('.hero-sub'); if (heroSub) heroSub.textContent = t('hero.sub');
  const heroBtn = document.querySelector('.btn-p'); if (heroBtn) heroBtn.textContent = t('hero.viewProducts');
  const wBtn = document.querySelector('.btn-w'); if (wBtn) wBtn.textContent = t('nav.whatsapp');
  const heroTags = document.querySelectorAll('.hero-tag');
  if (heroTags[0]) heroTags[0].textContent = t('hero.tag1');
  if (heroTags[1]) heroTags[1].textContent = t('hero.tag2');
  if (heroTags[2]) heroTags[2].textContent = t('hero.tag3');
  const sectionTags = document.querySelectorAll('.tag');
  if (sectionTags[1]) sectionTags[1].textContent = t('sections.storyTag');
  if (sectionTags[3]) sectionTags[3].textContent = t('sections.contactTag');
  if (sectionTags[4]) sectionTags[4].textContent = t('sections.catalogTag');
  const sectionTitles = document.querySelectorAll('.section-title');
  if (sectionTitles[1]) sectionTitles[1].innerHTML = t('sections.storyTitle');
  if (sectionTitles[3]) sectionTitles[3].textContent = t('sections.contactTitle');
  if (sectionTitles[4]) sectionTitles[4].textContent = t('sections.catalogTitle');
  const sectionSubs = document.querySelectorAll('.section-sub');
  if (sectionSubs[1]) sectionSubs[1].textContent = t('sections.storySub');
  if (sectionSubs[3]) sectionSubs[3].textContent = t('sections.contactSub');
  if (sectionSubs[4]) sectionSubs[4].textContent = t('sections.catalogSub');
  const formLabels = document.querySelectorAll('#contact-form label');
  if (formLabels[0]) formLabels[0].textContent = currentLanguage === 'en' ? 'Name' : 'Nombre';
  if (formLabels[1]) formLabels[1].textContent = 'Email';
  if (formLabels[2]) formLabels[2].textContent = currentLanguage === 'en' ? 'Subject' : 'Asunto';
  if (formLabels[3]) formLabels[3].textContent = currentLanguage === 'en' ? 'Message' : 'Mensaje';
  const nameInput = document.getElementById('form-name'); if (nameInput) nameInput.placeholder = currentLanguage === 'en' ? 'Your name' : 'Tu nombre';
  const emailInput = document.getElementById('form-email'); if (emailInput) emailInput.placeholder = currentLanguage === 'en' ? 'you@email.com' : 'tu@email.com';
  const msgInput = document.getElementById('form-msg'); if (msgInput) msgInput.placeholder = currentLanguage === 'en' ? 'How can we help you?' : 'Como podemos ayudarte?';
  const asunto = document.getElementById('form-asunto'); if (asunto) { asunto.options[0].text = currentLanguage === 'en' ? 'Place an order' : 'Hacer un pedido'; asunto.options[1].text = t('misc.consult'); asunto.options[2].text = t('misc.shipping'); asunto.options[3].text = t('misc.other'); }
  const submitBtn = document.querySelector('.form-submit'); if (submitBtn) submitBtn.textContent = t('misc.sendWa');
  const cartTitle = document.querySelector('.cart-header h3'); if (cartTitle) cartTitle.textContent = t('cart.title');
  const cartBtn = document.querySelector('.cart-wapp-btn'); if (cartBtn) cartBtn.textContent = t('cart.order');
  const totalLabel = document.querySelector('.ct-label'); if (totalLabel) totalLabel.textContent = t('cart.total');
  const reviewsH2 = document.querySelector('.reviews-section h2'); if (reviewsH2) reviewsH2.textContent = t('detail.reviews');
  const relatedH2 = document.querySelector('.related-section h2'); if (relatedH2) relatedH2.textContent = t('detail.related');
  const backLink = document.querySelector('.back-link'); if (backLink) backLink.textContent = t('detail.back');
  const packLabel = document.querySelector('.packs-label'); if (packLabel) packLabel.textContent = t('detail.packLabel');
  const tabs = document.querySelectorAll('.d-tab'); if (tabs[0]) tabs[0].textContent = t('detail.descTab'); if (tabs[1]) tabs[1].textContent = t('detail.nutriTab'); if (tabs[2]) tabs[2].textContent = t('detail.shipTab');
  const qtyLabel = document.querySelector('.qty-selector label'); if (qtyLabel) qtyLabel.textContent = t('detail.qty');
  const bbInfo = document.querySelectorAll('.bb-info span'); if (bbInfo[0]) bbInfo[0].innerHTML = '<span class="bb-chk">✓</span> ' + t('detail.freeReturn'); if (bbInfo[1]) bbInfo[1].innerHTML = '<span class="bb-chk">✓</span> ' + t('detail.delivery');
  const bbStock = document.querySelector('.bb-stock'); if (bbStock) bbStock.textContent = t('detail.stock');
  const bbButtons = document.querySelectorAll('.bb-btn'); if (bbButtons[0]) bbButtons[0].textContent = t('detail.add'); if (bbButtons[1]) bbButtons[1].textContent = t('detail.buy');
  const bbSeller = document.querySelector('.bb-seller'); if (bbSeller) bbSeller.innerHTML = t('detail.seller') + ' <strong>SILU Official Store</strong>';
  const bbGuarantee = document.querySelector('.bb-guarantee'); if (bbGuarantee) bbGuarantee.textContent = t('detail.guarantee');
}

function refreshUI() {
  applyStaticTranslations();
  renderProducts();
  updateCartUI();
  if (currentDetailId) showDetail(currentDetailId);
}

function setCurrency(currency) {
  currentCurrency = currency;
  const select = document.getElementById('currency-switch');
  if (select) select.value = currency;
  refreshUI();
}

function setLanguage(language) {
  currentLanguage = language;
  const select = document.getElementById('lang-switch');
  if (select) select.value = language;
  refreshUI();
}

function setActiveLink(dest) {
  ['inicio','productos','nosotros','beneficios','contacto'].forEach((id) => {
    const el = document.getElementById('nl-' + id);
    if (el) el.classList.remove('active-link');
  });
  const target = document.getElementById('nl-' + dest);
  if (target) target.classList.add('active-link');
}

function getProductVisualMarkup(p, imageClass, emojiSize) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" class="${imageClass}">`;
  }
  return `<span style="font-size:${emojiSize}">${p.emoji}</span>`;
}

function getCartVisualMarkup(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${getProductName(p)}" class="cart-pack-img">`;
  }
  return p.emoji;
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.innerHTML = products.map((p) => `
    <div class="product-card fade-in" onclick="showDetail(${p.id})">
      <div class="product-img" style="background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]})">
        ${getProductVisualMarkup(p, 'product-pack-img', '4.5rem')}
        ${getProductBadge(p) ? `<span class="product-badge">${getProductBadge(p)}</span>` : ''}
      </div>
      <div class="product-info">
        <div class="product-name">${getProductName(p)}</div>
        <div class="product-desc">${getProductDesc(p)}</div>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.price)}</span>
          <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id},1)">${currentLanguage === 'en' ? '+ Add' : '+ Agregar'}</button>
        </div>
      </div>
    </div>
  `).join('');
  setTimeout(observeFadeIn, 50);
}

function showDetail(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  currentDetailId = id;
  currentPack = p.packs.find((pk) => pk.best) || p.packs[0];
  currentQty = 1;

  document.querySelectorAll('.page').forEach((pg) => pg.classList.remove('active'));
  document.getElementById('page-detalle').classList.add('active');
  window.scrollTo({top:0,behavior:'auto'});
  setActiveLink('productos');
  closeMobile();

  document.getElementById('bc-name').textContent = getProductName(p);
  document.getElementById('dmi-bg').style.background = `linear-gradient(135deg,${p.colors[0]},${p.colors[1]})`;
  document.getElementById('dmi-emoji').innerHTML = getProductVisualMarkup(p, 'detail-pack-img', '9rem');
  document.getElementById('detail-badges').innerHTML =
    (getProductBadge(p) ? `<span class="d-badge mango">${getProductBadge(p)}</span>` : '') +
    `<span class="d-badge verde">${t('detail.premium')}</span>`;
  document.getElementById('d-name').textContent = getProductName(p);
  document.getElementById('d-rating').textContent = p.rating.toFixed(1);
  document.getElementById('d-reviews').textContent = currentLanguage === 'en' ? `(${p.reviewCount} reviews)` : `(${p.reviewCount} resenas)`;
  document.getElementById('d-bought').textContent = `${p.boughtMonth}+ ${t('detail.bought')}`;
  document.getElementById('d-price').textContent = formatPrice(currentPack.price);
  document.getElementById('qty-val').textContent = '1';

  document.getElementById('d-packs').innerHTML = p.packs.map((pk) => `
    <div class="pack-option ${pk === currentPack ? 'active' : ''}" onclick="selectPack(this,${pk.price})">
      ${pk.best ? `<span class="pack-best">${t('detail.bestValue')}</span>` : ''}
      <div class="pack-size">${pk.size}</div>
      <div class="pack-price">${formatPrice(pk.price)}</div>
    </div>
  `).join('');

  updateBBPrice();
  document.getElementById('d-features').innerHTML = getProductFeatures(p).map((f) => `<li>${f}</li>`).join('');
  document.getElementById('tab-desc').innerHTML = `<p>${getProductLongDesc(p)}</p>`;
  document.getElementById('tab-nutri').innerHTML = `<table class="nutri-table"><tbody>${
    Object.entries(p.nutrition).map(([k,v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')
  }</tbody></table>`;

  document.querySelectorAll('.d-tab').forEach((t) => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach((t) => t.classList.remove('active'));
  document.querySelector('.d-tab').classList.add('active');
  document.getElementById('tab-desc').classList.add('active');

  renderReviews(p);
  renderRelated(id);
  setTimeout(observeFadeIn, 80);
}

function selectPack(el, price) {
  document.querySelectorAll('.pack-option').forEach((e) => e.classList.remove('active'));
  el.classList.add('active');
  currentPack = {price};
  updateBBPrice();
}

function updateBBPrice() {
  if (!currentPack) return;
  document.getElementById('d-price').textContent = formatPrice(currentPack.price);
  document.getElementById('bb-price').textContent = formatPrice(currentPack.price * currentQty);
}

function changeQty(delta) {
  currentQty = Math.max(1, Math.min(10, currentQty + delta));
  document.getElementById('qty-val').textContent = String(currentQty);
  updateBBPrice();
}

function addFromDetail() {
  if (!currentDetailId) return;
  addToCart(currentDetailId, currentQty);
}

function buyDetailWapp() {
  const p = products.find((x) => x.id === currentDetailId);
  if (!p) return;
  const total = currentPack.price * currentQty;
  const msg = `${t('misc.orderIntro')}
${p.emoji} ${getProductName(p)} x${currentQty} - ${formatPrice(total)}
${t('misc.payQuestion')}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
}

function switchTab(id, el) {
  document.querySelectorAll('.d-tab').forEach((t) => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach((t) => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}

const reviewData = [
  ['Maria G.','Increiblemente delicioso!','Nunca pense que un snack tan saludable pudiera ser tan rico.'],
  ['Carlos P.','Mi snack favorito del gym','Lo llevo siempre al entrenamiento. Energia natural sin picos de azucar.'],
  ['Andrea M.','Calidad premium','El empaque llega perfecto y el sabor es exactamente como describe.'],
  ['Diego R.','Para toda la familia','Mis hijos son fans totales. Por fin un snack que puedo darles sin culpa.'],
  ['Laura V.','Increible el Mix Premium','Probe el Mix primero y ahora pido de todo. La relacion calidad-precio es excelente.'],
  ['Sebastian C.','Envio rapidisimo','Llego antes de lo esperado y muy bien empacado.']
];

function renderReviews(p) {
  const bars = [76, 15, 6, 2, 1];
  document.getElementById('rs-num').textContent = p.rating.toFixed(1);
  document.getElementById('rs-count').textContent = currentLanguage === 'en' ? `${p.reviewCount} reviews` : `${p.reviewCount} resenas`;
  document.getElementById('rs-bars').innerHTML = bars.map((pct, i) => `
    <div class="rs-bar-row">
      <span class="rs-bar-label">${5 - i} ★</span>
      <div class="rs-bar-track"><div class="rs-bar-fill" style="width:${pct}%"></div></div>
      <span class="rs-bar-pct">${pct}%</span>
    </div>
  `).join('');
  document.getElementById('reviews-grid').innerHTML = reviewData.map(([name, title, text]) => `
    <div class="review-card">
      <div class="rc-header">
        <div class="rc-avatar">${name[0]}</div>
        <div><div class="rc-name">${name}</div><div class="rc-date">${currentLanguage === 'en' ? `${Math.floor(Math.random()*30)+1} days ago` : `hace ${Math.floor(Math.random()*30)+1} dias`}</div></div>
        <div class="rc-stars">★★★★★</div>
      </div>
      <div class="rc-title">${title}</div>
      <div class="rc-text">${text}</div>
      <div class="rc-verified">${t('detail.verified')}</div>
    </div>
  `).join('');
}

function renderRelated(currentId) {
  document.getElementById('related-grid').innerHTML = products
    .filter((p) => p.id !== currentId)
    .slice(0, 4)
    .map((p) => `
      <div class="product-card" onclick="showDetail(${p.id})">
        <div class="product-img" style="height:140px;background:linear-gradient(135deg,${p.colors[0]},${p.colors[1]})">
          ${getProductVisualMarkup(p, 'product-pack-img', '3.5rem')}
        </div>
        <div class="product-info">
          <div class="product-name" style="font-size:.85rem">${getProductName(p)}</div>
          <div class="product-price" style="font-size:1rem;margin-top:4px">${formatPrice(p.price)}</div>
        </div>
      </div>
    `).join('');
}

function addToCart(id, qty = 1) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  cart[id] = (cart[id] || 0) + qty;
  updateCartUI();
  showToast(`${p.emoji} ${getProductName(p)} ${t('cart.added')}`);
}

function updateCartUI() {
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  const badge = document.getElementById('cart-badge');
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
  const items = document.getElementById('cart-items');
  if (total === 0) {
    items.innerHTML = `<div class="cart-empty"><div class="ce-emoji">🛒</div><p>${t('cart.empty')}</p></div>`;
    document.getElementById('cart-total').textContent = formatPrice(0);
    return;
  }
  let html = '';
  let grandTotal = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const p = products.find((x) => x.id == id);
    const sub = p.price * qty;
    grandTotal += sub;
    html += `<div class="cart-item">
      <div class="ci-emoji">${getCartVisualMarkup(p)}</div>
      <div class="ci-info">
        <div class="ci-name">${getProductName(p)}</div>
        <div class="ci-price">${formatPrice(p.price)}</div>
        <div class="ci-controls">
          <button class="ci-btn" onclick="changeCartQty(${id},-1)">-</button>
          <span class="ci-qty">${qty}</span>
          <button class="ci-btn" onclick="changeCartQty(${id},1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${id})">✕</button>
    </div>`;
  }
  items.innerHTML = html;
  document.getElementById('cart-total').textContent = formatPrice(grandTotal);
}

function changeCartQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  updateCartUI();
}

function removeFromCart(id) {
  delete cart[id];
  updateCartUI();
}

function toggleCart() {
  document.getElementById('cart-sidebar').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
}

function checkoutWapp() {
  if (!Object.keys(cart).length) {
    showToast(t('misc.cartEmptyToast'));
    return;
  }
  let lines = t('misc.checkoutIntro') + '\n';
  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const p = products.find((x) => x.id == id);
    const sub = p.price * qty;
    total += sub;
    lines += `${p.emoji} ${getProductName(p)} x${qty} - ${formatPrice(sub)}\n`;
  }
  lines += `${t('cart.total')}: ${formatPrice(total)}\n${t('misc.payQuestion')}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(lines), '_blank');
}

function submitForm(e) {
  e.preventDefault();
  const name = document.getElementById('form-name').value;
  const email = document.getElementById('form-email').value;
  const asunto = document.getElementById('form-asunto').value;
  const msg = document.getElementById('form-msg').value;
  window.open('https://wa.me/?text=' + encodeURIComponent(`${currentLanguage === 'en' ? 'Hi SILU!' : 'Hola SILU!'}\n${currentLanguage === 'en' ? 'Name' : 'Nombre'}: ${name}\nEmail: ${email}\n${currentLanguage === 'en' ? 'Subject' : 'Asunto'}: ${asunto}\n\n${msg}`), '_blank');
  document.getElementById('contact-form').reset();
  showToast(t('misc.messageSent'));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function toggleMobile() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

function closeMobile() {
  document.getElementById('mobile-menu').classList.remove('open');
}

window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
});

function observeFadeIn() {
  const els = document.querySelectorAll('.page.active .fade-in:not(.visible)');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, {threshold:0.1});
  els.forEach((el) => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  const langSwitch = document.getElementById('lang-switch');
  const currencySwitch = document.getElementById('currency-switch');
  if (langSwitch) langSwitch.value = currentLanguage;
  if (currencySwitch) currencySwitch.value = currentCurrency;
  refreshUI();
  setActiveLink('inicio');
  observeFadeIn();
});
