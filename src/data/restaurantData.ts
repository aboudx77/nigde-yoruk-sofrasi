import { Review, GalleryPhoto } from '../types';

export const restaurantInfo = {
  name: "Niğde Yörük Sofrası",
  tagline_tr: "Niğde'nin Kalbinde Kadim Yörük Lezzetleri",
  tagline_en: "Authentic Nomadic Yörük Flavors in Niğde",
  subtagline_tr: "Odun ateşinde kızgın sac lezzetleri, zengin serpme köy kahvaltısı ve asırlık Yörük misafirperverliği.",
  subtagline_en: "Wood-fired iron skillet specialties, generous village breakfast spreads, and century-old nomadic hospitality.",
  address: "Şahsüleyman, Yörük Sk. No:31, 51200 Niğde Merkez/Niğde, Türkiye",
  phone: "+90 538 782 23 22",
  phoneClean: "+905387822322",
  whatsapp: "905387822322",
  rating: 3.9,
  reviewCount: 315,
  openingHour: "08:30",
  closingHour: "19:00",
  openingTime: 8.5, // 08:30
  closingTime: 19.0, // 19:00
  priceRange: "₺400 – ₺600",
  serviceOptions: {
    dineIn: true,
    delivery: false,
    takeout: false
  },
  coordinates: {
    lat: 37.9678,
    lng: 34.6782
  },
  mapUrls: {
    google: "https://www.google.com/maps/search/?api=1&query=Ni%C4%9Fde+Y%C3%B6r%C3%BCk+Sofras%C4%B1",
    apple: "https://maps.apple.com/?q=Niğde+Yörük+Sofrası",
    yandex: "https://yandex.com/maps/?text=Niğde+Yörük+Sofrası",
    embed: "https://maps.google.com/maps?q=Niğde+Yörük+Sofrası&t=&z=16&ie=UTF8&iwloc=&output=embed"
  }
};

export const highlightsData = [
  {
    id: "sac",
    title_tr: "Odun Ateşinde Sac",
    title_en: "Wood-Fired Iron Sac",
    desc_tr: "Asırlardır Yörük çadırlarının vazgeçilmezi olan kızgın sac üzerinde pişen börekler ve cızırdayan kavurmalar.",
    desc_en: "Crispy flatbreads and sizzling meats seared on authentic concave iron griddles over natural wood fires."
  },
  {
    id: "organic",
    title_tr: "Organik Köy Ürünleri",
    title_en: "Farm-Fresh Village Produce",
    desc_tr: "Tulum, basma ve kaşar peynirleri, petek bal, halis yayık tereyağı ve Niğde bahçelerinden taze sebzeler.",
    desc_en: "Aged tulum & basma cheeses, pure honeycomb, churned butter, and farm-picked sun-ripened vegetables."
  },
  {
    id: "hospitality",
    title_tr: "Yörük Misafirperverliği",
    title_en: "Nomadic Hospitality",
    desc_tr: "Misafire ikramın bereket sayıldığı kadim Yörük töresiyle, semaverde taze çay ve sımsıcak karşılama.",
    desc_en: "Rooted in ancient nomadic customs where every guest is an honor, accompanied by hot samovar tea."
  },
  {
    id: "local",
    title_tr: "Niğde'ye Özgü Lezzetler",
    title_en: "Authentic Niğde Specialties",
    desc_tr: "Meşhur cam şişe Niğde Gazozu, UNESCO adayı Keşkek pilavı ve özel günlerin tacı Damat Böreği.",
    desc_en: "Iconic local Niğde raspberry soda, slow-cooked Keşkek wheat pilaf, and festive Damat pastries."
  }
];

export const reviewsData: Review[] = [
  {
    id: "r1",
    author: "Ahmet Yılmaz",
    rating: 5,
    date_tr: "1 hafta önce",
    date_en: "1 week ago",
    comment_tr: "Serpme kahvaltısı gerçekten efsane. Masaya gelen sac böreği ve sıcacık sıkma dürümü unutamıyoruz. Semaver çayıyla birlikte harika bir pazar sabahı geçirdik.",
    comment_en: "The spread breakfast is legendary. The hot sac börek and warm sıkma roll brought to the table were unforgettable. Perfect morning with hot samovar tea.",
    highlight_tr: "Mükemmel Serpme Kahvaltı & Sıkma",
    highlight_en: "Outstanding Village Breakfast & Sıkma"
  },
  {
    id: "r2",
    author: "Merve Çelik",
    rating: 5,
    date_tr: "2 hafta önce",
    date_en: "2 weeks ago",
    comment_tr: "Saç kavurması tam kıvamında, et lokum gibi yumuşacık. Yanındaki sıcacık lavaş ve köz ezme harika uyum sağlıyor. Niğde'de mutlaka uğranması gereken otantik bir mekan.",
    comment_en: "The saç kavurma was cooked to perfection, meat melted like butter. Accompanied by piping hot lavaş and spicy ezme. A must-visit authentic gem in Niğde.",
    highlight_tr: "Lokum Gibi Saç Kavurma",
    highlight_en: "Melt-in-your-mouth Saç Kavurma"
  },
  {
    id: "r3",
    author: "Mustafa Demir",
    rating: 4,
    date_tr: "1 ay önce",
    date_en: "1 month ago",
    comment_tr: "Köy peynirlerinin lezzeti çok doğaldı. Menemen ve patates kızartması da çok lezzetliydi. Çalışanların samimiyeti ve ilgisi için teşekkürler.",
    comment_en: "The natural flavor of the village cheeses stood out. Menemen and fries were very tasty. Thank you to the staff for their warm and friendly hospitality.",
    highlight_tr: "Doğal Peynirler & Güler Yüz",
    highlight_en: "Artisanal Cheeses & Friendly Staff"
  },
  {
    id: "r4",
    author: "Elena Rostova",
    rating: 5,
    date_tr: "Geçen ay",
    date_en: "Last month",
    comment_tr: "Niğde seyahatimizde tesadüfen keşfettik. Gözleme ve Niğde Gazozu harika bir ikili oldu. Otantik dekor ve atmosfer bizi çok etkiledi.",
    comment_en: "Discovered this gem during our travels in Cappadocia and Niğde. The gözleme paired with local Niğde soda was fabulous. Loved the rustic nomadic ambience.",
    highlight_tr: "Otantik Atmosfer & Gözleme",
    highlight_en: "Rustic Ambience & Fresh Gözleme"
  }
];

export const galleryData: GalleryPhoto[] = [
  {
    id: "g1",
    title_tr: "Odun Ateşinde Sacda Börek Pişirme",
    title_en: "Baking Flatbread on Wood-Fired Sac",
    category: "prep",
    url: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "g2",
    title_tr: "Zengin Köy Serpme Kahvaltısı",
    title_en: "Full Village Spread Breakfast",
    category: "food",
    url: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "g3",
    title_tr: "Cızırdayan Saç Kavurma Sunumu",
    title_en: "Sizzling Saç Kavurma Table Presentation",
    category: "food",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "g4",
    title_tr: "Geleneksel Şark Köşesi ve Yörük Kilimleri",
    title_en: "Authentic Nomadic Carpets & Seating",
    category: "ambience",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "g5",
    title_tr: "Közde Demlenen Semaver Çayı",
    title_en: "Coal-Brewed Tea Samovar",
    category: "food",
    url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "g6",
    title_tr: "Közde Köpüklü Türk Kahvesi",
    title_en: "Embers-Brewed Turkish Coffee",
    category: "food",
    url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"
  }
];
