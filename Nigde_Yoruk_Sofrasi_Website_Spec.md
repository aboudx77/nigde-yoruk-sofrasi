# 📌 Restaurant Website Development Specification & Technical Documentation (v2.0)

**Project Name:** Niğde Yörük Sofrası Website Development  
**Version:** 2.0 (Enhanced Edition)  
**Target Output:** Production-Ready Modern Bilingual Web Application (Turkish & English)  
**Target Audience:** Web Developers, Designers, and AI Engineering Agents  

---

## 1. Project Overview & Objectives

* **Brand Name:** Niğde Yörük Sofrası
* **Location:** Niğde, Türkiye (Şahsüleyman, Yörük Sk. No:31, 51200 Niğde Merkez)
* **Core Goal:** Build a high-performance, visually captivating, mobile-first, and bilingual (**Turkish & English**) web application for **Niğde Yörük Sofrası**, an authentic traditional culinary haven celebrating centuries-old nomadic Yörük gastronomy.
* **Key Focus:** 
  1. Showcase authentic Anatolian Yörük heritage (odun ateşinde sacda pişirme, serpme köy kahvaltısı, saç kavurma).
  2. Provide an intuitive digital menu with live search, dietary filtering, realistic pricing, and allergen indicators.
  3. Feature an interactive **"Sofranı Kur" (Feast & Bill Estimator)** allowing guests to plan group meals and estimate costs before visiting.
  4. Offer seamless contact, live working hours calculation ("Açık / Kapalı"), and one-click navigation (Google Maps, Apple Maps, Yandex).
  5. Enable quick table reservations and inquiries via direct phone call and WhatsApp.

---

## 2. Technical Stack Architecture

| Layer | Selected Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | Vite + React 19 (TypeScript) | Lightning-fast HMR, zero-lag client rendering, lean production bundle |
| **Styling** | Tailwind CSS + Modern Custom Design System | Utility-driven, responsive breakpoints, tailored Anatolian color palette |
| **Icons** | Lucide React | Clean, scalable, lightweight SVG iconography |
| **i18n (Bilingual)** | React Context + LocalStorage | Instant seamless toggle between Turkish (TR) and English (EN) |
| **Fonts** | Google Fonts: *Playfair Display* (Editorial Serif) & *Plus Jakarta Sans* (Modern Clean Sans) | Warm artisanal premium hospitality feel |

---

## 3. Website Architecture & Section Blueprint

The website is crafted as a responsive, single-page application with smooth section scrolling, dynamic modals, and a sticky mobile action bar:

### 3.1 Header & Navigation (`Navbar`)
* Brand logo with authentic Anatolian emblem.
* Live status pill: calculates real-time opening status based on Turkey Time (Daily 08:30 – 19:00).
* Navigation links: *Menü / Menu*, *Kültürümüz / Our Story*, *Galeri / Gallery*, *Yorumlar / Reviews*, *İletişim / Contact*.
* Bilingual toggle (`TR` | `EN`) with instant language switch.
* Quick CTA button: "Masa Ayırt / Reserve Table".

### 3.2 Hero Banner (`Hero`)
* Atmospheric imagery capturing sizzling sac dishes and copper tea samovars.
* Headline: *"Niğde'nin Kalbinde Kadim Yörük Lezzetleri"* / *"Authentic Nomadic Yörük Flavors in Niğde"*.
* Tagline highlighting village-sourced ingredients, wood-fired iron skillet cooking, and warm hospitality.
* Action Buttons:
  * **"Menüyü İncele / Explore Menu"** (Scrolls to digital menu)
  * **"Sofranı Kur / Plan Feast"** (Opens interactive bill & portion planner)
  * **"Yol Tarifi Al / Get Directions"** (Opens Google Maps)

### 3.3 Cultural Pillars & Highlights (`Highlights`)
* **Odun Ateşinde Sac (Wood-Fired Sac):** Hand-rolled dough and sizzling meats prepared on heritage concave iron skillets.
* **Organik Köy Ürünleri (Farm-Fresh Produce):** Village cheeses (tulum, basma, kaşar), cold-pressed olive oils, mountain honey, and free-range eggs.
* **Yörük Misafirperverliği (Nomadic Warmth):** Traditional tea service and generous spreads served with warmth.
* **Tescilli Niğde Tatları (Local Specialties):** Niğde Gazozu, Keşkek pilavı, and local Damat Böreği.

