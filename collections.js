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
