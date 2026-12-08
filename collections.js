/* Millennial Corporate: ONE place for Handpicked, Our Collection and Categories.
   Edit the lists below and everything follows:
     - the Collection menu (header + mobile drawer) on every page
     - the Shop menu: Department, Top Categories, Label
     - the Top Picks, Our Collections and Shop by Categories sections on index.html
   Each item: name, small (label above the name), href, img (card photo), th (48px menu thumbnail, optional),
              w/h (photo size), pos (optional object-position), acc (optional accent colour).
   The homepage layout has fixed slots: Top Picks = 3, Our Collections = 3, Categories = 7 (first 4 show, rest open with See more).
   Keep the same number of items in each list. */
(function () {
  var D = window.MC_NAV = {
    handpicked: [
      { name: 'New Arrivals', small: 'Just Dropped', href: 'shop.html?tag=new', img: 'images/handpicked-new-drops.jpg', th: 'images/thumbs/hp-new-arrivals.jpg', w: 1100, h: 1100 },
      { name: 'Caps', small: 'Everyday', href: 'shop.html?cat=Caps', img: 'images/handpicked-caps.jpg', th: 'images/thumbs/hp-caps.jpg', w: 889, h: 500 },
      { name: 'Windbreakers', small: 'Lightweight', href: 'shop.html?cat=Windbreakers', img: 'images/handpicked-windbreakers.jpg', th: 'images/thumbs/hp-windbreakers.jpg', w: 827, h: 465 }
    ],
    collections: [
      { name: 'Lightweight Windbreaker', small: 'Season 2026 / 2027', href: 'product.html?p=lightweight-windbreaker', img: 'images/collection-winter-ready.jpg', th: 'images/thumbs/oc-lightweight-windbreaker.jpg', w: 900, h: 1125, acc: '#2d95d6' },
      { name: 'Turbo-Glide Windbreaker', small: 'Riders Choice', href: 'product.html?p=turbo-glide-windbreaker', img: 'images/collection-turbo-glide.jpg', th: 'images/thumbs/oc-turbo-glide-windbreaker.jpg', w: 768, h: 1024, acc: '#3a63b3' },
      { name: 'Signature Windbreaker', small: 'Sports & Gym Essentials', href: 'shop.html?cat=Windbreakers', img: 'images/collection-signature.jpg', th: 'images/thumbs/oc-signature-windbreaker.jpg', w: 864, h: 1037, acc: '#2a6fb7' }
    ],
    categories: [
      { name: 'Riding Gear', small: 'Ride safe', href: 'shop.html?cat=Riding%20Gear', img: 'images/cat-riding-gear.jpg', w: 800, h: 800, acc: '#2a6fb7' },
      { name: 'Windbreaker', small: 'Lightweight', href: 'shop.html?cat=Windbreakers', img: 'images/cat-windbreaker.jpg', w: 800, h: 800, pos: '50% 6%', acc: '#2d95d6' },
      { name: 'Hoodie', small: 'Everyday', href: 'shop.html?cat=Hoodies', img: 'images/cat-hoodie.jpg', w: 800, h: 800, acc: '#3a63b3' },
      { name: 'Bags', small: 'Carry & protect', href: 'shop.html?cat=Bags', img: 'images/cat-bags.jpg', w: 800, h: 800, acc: '#2a6fb7' },
      { name: 'Jacket', small: 'Cold weather', href: 'shop.html?cat=Jackets', img: 'images/cat-jacket.jpg', w: 800, h: 800, acc: '#2d95d6' },
      { name: 'Head Gear', small: 'Cover up', href: 'shop.html?cat=Head%20Gear', img: 'images/cat-head-gear.jpg', w: 800, h: 759, acc: '#3a63b3' },
      { name: 'Windjacket', small: 'Wind & weather', href: 'shop.html?cat=Windjacket', img: 'images/cat-windjacket.jpg', w: 800, h: 800, pos: '50% 4%', acc: '#2a6fb7' }
    ],
    departments: [
      ['Men', 'shop.html?dept=Men'],
      ['Women', 'shop.html?dept=Women'],
      ['Unisex', 'shop.html?dept=Unisex'],
      ['Child', 'shop.html?dept=Child']
    ],
    labels: [
      ['New Arrival', 'shop.html?tag=new'],
      ['Best Sellers', 'shop.html?tag=best']
    ],
    /* mobile menu: Categories & Subcategories (same groups as the shop filter) */
    groups: [
      ['Outerwear', ['Windbreakers', 'Jackets']],
      ['Tops & Tees', ['Hoodies', 'T-Shirts', 'Polo Shirts', 'Tops']],
      ['Bottoms', ['Joggers', 'Leggings']],
      ['Matching Sets', ['Co-ords', 'Sets']],
      ['Headwear', ['Caps', 'Beanies']],
      ['Accessories', ['Accessories', 'Bags']]
    ],
    quick: [
      ['New Arrival', 'shop.html?tag=new'],
      ['Best Sellers', 'shop.html?tag=best'],
      ['Explore Our Store', 'stores.html'],
      ['Size & Care Guide', 'size-guide.html'],
      ['Returns & Cancellation', 'returns.html'],
      ['FAQ', 'faq.html']
    ],
    sorting: [
      ['Price: low to high', 'shop.html?sort=lo'],
      ['Price: high to low', 'shop.html?sort=hi']
    ]
  };

  function e(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var AR = '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>';

  /* ---------- header menus ---------- */
  function mi(c) {
    return '<a class="mi" href="' + e(c.href) + '"><img src="' + e(c.th || c.img) + '" alt="" width="48" height="48" loading="lazy" decoding="async"><span><small>' + e(c.small) + '</small><b>' + e(c.name) + '</b></span></a>';
  }
  function collectionHTML() {
    return '<div class="mg"><a class="mh" href="index.html#handpicked">Handpicked</a>' + D.handpicked.map(mi).join('') + '</div>' +
           '<div class="mg"><a class="mh" href="index.html#collections">Our Collection</a>' + D.collections.map(mi).join('') + '</div>';
  }
  function group(title, href, links) {
    return '<div class="mg"><a class="mh" href="' + e(href) + '">' + e(title) + '</a>' +
      links.map(function (l) { return '<a href="' + e(l[1]) + '">' + e(l[0]) + '</a>'; }).join('') + '</div>';
  }
  function shopHTML() {
    return group('Department', 'shop.html', D.departments) +
           group('Top Categories', 'index.html#categories', D.categories.map(function (c) { return [c.name, c.href]; })) +
           group('Label', 'shop.html', D.labels);
  }
  /* ---------- mobile drawer: Home, Collection, Categories, Department, Quick Link, Price Sorting, Supply / Wholesale / Manufacturing ---------- */
  function lk(l) { return '<a class="mq" href="' + e(l[1]) + '">' + e(l[0]) + '</a>'; }
  function drawerHTML() {
    var cats = D.groups.map(function (g) {
      return '<details><summary class="sub">' + e(g[0]) + '</summary>' +
        '<a class="mq" href="shop.html?cat=' + encodeURIComponent(g[1].join(',')) + '">All ' + e(g[0]) + '</a>' +
        g[1].map(function (c) { return lk([c, 'shop.html?cat=' + encodeURIComponent(c)]); }).join('') + '</details>';
    }).join('');
    return '<a href="index.html">Home</a>' +
      '<details data-nav="collection"><summary>Collection</summary></details>' +
      '<details><summary>Categories &amp; Subcategories</summary>' + cats + '</details>' +
      '<details><summary>Department</summary>' + D.departments.map(lk).join('') + '</details>' +
      '<details><summary>Quick Link</summary>' + D.quick.map(lk).join('') + '</details>' +
      '<details><summary>Price Sorting</summary>' + D.sorting.map(lk).join('') + '</details>' +
      '<a href="supply-chain.html">Supply Chain</a><a href="wholesale.html">Wholesale</a><a href="manufacturing.html">Manufacturing</a>';
  }
  function fillDrawer() { var d = document.getElementById('dr'); if (d) d.innerHTML = drawerHTML(); }

  function fillMenus() {
    var h = { collection: collectionHTML(), shop: shopHTML() };
    [].forEach.call(document.querySelectorAll('.menu.mega[data-nav]'), function (m) { m.innerHTML = h[m.getAttribute('data-nav')] || ''; });
    [].forEach.call(document.querySelectorAll('details[data-nav]'), function (d) {
      var old = d.querySelector('[data-fill]'); if (old) old.remove();
      var w = document.createElement('div'); w.setAttribute('data-fill', '1');
      w.innerHTML = h[d.getAttribute('data-nav')] || ''; d.appendChild(w);
    });
  }

  /* ---------- homepage sections ---------- */
  function img(c, extra) {
    return '<img src="' + e(c.img) + '"' + (c.pos ? ' style="object-position:' + e(c.pos) + '"' : '') + ' alt="" width="' + c.w + '" height="' + c.h + '" loading="lazy" decoding="async">';
  }
  function bn(c, i) {
    return '<a class="bn b' + (i + 1) + '" href="' + e(c.href) + '" aria-label="' + e(c.name) + '">' + img(c) +
      '<div class="t"><div><small>' + e(c.small) + '</small><b>' + e(c.name) + '</b></div><span class="ar">' + AR + '</span></div></a>';
  }
  function kc(c, i) {
    return '<a class="kc k' + (i + 1) + '" href="' + e(c.href) + '" style="--acc:' + e(c.acc || '#2a6fb7') + '" aria-label="' + e(c.name) + '">' + img(c) +
      '<span class="no" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
      '<div class="t"><small>' + e(c.small) + '</small><b>' + e(c.name) + '</b><span class="k-cta">Explore<i>' + AR + '</i></span></div></a>';
  }
  function cat(c, i) {
    return '<a class="cat c' + (i + 1) + '" href="' + e(c.href) + '" style="--acc:' + e(c.acc || '#2a6fb7') + '" aria-label="' + e(c.name) + '">' + img(c) +
      '<div class="t"><div><small>' + e(c.small) + '</small><b>' + e(c.name) + '</b></div><span class="ar">' + AR + '</span></div></a>';
  }
  function fillSections() {
    var g = document.getElementById('pgrid'); if (g) g.innerHTML = D.handpicked.map(bn).join('');
    g = document.getElementById('kgrid'); if (g) g.innerHTML = D.collections.map(kc).join('');
    var a = document.getElementById('cgrid'), b = document.getElementById('cx');
    if (a) a.innerHTML = D.categories.slice(0, 4).map(cat).join('');
    if (b) b.innerHTML = D.categories.slice(4).map(function (c, i) { return cat(c, i + 4); }).join('');
  }

  /* ---------- menu styles (shop menu has three columns) ---------- */
  var st = document.createElement('style');
  st.textContent = 'nav.links .menu.mega[data-nav="shop"]{grid-template-columns:repeat(3,minmax(0,1fr));width:600px}' +
    'nav.links .menu.mega .mg>a:not(.mh):not(.mi){padding:9px 10px;border-radius:10px;white-space:nowrap;color:var(--muted)}' +
    'nav.links .menu.mega .mg>a:not(.mh):not(.mi):hover{background:var(--panel);color:var(--text)}';
  document.head.appendChild(st);

  fillDrawer();
  fillMenus();
  fillSections();
})();

/* mobile menu: side drawer at 70% width, tap the dimmed area to close */
(function(){
  var s=document.createElement('style');
  s.textContent='@media (max-width:820px){.drawer{left:auto!important;right:0!important;width:70vw!important;min-width:250px;transform:translateX(100%)!important;border-left:1px solid rgba(150,195,240,.14);box-shadow:0 0 0 100vmax rgba(3,8,16,.55);transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .25s,visibility .25s!important}.drawer.open{transform:none!important}.drawer a{font-size:1.05rem!important}.drawer summary{font-size:1.05rem!important}.drawer details a.mq,.drawer details a{font-size:.72rem!important}.drawer summary{padding:11px 4px!important;font-size:.8rem!important}.drawer details summary.sub{padding:8px 6px!important;font-size:.76rem!important}.drawer details a,.drawer details a.mq{padding:8px 12px!important}.drawer details a.mi{padding:4px 6px!important;gap:8px!important}.drawer details a.mi b{font-size:.66rem!important}.drawer details a.mi small{font-size:6px!important}.drawer a.mi img{width:29px!important;height:29px!important;border-radius:6px!important}.drawer details a.mg-h,.drawer details a.mh{padding:8px 12px 3px!important;font-size:.58rem!important}.drawer>a{padding:11px 4px!important;font-size:.8rem!important}.drawer details details{margin-left:6px}}';
  document.head.appendChild(s);
  document.addEventListener('click',function(e){
    var d=document.getElementById('dr');
    if(d&&d.classList.contains('open')&&!e.target.closest('#dr,#bg')){var b=document.getElementById('bg');if(b)b.click();}
  });
})();

/* mobile: compact form dropdowns (select), ~40% smaller */
(function(){
  var s=document.createElement('style');
  s.textContent='@media (max-width:820px){select{height:27px!important;min-height:0!important;font-size:11px!important;line-height:1!important;padding:0 20px 0 8px!important;border-radius:7px!important;background-position:right 7px center!important;background-size:9px 6px!important}'+
  '#lines select,.mcs select,.mcp .mcs select{height:20px!important;font-size:10px!important;padding:0 14px 0 2px!important}'+
  '#pfs:disabled select{padding:0!important;height:30px!important;font-size:13px!important}}';
  document.head.appendChild(s);
})();

/* floating Messenger + WhatsApp buttons (bottom right, every page) */
(function(){
  var WA_NUMBER='8801317201109';                        /* WhatsApp number, country code first, no + */
  var MESSENGER_URL='https://m.me/YOUR_PAGE_USERNAME';  /* your Facebook page: https://m.me/<page-username> */
  var s=document.createElement('style');
  s.textContent='.mcfab{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:65;display:flex;flex-direction:column;gap:12px}'+
  '.mcfab a{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:#fff;box-shadow:0 10px 24px -8px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.12) inset;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}'+
  '.mcfab a:hover,.mcfab a:active{transform:translateY(-3px) scale(1.06)}'+
  '.mcfab svg{width:26px;height:26px;fill:#fff;display:block}'+
  '.mcfab .fm{background:linear-gradient(135deg,#00b2ff,#006aff 55%,#a334fa)}'+
  '.mcfab .fw{background:#25d366}'+
  '.tc-top{bottom:calc(16px + 128px + env(safe-area-inset-bottom,0px))!important}'+
  '@media (max-width:820px){.mcfab{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));gap:10px}.mcfab a{width:44px;height:44px}.mcfab svg{width:22px;height:22px}.tc-top{bottom:calc(12px + 108px + env(safe-area-inset-bottom,0px))!important;right:12px!important}}'+
  '@media print{.mcfab{display:none}}';
  document.head.appendChild(s);
  var d=document.createElement('div');d.className='mcfab';
  d.innerHTML='<a class="fm" href="'+MESSENGER_URL+'" target="_blank" rel="noopener" aria-label="Message us on Messenger"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.24 0 0 4.952 0 11.64c0 3.5 1.44 6.52 3.78 8.6.2.18.32.44.32.7l.07 2.14c.02.68.72 1.12 1.34.85l2.39-1.05c.2-.09.42-.1.63-.05 1.1.3 2.27.46 3.47.46 6.76 0 12-4.95 12-11.64S18.76 0 12 0zm7.2 8.96l-3.52 5.58c-.56.88-1.74 1.1-2.58.48l-2.8-2.1a.72.72 0 00-.86 0l-3.78 2.87c-.5.38-1.16-.22-.82-.75l3.52-5.58c.56-.88 1.74-1.1 2.58-.48l2.8 2.1c.26.2.6.2.86 0l3.78-2.87c.5-.38 1.16.22.82.75z"/></svg></a>'+
  '<a class="fw" href="https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent('Hello Millennial, I need some help.')+'" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.497.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.714.306 1.272.489 1.705.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.696.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>';
  document.body.appendChild(d);
})();