### 3.4 Yörük Cultural Heritage Story (`StorySection`)
* Background on the Yörük pastoral nomads of the Taurus and Aladağlar mountain ranges.
* The philosophy of *sac* cooking: why food cooked on high-heat iron skillets seals in natural flavors and aromas.
* Traditional seating and dining ambiance.

### 3.5 Interactive Digital Menu (`MenuSection`)
* **Category Tabs:**
  1. *Kahvaltılar & Yumurtalar* (Breakfasts & Eggs)
  2. *Sac Börekleri & Hamur İşleri* (Sac Flatbreads & Pastries)
  3. *Ana Yemekler & Kavurmalar* (Main Dishes & Sizzling Skillets)
  4. *İçecekler & Niğde Gazozu* (Beverages & Local Sodas)
* **Instant Live Search:** Instant keyword lookup across Turkish and English item names and ingredients.
* **Dietary & Feature Filters:** "Tümü / All", "Popüler / Best Sellers", "Şefin Seçimi / Chef's Pick", "Vejetaryen / Vegetarian".
* **Item Cards:** Display item photo, title (TR/EN), price (₺), detailed ingredients, side dish accompaniments (*ikramlar*), badge tags, and an **"Ekle / Add to Feast"** button.
* **Detail Modal:** Clicking any item opens an expanded view with complete ingredients and allergen information.

### 3.6 "Sofranı Kur" Feast & Bill Estimator (`FeastBuilderModal`)
* An interactive planning tool where guests can add items to create their group spread.
* Displays estimated total in ₺ and average per-person cost.
* Shows portion recommendations (e.g. "Serpme Kahvaltı 2 kişiliktir").
* Provides a one-click **"WhatsApp ile Paylaş / Rezervasyon Yap"** button with pre-filled order summary.

### 3.7 Visual Ambience Gallery (`GallerySection`)
* High-resolution photo grid showcasing food preparation, breakfast spreads, tea samovars, and rustic interior details.
* Interactive full-screen image lightbox.

### 3.8 Customer Reviews & Social Proof (`ReviewsSection`)
* Highlights verified Google reviews showcasing hospitality, generous breakfast portions, and authentic ambiance.
* Google Rating summary card: **3.9 Stars (315+ Reviews)** with direct link to Google Maps reviews.

### 3.9 Contact, Location & Navigation (`LocationSection`)
* Embedded responsive Google Maps iframe pinpointing *Şahsüleyman, Yörük Sk. No:31, 51200 Niğde Merkez*.
* One-click navigation buttons for **Google Maps**, **Apple Maps**, and **Yandex Navigasyon**.
* "Adresi Kopyala / Copy Address" button with visual feedback.
* Clear service policy banner: *Mekanda Servis Mevcuttur (Dine-in Only) | Paket Servis Bulunmamaktadır (No Delivery)*.

### 3.10 Fast Reservation & Inquiry Modal (`ReservationModal`)
* Enables guests to pick date, preferred time, number of people, and seating preference (Bahçe / İç Mekan).
* Generates a pre-formatted WhatsApp message directly to `+90 538 782 23 22` or enables immediate phone call.

### 3.11 Sticky Mobile Action Bar (`StickyMobileBar`)
* Fixed bottom navigation on mobile devices with instant access to:
  * **Ara (Call Now)**: `tel:+905387822322`
  * **Menü (Menu)**: Smooth scroll to menu
  * **Yol Tarifi (Directions)**: Open Google Maps route
  * **Sofranı Kur (Feast)**: Open table planner

---

## 4. Restaurant Business Profile Data

* **Name:** Niğde Yörük Sofrası
* **Address:** Şahsüleyman, Yörük Sk. No:31, 51200 Niğde Merkez/Niğde, Türkiye
* **Phone:** `+90 538 782 23 22`
* **Google Rating:** 3.9 Stars (315+ Verified Reviews)
* **Opening Hours:** Daily 08:30 AM – 07:00 PM (UTC+3)
* **Price Range:** ₺400 – ₺600 per person
* **Service Model:** Dine-in Only (No delivery)
* **Coordinates:** `37.9678, 34.6782` (Niğde Merkez)

---

## 5. Complete Structured Menu Data Schema (TR & EN)

