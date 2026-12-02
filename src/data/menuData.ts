import { MenuCategory } from '../types';

export const menuData: MenuCategory[] = [
  {
    category_id: "breakfast",
    category_name_tr: "Kahvaltılar & Yumurtalar",
    category_name_en: "Breakfasts & Eggs",
    items: [
      {
        id: "b1",
        name_tr: "Serpme Köy Kahvaltısı (2 Kişilik)",
        name_en: "Traditional Village Spread Breakfast (for 2)",
        price: 580,
        is_popular: true,
        is_chef_pick: true,
        serves: "2 Kişilik / For 2",
        description_tr: "2 adet sıcak sac böreği, 1 adet peynirli sıkma dürüm, kaşar peyniri, tulum peyniri, basma peynir, salamura peynir, siyah ve yeşil zeytin, söğüş tabağı, 2 çeşit el yapımı mevsim reçeli, bal, köy kaymağı veya yayık tereyağı, tahin, üzüm pekmezi, bakır sahanda köy yumurtası, acılı ezme, odun ateşinde pişmiş sıcak lavaş ve semaverde sınırsız çay.",
        description_en: "2 hot crisp sac flatbreads, 1 cheese sıkma wrap, artisanal cheese board (kaşar, aged tulum, basma, brine cheese), black & green olives, crisp farm salad, 2 homemade seasonal jams, pure honeycomb & clotted cream or churned butter, sesame tahini with grape molasses, copper-pan free-range eggs, spicy tomato ezme, wood-fired lavaş flatbread and unlimited Turkish tea.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)", "Yumurta (Egg)", "Susam (Sesame)"],
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "b2",
        name_tr: "Klasik Tek Kişilik Kahvaltı",
        name_en: "Classic Single Breakfast Plate",
        price: 290,
        is_popular: false,
        serves: "1 Kişilik / For 1",
        description_tr: "Kaşar peyniri, tulum peyniri, basma peynir, zeytin çeşitleri, domates-salatalık söğüş, ev reçeli, bal, kaymak/tereyağı, tahin, pekmez, haşlanmış veya sahanda yumurta ve sıcak lavaş.",
        description_en: "Kaşar cheese, aged tulum, basma cheese, mixed olives, tomato-cucumber salad, homemade fruit preserve, natural honey, clotted cream or butter, tahini with molasses, choice of boiled or sunny egg, and warm lavaş flatbread.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)", "Yumurta (Egg)", "Susam (Sesame)"],
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "b3",
        name_tr: "Geleneksel Menemen",
        name_en: "Traditional Turkish Menemen",
        price: 160,
        is_popular: true,
        is_vegetarian: true,
        description_tr: "Odun ateşinde pişirilmiş sulu tarla domatesleri, tatlı yeşil köy biberleri, taze tereyağı ve çiftlik yumurtası. İsteğe göre kaşar ilaveli.",
        description_en: "Simmered summer field tomatoes, sweet green peppers, country butter, and scrambled farm eggs served sizzling in a copper skillet.",
        allergens: ["Yumurta (Egg)", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "b4",
        name_tr: "Kavurmalı Yumurta",
        name_en: "Fried Eggs with Braised Beef (Kavurma)",
        price: 220,
        is_popular: true,
        description_tr: "Kendi yağında saatlerce pişmiş dana kavurma üzerine kırılmış çift köy yumurtası, pul biber ve kekik aroması.",
        description_en: "Slow-braised tender beef kavurma gently fried in its own savory juices with farm eggs and mild red pepper flakes.",
        allergens: ["Yumurta (Egg)"],
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "b5",
        name_tr: "Sucuklu Yumurta",
        name_en: "Fried Eggs with Spicy Turkish Sucuk",
        price: 190,
        description_tr: "Özel baharatlı kasap sucuğu dilimleri ve sahanda tereyağlı köy yumurtası.",
        description_en: "Thick-cut artisanal spiced Turkish beef sucuk pan-seared with golden butter and fresh eggs.",
        allergens: ["Yumurta (Egg)"],
        image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "b6",
        name_tr: "Sahanda Tereyağlı Köy Yumurtası",
        name_en: "Sunny-Side Pan-Fried Farm Eggs",
        price: 130,
        is_vegetarian: true,
        description_tr: "Halis yayık tereyağında bakır tavada pişirilmiş iki adet taze köy yumurtası.",
        description_en: "Two fresh free-range eggs fried sunny-side up in pure churned butter inside a traditional copper pan.",
        allergens: ["Yumurta (Egg)", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "b7",
        name_tr: "Çıtır Patates Kızartması",
        name_en: "Crispy Golden Niğde Potatoes",
        price: 110,
        is_vegetarian: true,
        description_tr: "Meşhur Niğde patateslerinden el kesimi, altın sarısı çıtır kızartma tabağı.",
        description_en: "Hand-cut famous local Niğde potatoes fried to a crisp golden finish with seasoned sea salt.",
        allergens: [],
        image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    category_id: "flatbreads",
    category_name_tr: "Sac Börekleri & Hamur İşleri",
    category_name_en: "Sac Flatbreads & Pastries",
    items: [
      {
        id: "f1",
        name_tr: "Geleneksel Gözleme",
        name_en: "Traditional Handcrafted Gözleme",
        price: 150,
        is_popular: true,
        is_vegetarian: true,
        description_tr: "İnce açılmış el yufkası içerisine köy peyniri, taze ıspanak veya baharatlı patates harcı konularak sacda tereyağıyla kızartılır.",
        description_en: "Hand-rolled ultra-thin artisan dough layered with village cheese, garden spinach, or spiced potato, griddled with melted butter.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "f2",
        name_tr: "Niğde Usulü Sıkma Dürüm",
        name_en: "Traditional Sıkma Flatbread Roll",
        price: 120,
        is_popular: true,
        is_vegetarian: true,
        description_tr: "Sıcacık sac lavaşına sarılmış tulum ve basma peyniri, ince doğranmış soğan, nane ve taze tereyağı lezzeti.",
        description_en: "Hot griddled flatbread wrapped tightly with aged tulum & basma cheese, spring onion, fresh mint, and village butter.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "f3",
        name_tr: "Sac Böreği (Peynirli / Patatesli / Ispanaklı)",
        name_en: "Rustic Sac Börek (Cheese / Potato / Spinach)",
        price: 140,
        is_vegetarian: true,
        description_tr: "Sacın yüksek hararetinde kabaran, dışı çıtır içi yumuşacık Yörük mutfağının baş tacı böreği.",
        description_en: "Puffed golden pastry baked over high iron heat with a crisp flaky crust and generous fillings.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "f4",
        name_tr: "Özel Niğde Damat Böreği",
        name_en: "Traditional Damat (Groom's) Pastry",
        price: 170,
        is_chef_pick: true,
        description_tr: "Kutlamalara ve damat sofralarına özel, incecik katmanlar arasına baharatlı zırh kıyması veya zengin köy peyniri harcıyla nar gibi pişen börek.",
        description_en: "A celebrated festive regional specialty, layered with delicately seasoned minced beef or artisan cheeses and baked until deeply golden.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    category_id: "mains",
    category_name_tr: "Ana Yemekler & Kavurmalar",
    category_name_en: "Main Dishes & Sizzling Skillets",
    items: [
      {
        id: "m1",
        name_tr: "Odun Ateşinde Saç Kavurma",
        name_en: "Wood-Fired Saç Kavurma (Sizzling Skillet Meat)",
        price: 420,
        is_popular: true,
        is_chef_pick: true,
        description_tr: "Kızgın içbükey döküm sacda kuzu ve dana eti, sulu tarla domatesleri, sarımsak ve köy biberleriyle nar gibi kavrulur. Masanıza cızırdayarak servis edilir.",
        description_en: "Prime cuts of lamb & beef flash-sautéed in a concave iron skillet over open fire with ripe field tomatoes, sweet peppers, garlic, and wild thyme.",
        side_dishes_tr: "Çoban salata, sumaklı soğan salatası, turşu, kara lahana, acılı ezme ve fırından yeni çıkmış sıcak lavaş eşliğinde.",
        side_dishes_en: "Served with crisp shepherd salad, sumac red onions, house pickled vegetables, braised red cabbage, spicy tomato ezme, and hot lavaş.",
        allergens: ["Gluten (Lavaş)"],
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "m2",
        name_tr: "Tereyağlı Alabalık",
        name_en: "Pan-Seared Mountain Trout in Butter",
        price: 380,
        is_popular: true,
        description_tr: "Toros dağlarının berrak kaynak sularından taze alabalık, sac üzerinde hakiki yayık tereyağında derisi çıtır içi sulu pişirilir.",
        description_en: "Fresh mountain stream trout pan-seared with pure village butter on the griddle until tender and crispy-skinned.",
        side_dishes_tr: "Çoban salata, sumaklı soğan, taze roka salatası, acılı ezme, sıcak helva ikramı ve sıcak lavaş eşliğinde.",
        side_dishes_en: "Accompanied by garden salad, sumac onions, fresh peppery arugula, spicy ezme, complimentary warm sesame halva, and fresh lavaş.",
        allergens: ["Balık (Fish)", "Süt Ürünleri (Dairy)", "Susam (Helva)"],
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "m3",
        name_tr: "El Yapımı İçli Köfte (3 Adet)",
        name_en: "Handmade Turkish Stuffed Meatballs (İçli Köfte - 3 pcs)",
        price: 280,
        is_chef_pick: true,
        description_tr: "İncecik çekilmiş bulgur hamuru içerisine cevizli, baharatlı zırh kıyması harcı; altın sarısı kızartılarak çıtır servis edilir.",
        description_en: "Crispy thin bulgur wheat crust enclosing hand-minced beef, roasted walnuts, onions, and Anatolian spices, fried crisp.",
        side_dishes_tr: "Çoban salata, acılı ezme, ev turşusu ve sıcak lavaş eşliğinde.",
        side_dishes_en: "Served with garden shepherd salad, spicy tomato ezme, pickled vegetables, and warm flatbread.",
        allergens: ["Gluten", "Ceviz (Walnuts)"],
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "m4",
        name_tr: "Geleneksel Keşkek Pilavı",
        name_en: "Traditional Keşkek Wheat Dish with Pulled Meat",
        price: 260,
        is_chef_pick: true,
        description_tr: "Dövülmüş aşurelik buğday ve lif lif ayrılmış kuzu eti, odun ateşinde saatlerce dövülerek pişirilir; üzerine kızgın biberli tereyağı gezdirilir.",
        description_en: "UNESCO-recognized ancient heritage dish: cracked wheat and tender lamb slow-braised for hours into a creamy texture, drizzled with red pepper butter.",
        side_dishes_tr: "Çoban salata, ev turşusu, acılı ezme ve sıcak lavaş eşliğinde.",
        side_dishes_en: "Served with crisp shepherd salad, house pickles, spicy ezme, and fresh lavaş flatbread.",
        allergens: ["Gluten", "Süt Ürünleri (Dairy)"],
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    category_id: "beverages",
    category_name_tr: "İçecekler & Niğde Gazozu",
    category_name_en: "Beverages & Local Specialties",
    items: [
      {
        id: "dr1",
        name_tr: "Taze Demleme Bardak Çay",
        name_en: "Fresh Brewed Glass of Turkish Tea",
        price: 25,
        is_popular: true,
        description_tr: "Odun ateşinde demlenmiş tavşan kanı taze Rize çayı.",
        description_en: "Freshly steeped fragrant black tea brewed traditionally in double kettles.",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr2",
        name_tr: "Semaver / Demlik Çay (Orta Boy)",
        name_en: "Table Tea Samovar / Pot (Medium)",
        price: 120,
        is_popular: true,
        serves: "4-6 Kişilik",
        description_tr: "Masanıza köz üzerinde servis edilen sıcak demlik çay keyfi.",
        description_en: "Tabletop samovar / hot teapot served directly to your table with glasses.",
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr3",
        name_tr: "Közde Türk Kahvesi",
        name_en: "Embers-Brewed Turkish Coffee",
        price: 70,
        is_popular: true,
        description_tr: "Bakır cezvede mangal közünde ağır ağır pişmiş, bol köpüklü Türk kahvesi, lokum eşliğinde.",
        description_en: "Cooked slowly over wood embers in a copper cezve, served with thick crema and Turkish delight.",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr4",
        name_tr: "Sütlü Menengiç / Türk Kahvesi",
        name_en: "Coffee with Fresh Village Milk",
        price: 80,
        description_tr: "Köy sütüyle yumuşatılmış özel aromalı kahve.",
        description_en: "Rich coffee simmered gently with fresh farm whole milk.",
        image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr5",
        name_tr: "Yayık Ayranı (Bol Köpüklü)",
        name_en: "Traditional Churned Foamy Ayran",
        price: 45,
        is_popular: true,
        description_tr: "Köy yoğurdundan geleneksel ahşap yayıkta çalkalanmış, buz gibi bol köpüklü ayran.",
        description_en: "Artisanal yogurt churned in traditional casks into a refreshing, frothy chilled yogurt beverage.",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr6",
        name_tr: "Meşhur Orijinal Niğde Gazozu",
        name_en: "Iconic Local Niğde Soda (Glass Bottle)",
        price: 40,
        is_popular: true,
        is_chef_pick: true,
        description_tr: "1960'tan bu yana Niğde'nin simgesi, ahududu aromalı cam şişe efsane gazoz.",
        description_en: "The historic symbol of Niğde since 1960; crisp raspberry-accented sparkling soda in glass bottle.",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr7",
        name_tr: "Özel Churchill (Maden Suyu, Limon, Tuz)",
        name_en: "Churchill (Lemon, Salt & Mineral Soda)",
        price: 55,
        description_tr: "Doğal maden suyu, taze sıkılmış limon suyu ve kaya tuzu ile ferahlatıcı karışım.",
        description_en: "Natural sparkling mineral water infused with fresh lemon juice and rock salt.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "dr8",
        name_tr: "Kutu Meşrubatlar & Meyve Suları",
        name_en: "Canned Soft Drinks & Fruit Juices",
        price: 50,
        description_tr: "Coca-Cola, Fanta, Sprite, Cappy Meyve Suları veya sade maden suyu.",
        description_en: "Coca-Cola, Fanta, Sprite, fruit juice varieties or plain sparkling water.",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80"
      }
    ]
  }
];
