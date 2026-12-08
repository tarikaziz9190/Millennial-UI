/* Millennial Corporate: product list used by index.html, shop.html and product.html.
   Edit a product here and all three pages follow.
   images : put the files in the images folder, e.g. images:['images/polo-1.jpg','images/polo-2.jpg']  (first one = card photo)
   optional: desc:'', features:[[iconPath,title,text]], specs:[[label,value]], care:[[label,text]],
             chart:[['Size','Chest',...],['S',96,...]], soldOut:['XXL'], tags:[], daraz:'https://...' */
window.MC={
COLORS:{Black:"#111827",Navy:"#1e3a8a",White:"#e5e7eb",Grey:"#6b7280",Olive:"#4d5d3a",Sky:"#38a3dc"},
NEW:["Turbo-Glide Windbreaker","Racing Pulse Windbreaker","Performance Sports Cap","Thermal Winter Jacket","Classic Pullover Hoodie","Heavyweight Essential Tee","Tech Fleece Joggers","Everyday Polo"],
BEST:["Classic Pullover Hoodie","Performance Sports Cap","Racing Pulse Windbreaker","Heavyweight Essential Tee","Thermal Winter Jacket","Tech Fleece Joggers","Turbo-Glide Windbreaker","Everyday Polo"],
PRODUCTS:[
{"name":"Turbo-Glide Windbreaker","dept":"Men","cat":"Windbreakers","price":2490,"old":2990,"code":"MC-WB-0142","stock":24,"colors":["Black","Navy","Olive","Grey","Sky"],"sizes":["S","M","L","XL","XXL"],"images":["images/turbo-glide-windbreaker-1.jpg"],"soldOut":["XXL"],"desc":"The Turbo-Glide is an ultra-light windbreaker with a water-repellent finish and a clean, athletic cut. It packs into its own pocket, so it rides in a bag all day and is ready when the weather turns.","features":[["M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z","Water-repellent shell","Light ripstop with a DWR finish. Dries fast."],["M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7","Wind-proof fit","Elastic cuffs and hem block the wind."],["M12 3a7 7 0 0 0-7 7v4l-2 4h18l-2-4v-4a7 7 0 0 0-7-7zM9 14c0-2 1-3 3-3s3 1 3 3","Adjustable hood","Drawcord hood that stays put."],["M4 11a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM9 13h6","Zip pockets","Two secure pockets for phone and keys."],["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3","Reflective detail","Reflective back print for night visibility."],["M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8","Packable","Folds into its own pocket."]],"specs":[["Fabric","100% polyester ripstop"],["Lining","Breathable mesh"],["Fit","Regular fit"],["Closure","Full-length zip"],["Hood","Adjustable drawcord"],["Pockets","2 zip pockets"],["Water resistance","DWR coating (light rain)"],["Weight","Approx. 310 g (size M)"]],"care":[["Wash","Machine wash cold, gentle cycle"],["Dry","Hang dry. Do not tumble dry"],["Iron","Low heat only, never on the print"],["Avoid","No bleach, no dry cleaning"]],"chart":[["Size","Chest","Length","Shoulder","Sleeve"],["S",96,68,44,62],["M",100,70,45.5,63],["L",104,72,47,64],["XL",108,74,48.5,65],["XXL",112,76,50,66]],"tags":["Water-repellent","Packable","Lightweight"]},
{"name":"Thermal Winter Jacket","dept":"Men","cat":"Jackets","price":3990,"old":4590,"code":"MC-JA-0101","stock":24,"colors":["Navy","Grey","Sky"],"sizes":["M","L","XL","XXL"],"images":[]},
{"name":"Classic Pullover Hoodie","dept":"Men","cat":"Hoodies","price":1890,"old":0,"code":"MC-HO-0102","stock":24,"colors":["White","Olive"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Performance Sports Cap","dept":"Men","cat":"Caps","price":690,"old":0,"code":"MC-CA-0103","stock":24,"colors":["Grey","Sky","Navy"],"sizes":["Free"],"images":[]},
{"name":"Heavyweight Essential Tee","dept":"Men","cat":"T-Shirts","price":890,"old":0,"code":"MC-TS-0104","stock":24,"colors":["Olive","Black"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Everyday Polo","dept":"Men","cat":"Polo Shirts","price":1190,"old":0,"code":"MC-PO-0105","stock":24,"colors":["Sky","Navy","Grey"],"sizes":["M","L","XL","XXL"],"images":[]},
{"name":"Tech Fleece Joggers","dept":"Men","cat":"Joggers","price":1490,"old":1790,"code":"MC-JO-0106","stock":24,"colors":["Black","White"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Racing Pulse Windbreaker","dept":"Men","cat":"Windbreakers","price":2390,"old":0,"code":"MC-WI-0107","stock":24,"colors":["Navy","Grey","Sky"],"sizes":["M","L","XL","XXL"],"images":[]},
{"name":"Cropped Zip Hoodie","dept":"Women","cat":"Hoodies","price":1790,"old":0,"code":"MC-HO-0108","stock":24,"colors":["White","Olive"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Lightweight Windbreaker","dept":"Women","cat":"Windbreakers","price":2290,"old":0,"code":"MC-WI-0109","stock":24,"colors":["Grey","Sky","Navy"],"sizes":["M","L","XL","XXL"],"images":[]},
{"name":"Quilted Winter Jacket","dept":"Women","cat":"Jackets","price":3790,"old":4290,"code":"MC-JA-0110","stock":24,"colors":["Olive","Black"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Studio Sports Cap","dept":"Women","cat":"Caps","price":690,"old":0,"code":"MC-CA-0111","stock":24,"colors":["Sky","Navy","Grey"],"sizes":["Free"],"images":[]},
{"name":"Fitted Everyday Tee","dept":"Women","cat":"Tops","price":790,"old":0,"code":"MC-TO-0112","stock":24,"colors":["Black","White"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"High-Waist Leggings","dept":"Women","cat":"Leggings","price":1390,"old":0,"code":"MC-LE-0113","stock":24,"colors":["Navy","Grey","Sky"],"sizes":["M","L","XL","XXL"],"images":[]},
{"name":"Matching Co-ord Set","dept":"Women","cat":"Co-ords","price":2490,"old":2890,"code":"MC-CO-0114","stock":24,"colors":["White","Olive"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Canvas Tote Bag","dept":"Women","cat":"Accessories","price":590,"old":0,"code":"MC-AC-0115","stock":24,"colors":["Grey","Sky","Navy"],"sizes":["Free"],"images":[]},
{"name":"Essential Hoodie","dept":"Unisex","cat":"Hoodies","price":1790,"old":0,"code":"MC-HO-0116","stock":24,"colors":["Olive","Black"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Classic Logo Cap","dept":"Unisex","cat":"Caps","price":650,"old":0,"code":"MC-CA-0117","stock":24,"colors":["Sky","Navy","Grey"],"sizes":["Free"],"images":[]},
{"name":"Oversized Street Tee","dept":"Unisex","cat":"T-Shirts","price":950,"old":0,"code":"MC-TS-0118","stock":24,"colors":["Black","White"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Packable Windbreaker","dept":"Unisex","cat":"Windbreakers","price":2190,"old":2590,"code":"MC-WI-0119","stock":24,"colors":["Navy","Grey","Sky"],"sizes":["M","L","XL","XXL"],"images":[]},
{"name":"Relaxed Joggers","dept":"Unisex","cat":"Joggers","price":1390,"old":0,"code":"MC-JO-0120","stock":24,"colors":["White","Olive"],"sizes":["S","M","L","XL"],"images":[]},
{"name":"Knit Beanie","dept":"Unisex","cat":"Beanies","price":450,"old":0,"code":"MC-BE-0121","stock":24,"colors":["Grey","Sky","Navy"],"sizes":["Free"],"images":[]},
{"name":"Everyday Backpack","dept":"Unisex","cat":"Bags","price":1990,"old":0,"code":"MC-BA-0122","stock":24,"colors":["Olive","Black"],"sizes":["Free"],"images":[]},
{"name":"Sports Socks (3 pack)","dept":"Unisex","cat":"Accessories","price":390,"old":0,"code":"MC-AC-0123","stock":24,"colors":["Sky","Navy","Grey"],"sizes":["Free"],"images":[]},
{"name":"Kids Everyday Cap","dept":"Child","cat":"Caps","price":490,"old":0,"code":"MC-CA-0124","stock":24,"colors":["Black","White"],"sizes":["Free"],"images":[]},
{"name":"Kids Pullover Hoodie","dept":"Child","cat":"Hoodies","price":1290,"old":0,"code":"MC-HO-0125","stock":24,"colors":["Navy","Grey","Sky"],"sizes":["6Y","8Y","10Y"],"images":[]},
{"name":"Kids Graphic Tee","dept":"Child","cat":"T-Shirts","price":590,"old":0,"code":"MC-TS-0126","stock":24,"colors":["White","Olive"],"sizes":["4Y","6Y","8Y","10Y"],"images":[]},
{"name":"Kids Puffer Jacket","dept":"Child","cat":"Jackets","price":2490,"old":2890,"code":"MC-JA-0127","stock":24,"colors":["Grey","Sky","Navy"],"sizes":["6Y","8Y","10Y"],"images":[]},
{"name":"Kids Jogger Pants","dept":"Child","cat":"Joggers","price":990,"old":0,"code":"MC-JO-0128","stock":24,"colors":["Olive","Black"],"sizes":["4Y","6Y","8Y","10Y"],"images":[]},
{"name":"Kids Tee + Short Set","dept":"Child","cat":"Sets","price":1190,"old":0,"code":"MC-SE-0129","stock":24,"colors":["Sky","Navy","Grey"],"sizes":["6Y","8Y","10Y"],"images":[]},
{"name":"Kids Windbreaker","dept":"Child","cat":"Windbreakers","price":1690,"old":0,"code":"MC-WI-0130","stock":24,"colors":["Black","White"],"sizes":["4Y","6Y","8Y","10Y"],"images":[]},
{"name":"Kids School Backpack","dept":"Child","cat":"Accessories","price":1190,"old":0,"code":"MC-AC-0131","stock":24,"colors":["Navy","Grey","Sky"],"sizes":["Free"],"images":[]}
]};
MC.slug=function(n){return n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')};
MC.url=function(p){return 'product.html?p='+MC.slug(p.name)};
MC.get=function(n){return MC.PRODUCTS.filter(function(p){return p.name===n||MC.slug(p.name)===n})[0]};
/* card row used by the landing page: [name, category, price, old price, link, image] */
MC.row=function(p){var f=function(n){return n?'\u09f3'+n.toLocaleString('en-US'):''};return [p.name,p.cat,f(p.price),f(p.old),MC.url(p),p.images[0]||'']};

/* hand-picked lists: shop.html?pick=<key>. Add or remove product names here. */
MC.PICKS={
'winter-ready':{title:'Winter Ready',items:['Thermal Winter Jacket','Quilted Winter Jacket','Kids Puffer Jacket','Classic Pullover Hoodie','Essential Hoodie','Knit Beanie']},
'sports-gym':{title:'Sports & Gym',items:['Performance Sports Cap','Studio Sports Cap','Tech Fleece Joggers','Relaxed Joggers','High-Waist Leggings','Sports Socks (3 pack)']}
};