```json
[
  {
    "category_id": "breakfast",
    "category_name_tr": "Kahvaltılar & Yumurtalar",
    "category_name_en": "Breakfasts & Eggs",
    "items": [
      {
        "id": "b1",
        "name_tr": "Serpme Kahvaltı (2 Kişilik)",
        "name_en": "Traditional Village Spread Breakfast (for 2)",
        "price": 580,
        "is_popular": true,
        "is_chef_pick": true,
        "serves": "2 Kişilik / For 2",
        "description_tr": "2 Sac Böreği, 1 Sıkma, kaşar peyniri, tulum peyniri, basma peynir, salamura peynir, siyah ve yeşil zeytin, söğüş tabağı, 2 çeşit el yapımı reçel, bal, kaymak veya tereyağ, tahin, pekmez, sahanda köy yumurtası, ezme, sıcak lavaş ekmeği ve semaverde sınırsız çay.",
        "description_en": "2 hot Sac Flatbreads, 1 cheese Sıkma roll, artisanal cheese board (kaşar, aged tulum, basma, brine cheese), black & green olives, garden salad plate, 2 homemade fruit jams, honeycomb & clotted cream or village butter, tahini with grape molasses, pan-fried free-range eggs, spicy tomato ezme, fresh wood-fired lavaş bread and unlimited Turkish tea.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)", "Yumurta (Egg)", "Susam (Sesame)"]
      },
      {
        "id": "b2",
        "name_tr": "Klasik / Tek Kişilik Kahvaltı",
        "name_en": "Classic Single Breakfast Plate",
        "price": 290,
        "is_popular": false,
        "serves": "1 Kişilik / For 1",
        "description_tr": "Kaşar peyniri, tulum peyniri, basma peynir, zeytin çeşitleri, domates-salatalık söğüş, ev reçeli, bal, kaymak/tereyağ, tahin, pekmez, haşlanmış veya sahanda yumurta ve sıcak lavaş.",
        "description_en": "Kaşar cheese, tulum cheese, basma cheese, mixed olives, tomato-cucumber salad, homemade jam, honey, clotted cream or butter, tahini with molasses, choice of boiled or pan egg, and warm lavaş flatbread.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)", "Yumurta (Egg)", "Susam (Sesame)"]
      },
      {
        "id": "b3",
        "name_tr": "Geleneksel Menemen",
        "name_en": "Traditional Turkish Menemen",
        "price": 160,
        "is_popular": true,
        "is_vegetarian": true,
        "description_tr": "Odun ateşinde pişirilmiş sulu tarla domatesleri, tatlı köy biberleri, taze tereyağı ve köy yumurtası.",
        "description_en": "Simmered field tomatoes, sweet green village peppers, farm butter, and free-range scrambled eggs served in a sizzling copper pan.",
        "allergens": ["Yumurta (Egg)", "Süt Ürünleri (Dairy)"]
      },
      {
        "id": "b4",
        "name_tr": "Kavurmalı Yumurta",
        "name_en": "Fried Eggs with Braised Beef (Kavurma)",
        "price": 220,
        "is_popular": true,
        "description_tr": "Kendi yağında ağır ateşte pişmiş dana kavurma üzerine kırılmış çift köy yumurtası.",
        "description_en": "Slow-braised tender beef kavurma cooked in its own savory fat topped with sunny-side farm eggs.",
        "allergens": ["Yumurta (Egg)"]
      },
      {
        "id": "b5",
        "name_tr": "Sucuklu Yumurta",
        "name_en": "Fried Eggs with Spicy Turkish Sucuk",
        "price": 190,
        "description_tr": "Özel baharatlı kasap sucuğu ve sahanda tereyağlı taze köy yumurtası.",
        "description_en": "Artisanal spiced Turkish beef sucuk sausage pan-fried with farm butter and eggs.",
        "allergens": ["Yumurta (Egg)"]
      },
      {
        "id": "b6",
        "name_tr": "Sahanda Tereyağlı Köy Yumurtası",
        "name_en": "Sunny-Side Pan-Fried Farm Eggs",
        "price": 130,
        "is_vegetarian": true,
        "description_tr": "Halis köy tereyağında bakır tavada pişirilmiş iki adet taze gezen tavuk yumurtası.",
        "description_en": "Two fresh free-range eggs cooked gently in pure village butter in a traditional copper pan.",
        "allergens": ["Yumurta (Egg)", "Süt Ürünleri (Dairy)"]
      },
      {
        "id": "b7",
        "name_tr": "Çıtır Patates Kızartması",
        "name_en": "Crispy Golden French Fries",
        "price": 110,
        "is_vegetarian": true,
        "description_tr": "Taze Niğde patateslerinden el kesimi, altın sarısı çıtır kızartma.",
        "description_en": "Hand-cut local Niğde potatoes fried crisp and golden with seasoning.",
        "allergens": []
      }
    ]
  },
  {
    "category_id": "flatbreads",
    "category_name_tr": "Sac Börekleri & Hamur İşleri",
    "category_name_en": "Sac Flatbreads & Pastries",
    "items": [
      {
        "id": "f1",
        "name_tr": "Geleneksel Gözleme",
        "name_en": "Traditional Handcrafted Gözleme",
        "price": 150,
        "is_popular": true,
        "is_vegetarian": true,
        "description_tr": "İnce açılmış el yufkası, iç harcı (peynirli, patatesli veya ıspanaklı), odun ateşinde sac üzerinde tereyağlanarak pişirilir.",
        "description_en": "Hand-rolled thin phyllo dough stuffed with your choice of savory cheese, spiced potatoes, or fresh spinach, crisped on the iron sac with butter.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)"]
      },
      {
        "id": "f2",
        "name_tr": "Niğde Usulü Sıkma",
        "name_en": "Traditional Sıkma Flatbread Roll",
        "price": 120,
        "is_popular": true,
        "is_vegetarian": true,
        "description_tr": "Sıcak sac ekmeğine sarılı tulum ve basma peynirli, taze tereyağlı Yörük usulü sıkma dürüm.",
        "description_en": "Warm iron-griddle flatbread rolled with aged tulum cheese, onion, herbs, and country butter.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)"]
      },
      {
        "id": "f3",
        "name_tr": "Sac Böreği (Peynirli / Patatesli / Ispanaklı)",
        "name_en": "Rustic Sac Börek (Cheese / Potato / Spinach)",
        "price": 140,
        "is_vegetarian": true,
        "description_tr": "Sacın yüksek ateşinde kabaran, çıtır kabuklu nefis Yörük böreği.",
        "description_en": "Puffed, flaky iron-skillet pastry with golden blistered crust and savory fillings.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)"]
      },
      {
        "id": "f4",
        "name_tr": "Özel Damat Böreği",
        "name_en": "Traditional Damat (Groom's) Pastry",
        "price": 170,
        "is_chef_pick": true,
        "description_tr": "Özel günlerde hazırlanan, kıymalı veya zengin peynirli harçla kat kat açılan yöresel Niğde böreği.",
        "description_en": "A festive regional specialty layered with seasoned minced meat or artisanal cheese and baked to golden perfection.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)"]
      }
    ]
  },
  {
    "category_id": "mains",
    "category_name_tr": "Ana Yemekler & Kavurmalar",
    "category_name_en": "Main Dishes & Sizzling Skillets",
    "items": [
      {
        "id": "m1",
        "name_tr": "Odun Ateşinde Saç Kavurma",
        "name_en": "Wood-Fired Saç Kavurma (Sizzling Skillet Meat)",
        "price": 420,
        "is_popular": true,
        "is_chef_pick": true,
        "description_tr": "Kızgın döküm sacda kuzu ve dana eti, taze domates, sarımsak ve köy biberleriyle nar gibi kızartılır.",
        "description_en": "Tender cubes of beef & lamb flash-sautéed on a sizzling concave iron skillet with ripe tomatoes, garlic, and fresh sweet peppers.",
        "side_dishes_tr": "Çoban salata, soğan salatası, turşu, kara lahana, acılı ezme ve fırından yeni çıkmış sıcak lavaş eşliğinde.",
        "side_dishes_en": "Served with shepherd's salad, sumac onion salad, pickled vegetables, braised red cabbage, spicy tomato ezme, and hot lavaş flatbread.",
        "allergens": ["Gluten (Lavaş)"]
      },
      {
        "id": "m2",
        "name_tr": "Tereyağlı Alabalık",
        "name_en": "Pan-Seared Mountain Trout in Butter",
        "price": 380,
        "is_popular": true,
        "description_tr": "Toros dağlarının soğuk sularından taze alabalık, sac üzerinde tereyağında gevrek pişirilir.",
        "description_en": "Fresh cold-water mountain trout crisped in golden village butter on the iron griddle.",
        "side_dishes_tr": "Çoban salata, soğan salatası, taze roka, acılı ezme, sıcak helva ikramı ve lavaş eşliğinde.",
        "side_dishes_en": "Accompanied by shepherd salad, sumac onions, fresh wild arugula, spicy ezme, warm sweet halva treat, and freshly baked lavaş.",
        "allergens": ["Balık (Fish)", "Süt Ürünleri (Dairy)", "Susam (Helva)"]
      },
      {
        "id": "m3",
        "name_tr": "El Yapımı İçli Köfte (Porsiyon 3 Adet)",
        "name_en": "Handmade Turkish Stuffed Meatballs (İçli Köfte - 3 pcs)",
        "price": 280,
        "is_chef_pick": true,
        "description_tr": "İnce bulgur harcı içerisinde cevizli, baharatlı zırh kıyması; çıtır çıtır kızartılır.",
        "description_en": "Crispy cracked-wheat shells packed with spiced minced meat, onions, and crunchy walnuts, fried crisp.",
        "side_dishes_tr": "Çoban salata, acılı ezme, ev turşusu ve sıcak lavaş eşliğinde.",
        "side_dishes_en": "Served with garden shepherd salad, spicy ezme, homemade pickled vegetables, and warm flatbread.",
        "allergens": ["Gluten", "Ceviz (Walnuts)"]
      },
      {
        "id": "m4",
        "name_tr": "Geleneksel Keşkek Pilavı",
        "name_en": "Traditional Keşkek Wheat Dish with Pulled Meat",
        "price": 260,
        "is_chef_pick": true,
        "description_tr": "Dövülmüş aşurelik buğday ve lif lif ayrılmış kuzu eti, odun ateşinde saatlerce dövülerek pişirilir; üzerine kızgın biberli tereyağı gezdirilir.",
        "description_en": "Ancient UNESCO-heritage slow-cooked cracked wheat and tender pulled lamb beaten to a savory creamy texture, drizzled with red pepper infused brown butter.",
        "side_dishes_tr": "Çoban salata, ev turşusu, acılı ezme ve sıcak lavaş eşliğinde.",
        "side_dishes_en": "Served with fresh salad, house pickles, spicy ezme, and fresh lavaş bread.",
        "allergens": ["Gluten", "Süt Ürünleri (Dairy)"]
      }
    ]
  },
  {
    "category_id": "beverages",
    "category_name_tr": "İçecekler & Niğde Gazozu",
    "category_name_en": "Beverages & Local Specialties",
    "items": [
      { "id": "dr1", "name_tr": "Taze Demleme Bardak Çay", "name_en": "Fresh Brewed Glass of Turkish Tea", "price": 25, "is_popular": true },
      { "id": "dr2", "name_tr": "Semaver / Demlik Çay (Orta Boy)", "name_en": "Table Tea Pot / Samovar (Medium)", "price": 120, "is_popular": true },
      { "id": "dr3", "name_tr": "Közde Türk Kahvesi", "name_en": "Embers-Brewed Turkish Coffee", "price": 70, "is_popular": true },
      { "id": "dr4", "name_tr": "Sütlü Menengiç / Türk Kahvesi", "name_en": "Coffee with Fresh Village Milk", "price": 80 },
      { "id": "dr5", "name_tr": "Yayık Ayranı (Köpüklü)", "name_en": "Traditional Churned Foamy Ayran", "price": 45, "is_popular": true },
      { "id": "dr6", "name_tr": "Meşhur Orijinal Niğde Gazozu", "name_en": "Iconic Local Niğde Soda (Glass Bottle)", "price": 40, "is_popular": true, "is_chef_pick": true },
      { "id": "dr7", "name_tr": "Özel Churchill (Maden Suyu, Limon, Tuz)", "name_en": "Churchill (Lemon, Salt & Mineral Soda)", "price": 55 },
      { "id": "dr8", "name_tr": "Kutu Meşrubatlar & Meyve Suları", "name_en": "Canned Soft Drinks & Fruit Juices", "price": 50 }
    ]
  }
]
```

---

## 6. Design System & Aesthetics Guidelines

1. **Color Palette:**
   - **Primary Anatolian Crimson:** `#801414` (Traditional Yörük tent carpets and banner red)
   - **Deep Rust Amber:** `#B45309` / `#D97706` (Honey, fire embers, glowing tea samovars)
   - **Parchment Cream Background:** `#FAF7F2` (Clean, warm, rustic paper feel)
   - **Card & Surface White:** `#FFFFFF` with warm subtle borders (`#E7E1D8`)
   - **Charcoal Text:** `#1C1917` (Deep stone gray for crisp readability)
   - **Soft Muted Text:** `#57534E` (For secondary captions and descriptions)

2. **Typography System:**
   - **Headings & Accents:** `'Playfair Display', serif` — Sophisticated, artisanal editorial style.
   - **Body & UI Elements:** `'Plus Jakarta Sans', sans-serif` — Modern, ultra-legible, geometric sans.

3. **Language Direction:**
   - English (EN) and Turkish (TR) both operate in clean LTR layout with persistent state saved in `localStorage`.
