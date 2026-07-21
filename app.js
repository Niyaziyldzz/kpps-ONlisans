// ============================================================
//  KPSS ÖNLİSANS ÇALIŞMA PROGRAMI — app.js
//  94 Net Hedefi · Günde 6 Saat · Konu Konu Detaylı
// ============================================================

// ===== YARDIMCI =====
const C = {
  blue:   { bg: '#3b82f622', border: '#3b82f6', text: '#3b82f6', solid: '#3b82f6' },
  purple: { bg: '#8b5cf622', border: '#8b5cf6', text: '#8b5cf6', solid: '#8b5cf6' },
  amber:  { bg: '#f59e0b22', border: '#f59e0b', text: '#f59e0b', solid: '#f59e0b' },
  green:  { bg: '#10b98122', border: '#10b981', text: '#10b981', solid: '#10b981' },
  pink:   { bg: '#ec489922', border: '#ec4899', text: '#ec4899', solid: '#ec4899' },
  red:    { bg: '#ef444422', border: '#ef4444', text: '#ef4444', solid: '#ef4444' },
};

function prioTag(prio) {
  const map = {
    yüksek: `<span class="priority-badge prio-high">🔴 Yüksek</span>`,
    orta:   `<span class="priority-badge prio-med">🟡 Orta</span>`,
    düşük:  `<span class="priority-badge prio-low">🟢 Düşük</span>`,
  };
  return map[prio] || '';
}

function weekTag(txt, color) {
  return `<span class="swp-tag" style="background:${color}22;border-color:${color};color:${color}">${txt}</span>`;
}

// ===== TÜRKÇE VERİSİ =====
const TURKCE = {
  color: C.blue,
  overview: [
    { val: 30, label: 'Toplam Soru' },
    { val: 26, label: 'Hedef Net' },
    { val: '90 dk', label: 'Günlük Süre' },
    { val: '%87', label: 'Doğruluk Oranı' },
    { val: '~15', label: 'Paragraf Sorusu' },
    { val: '~9', label: 'Dil Bilgisi Sorusu' },
  ],
  konular: [
    {
      no: 1, ad: 'Paragraf — Ana Düşünce Bulma', prio: 'yüksek', qs: '5-7',
      hafta: '1-2',
      aciklama: 'Metnin genel fikrini anlama. Yazarın ne söylemek istediğini bulma. KPSS\'de en fazla çıkan paragraf türü.',
      notlar: ['Başlık boş bırakılırsa ne olur? sorusu da bu kategoridedir.', 'Paragrafın son cümlesi genellikle ipucu verir.', 'Negatif/pozitif ifadelere dikkat et.'],
    },
    {
      no: 2, ad: 'Paragraf — Destekleyici Fikir / Yardımcı Düşünce', prio: 'yüksek', qs: '3-4',
      hafta: '1-2',
      aciklama: 'Ana düşünceyi destekleyen ikincil fikirler. "Paragrafta aşağıdakilerden hangisine değinilmemiştir?" tipi sorular.',
      notlar: ['Parçada değinilen/değinilmeyen kavramları bul.', 'Çelişen seçenekleri ele.', 'Mutlak ifadeler ("hiç", "her zaman") çoğu zaman yanlıştır.'],
    },
    {
      no: 3, ad: 'Paragraf — Boşluk Doldurma ve Sıralama', prio: 'yüksek', qs: '2-3',
      hafta: '2',
      aciklama: '"Verilen cümle paragrafın neresine gelir?" ve "Parçanın başına/sonuna hangisi gelebilir?" soruları.',
      notlar: ['Bağlaçlara dikkat et: "Ancak", "Bu nedenle", "Oysa", "Bunun yanı sıra"', 'Zamirler ipucu verir: "bu", "bunlar", "onlar"'],
    },
    {
      no: 4, ad: 'Paragraf — Anlam ve Yorum', prio: 'yüksek', qs: '2-3',
      hafta: '2-3',
      aciklama: 'Metnin mesajını yorumlama. "Parçadan çıkarılabilecek en iyi sonuç hangisidir?" tipi sorular.',
      notlar: ['Metin ne diyor ile ne demek istiyor arasındaki farkı anla.', 'Abartmalı/sınırlı ifadelerden kaçın.'],
    },
    {
      no: 5, ad: 'Sözcükte Anlam — Eş Anlam / Zıt Anlam', prio: 'yüksek', qs: '2-3',
      hafta: '3',
      aciklama: 'Verilen sözcüğün anlamına en yakın ya da en uzak seçeneği bulma.',
      notlar: ['Sık kullanılan eş anlamlılar: müstakil=bağımsız, sair=diğer, itiraz=karşı çıkma', 'Zıt anlamlı çiftleri listele ve ezberle.'],
    },
    {
      no: 6, ad: 'Sözcükte Anlam — Çok Anlamlılık / Gerçek-Mecaz', prio: 'orta', qs: '1-2',
      hafta: '3',
      aciklama: '"Aşağıdaki cümlelerde altı çizili sözcük hangisinde mecaz anlamda kullanılmıştır?" tipi sorular.',
      notlar: ['Deyim içindeki sözcükler mecaz anlamlıdır.', '"Taş kalpli" → mecaz; "taş duvar" → gerçek anlam'],
    },
    {
      no: 7, ad: 'Cümlede Anlam — Koşul, Karşılaştırma, Amaç', prio: 'orta', qs: '1-2',
      hafta: '3-4',
      aciklama: 'Cümlenin anlamsal özelliğini bulma. Koşul, karşıt görüş, amaç-sonuç, neden-sonuç ilişkileri.',
      notlar: ['"–sa/–se" koşul; "için/amacıyla" amaç; "bu yüzden/dolayısıyla" sonuç ifadesidir.'],
    },
    {
      no: 8, ad: 'Deyimler ve Atasözleri', prio: 'orta', qs: '1-2',
      hafta: '4',
      aciklama: 'Verilen duruma uygun deyim/atasözünü bulma veya anlamını açıklama.',
      notlar: ['En sık çıkan deyimler: "kulağına küpe olmak", "dile gelmek", "eli açık olmak"', 'Atasözü-deyim farkını bil: Atasözleri yargı bildiren tam cümledir.'],
    },
    {
      no: 9, ad: 'Ses Bilgisi — Ses Olayları', prio: 'orta', qs: '1-2',
      hafta: '4',
      aciklama: 'Ünlü daralması, ünsüz benzeşmesi, ünlü düşmesi, kaynaşma gibi ses olayları.',
      notlar: ['Büyük ünlü uyumu: art-ön uyumu (a,ı,o,u → a,ı,o,u)', 'Küçük ünlü uyumu: düzlük-yuvarlaklık (a,ı → a,ı | e,i → e,i)', '"Kaydol" = kayıt + ol (ünlü düşmesi)', '"Seyret" = seyr + et (kaynaşma)'],
    },
    {
      no: 10, ad: 'Yapım Ekleri — Sözcük Türleri', prio: 'orta', qs: '1-2',
      hafta: '5',
      aciklama: 'İsim, fiil, sıfat, zarf, zamir, bağlaç, ünlem, edat türlerini tanıma. Yapım eki almış sözcükleri bulma.',
      notlar: ['Yapım eki alan sözcük yeni anlam kazanır: "göz" → "gözlük" (isim→isim)', 'Çekim eki alan sözcük anlam değiştirmez, sadece biçimi değişir.'],
    },
    {
      no: 11, ad: 'Cümlenin Ögeleri', prio: 'orta', qs: '1-2',
      hafta: '5',
      aciklama: 'Özne, yüklem, nesne (belirtili/belirtisiz), dolaylı tümleç, zarf tümleci, edat tümleci.',
      notlar: ['"Neyi? Kimi?" → Belirtili nesne', '"Ne? Kim?" → Belirtisiz nesne', '"Nerede? Nereye? Nereden?" → Dolaylı tümleç'],
    },
    {
      no: 12, ad: 'Fiil Çekimi — Kip ve Şahıs', prio: 'orta', qs: '1-2',
      hafta: '5-6',
      aciklama: 'Haber kipleri (geçmiş, geniş, şimdiki, gelecek), dilek kipleri (koşul, istek, gereklilik, emir).',
      notlar: ['Şimdiki zaman: –yor eki', 'Geniş zaman: –r/–ar/–er eki', 'Gelecek zaman: –ecek/–acak eki', 'Gereklilik: –malı/–meli eki'],
    },
    {
      no: 13, ad: 'Yazım Kuralları', prio: 'yüksek', qs: '2-3',
      hafta: '6',
      aciklama: 'Büyük harf kullanımı, bitişik/ayrı yazım, sayıların yazımı, kısaltmalar.',
      notlar: ['"ki" bağlacı ayrı; "ki" eki bitişik yazılır.', '"da/de" bağlacı ayrı; "-da/-de" hâl eki bitişik.', 'Özel isimlerin ilk harfi büyük, unvan sonrası büyük.'],
    },
    {
      no: 14, ad: 'Noktalama İşaretleri', prio: 'düşük', qs: '1',
      hafta: '6',
      aciklama: 'Nokta, virgül, noktalı virgül, iki nokta, üç nokta, tire, kısa çizgi kullanımı.',
      notlar: ['Virgül: sıralama, açıklama, zarf cümlesi sonrası', 'İki nokta: açıklama, alıntı öncesi', 'Üç nokta: yarım bırakma, bekletme'],
    },
    {
      no: 15, ad: 'Sözel Mantık / Analoji', prio: 'orta', qs: '2-3',
      hafta: '7',
      aciklama: '"A:B gibi C:?" biçimindeki analoji soruları ve sözel muhakeme.',
      notlar: ['Parça-bütün, araç-amaç, neden-sonuç, genel-özel ilişkilerini bul.', '"Kalem: Yazmak = Makas: ?" → Kesmek'],
    },
  ],
  haftaPlan: [
    { hafta: '1-2', baslik: 'Paragraf Ustalığı', topics: ['Ana düşünce', 'Destekleyici fikir', 'Boşluk doldurma'], aciklama: 'Günde 10-15 paragraf sorusu çöz. Önce OKUYARAK anlamaya çalış, sonra seçeneklere bak.', sorular: 'Günde 20 Türkçe sorusu', renk: '#3b82f6' },
    { hafta: '3-4', baslik: 'Anlam Bilgisi', topics: ['Sözcükte anlam', 'Deyim-Atasözü', 'Ses olayları'], aciklama: 'Eş anlamlı/zıt anlamlı sözcük listeleri hazırla. Her gün 5 deyim ve 5 atasözü ezberle.', sorular: 'Günde 25 Türkçe sorusu', renk: '#60a5fa' },
    { hafta: '5-6', baslik: 'Dil Bilgisi', topics: ['Sözcük türleri', 'Cümlenin ögeleri', 'Fiil çekimi', 'Yazım kuralları'], aciklama: 'Kural tabloları oluştur. Her eki örneklerle öğren. Çıkmış sorulardan pratik yap.', sorular: 'Günde 20 Türkçe sorusu', renk: '#93c5fd' },
    { hafta: '7-8', baslik: 'Sözel Mantık + Tekrar', topics: ['Analoji', 'Noktalama', 'Çıkmış soru bankası'], aciklama: 'Geçmiş yılların tüm Türkçe sorularını çöz. Zaman tutarak 30 soruyu 30 dk\'da bitirmeyi hedefle.', sorular: 'Günde 30 Türkçe sorusu', renk: '#bfdbfe' },
    { hafta: '9-16', baslik: 'Yoğun Tekrar + Deneme', topics: ['Haftalık 2 tam deneme', 'Hata analizi', 'Eksik konular'], aciklama: 'Yeni konu öğrenme dönemi bitti. Sadece çöz, analiz et ve tekrar et. Paragrafta hız kazan.', sorular: 'Haftada 60+ Türkçe sorusu', renk: '#1d4ed8' },
  ],
  tips: [
    { icon: '📝', txt: '<strong>Paragraf önce gel!</strong> Türkçe\'nin %50\'si paragraf. Günde 10 paragraf sorusu çözmek, konu okumaktan çok daha etkilidir.' },
    { icon: '⏱️', txt: '<strong>Zaman yönetimi:</strong> Türkçe için 30 soruya 30-35 dk ayır. Paragraf başına ~2 dk, dil bilgisi başına ~45 sn.' },
    { icon: '📖', txt: '<strong>Aktif okuma:</strong> Paragrafı okurken altını çiz, anahtar kelimeleri daire içine al. Pasif okuma etkisizdir.' },
    { icon: '🔤', txt: '<strong>Dil bilgisi ezber değil anlam:</strong> Kuralları "neden" diye düşünerek öğren. Ezber değil mantık işe yarar.' },
  ],
};

// ===== MATEMATİK VERİSİ =====
const MATEMATIK = {
  color: C.purple,
  overview: [
    { val: 30, label: 'Toplam Soru' },
    { val: 24, label: 'Hedef Net' },
    { val: '90 dk', label: 'Günlük Süre' },
    { val: '%80', label: 'Doğruluk Oranı' },
    { val: '~14', label: 'Problem Sorusu' },
    { val: '~6', label: 'Sayısal Mantık' },
  ],
  konular: [
    {
      no: 1, ad: 'Temel Sayı Kavramları', prio: 'yüksek', qs: '2-3', hafta: '1',
      aciklama: 'Tam sayılar, doğal sayılar, asal sayılar, çift-tek, bölünebilme kuralları.',
      notlar: ['Bölünebilme: 2 ile → son rakam çift; 3 ile → rakamlar toplamı 3\'e bölünür; 9 ile → rakamlar toplamı 9\'a bölünür', 'İlk 10 asal sayı: 2,3,5,7,11,13,17,19,23,29'],
    },
    {
      no: 2, ad: 'OBEB ve OKEK', prio: 'orta', qs: '1-2', hafta: '1',
      aciklama: 'En büyük ortak bölen (OBEB) ve en küçük ortak kat (OKEK) hesaplama.',
      notlar: ['OBEB = çarpanlara ayır, ortak olanların en küçük kuvvetlerini al', 'OKEK = çarpanlara ayır, tüm çarpanların en büyük kuvvetlerini al', 'OBEB × OKEK = Sayıların Çarpımı (2 sayı için)'],
    },
    {
      no: 3, ad: 'Üslü Sayılar', prio: 'orta', qs: '1-2', hafta: '1',
      aciklama: 'Üs kuralları, negatif üs, kesirli üs, üslü ifadelerin sadeleştirilmesi.',
      notlar: ['aⁿ × aᵐ = aⁿ⁺ᵐ', 'aⁿ ÷ aᵐ = aⁿ⁻ᵐ', '(aⁿ)ᵐ = aⁿˣᵐ', 'a⁰ = 1 (a≠0)', 'a⁻ⁿ = 1/aⁿ'],
    },
    {
      no: 4, ad: 'Köklü Sayılar', prio: 'orta', qs: '1-2', hafta: '1-2',
      aciklama: 'Kök alma, kök sadeleştirme, çift kök, kök içinde kök, rasyonelleştirme.',
      notlar: ['√(a×b) = √a × √b', '√(a/b) = √a/√b', '√a² = |a|', 'Payda rasyonelleştirme: 1/√2 = √2/2'],
    },
    {
      no: 5, ad: 'Mutlak Değer', prio: 'orta', qs: '1', hafta: '2',
      aciklama: '|x| ifadesinin özellikleri, mutlak değerli denklem ve eşitsizlikler.',
      notlar: ['|x| = x (x≥0), |x| = -x (x<0)', '|x| < a ⟺ -a < x < a', '|x| > a ⟺ x < -a veya x > a'],
    },
    {
      no: 6, ad: 'Sayı Problemleri', prio: 'yüksek', qs: '3-4', hafta: '2-3',
      aciklama: 'Art arda sayılar, basamak problemleri, kalıp problemleri.',
      notlar: ['Art arda çift: 2k, 2k+2, 2k+4', 'Art arda tek: 2k+1, 2k+3, 2k+5', 'Basamak: AB = 10A+B; ABC = 100A+10B+C'],
    },
    {
      no: 7, ad: 'Yüzde ve Faiz Problemleri', prio: 'yüksek', qs: '2-3', hafta: '3',
      aciklama: 'Yüzde artış/azalış, iskonto, basit faiz, bileşik faiz.',
      notlar: ['a\'nın b%\'i = a × b/100', 'a, b% artarsa → a × (1+b/100)', 'Basit faiz: F = A×n×r/100', 'İki ardışık % değişim: (1+x)(1+y)-1'],
    },
    {
      no: 8, ad: 'Yaş Problemleri', prio: 'yüksek', qs: '2-3', hafta: '3',
      aciklama: 'Şimdiki yaş, geçmişteki/gelecekteki yaş ilişkileri.',
      notlar: ['x yıl önce: yaş - x', 'x yıl sonra: yaş + x', 'Yaş farkı her zaman sabittir.', '"A, B\'nin 2 katı idi" → eski yaşlar üzerine denklem kur'],
    },
    {
      no: 9, ad: 'Hız – Zaman – Mesafe', prio: 'yüksek', qs: '2-3', hafta: '4',
      aciklama: 'Yol-hız-zaman ilişkisi, ortalama hız, karşılaşma, yetişme problemleri.',
      notlar: ['Hız = Mesafe / Zaman', 'Ortalama hız = Toplam mesafe / Toplam süre', 'Karşılaşma: hızlar toplanır | Yetişme: hızlar çıkarılır'],
    },
    {
      no: 10, ad: 'İşçi ve Havuz Problemleri', prio: 'yüksek', qs: '2', hafta: '4',
      aciklama: 'Birlikte çalışma hızı, musluk-havuz ilişkisi.',
      notlar: ['A, işi x günde; B, işi y günde bitirir → birlikte: xy/(x+y) günde', 'Havuz: dolduran borunun 1 günlük katkısı pozitif, boşaltan negatif'],
    },
    {
      no: 11, ad: 'Kesir Problemleri', prio: 'orta', qs: '1-2', hafta: '4-5',
      aciklama: 'Bir sayının kesri kadar kalan, paraya ayrılan pay problemleri.',
      notlar: ['x\'in 2/3\'ü → x × 2/3', 'Kalan = Toplam - Harcanan', 'Ardışık işlemlerde: önce biri al, kalanın diğerini al'],
    },
    {
      no: 12, ad: 'Sayısal Mantık / Dizi ve Örüntü', prio: 'yüksek', qs: '3-4', hafta: '5',
      aciklama: 'Sayı dizileri, harf-sayı şifreleme, tablo örüntüsü, görsel örüntü.',
      notlar: ['Aritmetik dizi: fark sabit', 'Geometrik dizi: oran sabit', 'Fibonacci: her terim önceki ikinin toplamı', 'Tablo sorusunda satır ve sütun mantığını bul'],
    },
    {
      no: 13, ad: 'Grafik Yorumlama', prio: 'orta', qs: '1-2', hafta: '6',
      aciklama: 'Çubuk grafik, pasta grafik, çizgi grafik üzerinden veri okuma ve hesaplama.',
      notlar: ['Önce eksen birimlerini oku.', 'Yüzde sorusunda: (parça/toplam) × 100', 'Artış oranı: (fark/eski) × 100'],
    },
    {
      no: 14, ad: 'Temel Geometri — Açılar ve Üçgen', prio: 'düşük', qs: '2', hafta: '6-7',
      aciklama: 'Açı türleri, üçgen çeşitleri, iç açılar toplamı, Pisagor teoremi.',
      notlar: ['Üçgen iç açılar toplamı: 180°', 'Dış açı = diğer iki iç açının toplamı', 'Pisagor: a² + b² = c² (dik üçgende)'],
    },
    {
      no: 15, ad: 'Alan ve Çevre', prio: 'düşük', qs: '1-2', hafta: '7',
      aciklama: 'Kare, dikdörtgen, üçgen, daire alan ve çevre formülleri.',
      notlar: ['Kare: A=a², Ç=4a', 'Dikdörtgen: A=a×b, Ç=2(a+b)', 'Üçgen: A=(a×h)/2', 'Daire: A=πr², Ç=2πr'],
    },
  ],
  formüller: [
    { title: '📏 Hız-Mesafe-Zaman', body: '<code>Hız = Mesafe ÷ Zaman</code><br>Ortalama hız = Toplam Mesafe ÷ Toplam Süre<br>Karşılaşmada hızlar toplanır.' },
    { title: '💧 İşçi-Havuz', body: '<code>1/t = 1/t₁ + 1/t₂</code><br>Birlikte süre = t₁×t₂÷(t₁+t₂)<br>Havuzda doldurandan boşaltanı çıkar.' },
    { title: '📊 Yüzde', body: '<code>A\'nın b%\'i = A×b/100</code><br>Artış: A×(1+b/100)<br>Azalış: A×(1-b/100)' },
    { title: '🎂 Yaş', body: 'Yaş farkı sabittir.<br>x yıl sonra: yaş+x<br>x yıl önce: yaş-x<br>Denklem kurarak çöz.' },
    { title: '📐 Geometri', body: 'Üçgen: A=(taban×yükseklik)÷2<br>Dikdörtgen: A=a×b<br>Daire: A=πr²<br>Pisagor: a²+b²=c²' },
    { title: '🔢 Faiz', body: 'Basit: F=A×n×r÷100<br>Bileşik: F=A×(1+r/100)ⁿ<br>İskonto: indirimli fiyat=fiyat×(1-r/100)' },
  ],
  haftaPlan: [
    { hafta: '1-2', baslik: 'Sayı Temeli', topics: ['Tam/asal sayılar', 'OBEB-OKEK', 'Üslü-köklü sayılar', 'Mutlak değer'], aciklama: 'Formülleri anla, ezberden kaçın. Her konudan 20\'şer çıkmış soru çöz.', sorular: 'Günde 20 Matematik sorusu', renk: '#8b5cf6' },
    { hafta: '3-4', baslik: 'Problem Tipleri', topics: ['Sayı-basamak', 'Yüzde-faiz', 'Yaş', 'Hız-mesafe', 'İşçi-havuz'], aciklama: 'Her problem tipini 3 farklı soruyla öğren. Şablonları ezberle ama değişkeni değiştirmeyi bil.', sorular: 'Günde 25 Matematik sorusu', renk: '#a78bfa' },
    { hafta: '5-6', baslik: 'Mantık ve Grafik', topics: ['Sayısal mantık', 'Dizi-örüntü', 'Grafik yorumlama', 'Kesir'], aciklama: 'Sayısal mantık soruları artıyor. Bu kısma özellikle zaman ayır. Örüntüde ilk 4 terimi yaz, kuralı bul.', sorular: 'Günde 25 Matematik sorusu', renk: '#c4b5fd' },
    { hafta: '7-8', baslik: 'Geometri + Tekrar', topics: ['Açılar', 'Üçgen', 'Alan-çevre', 'Çıkmış soru bankası'], aciklama: 'Geometriden 3-4 soru gelir, fazla zaman harcama. Çıkmış soruların tamamını çöz. Hız çalışması yap.', sorular: 'Günde 30 Matematik sorusu', renk: '#ddd6fe' },
    { hafta: '9-16', baslik: 'Deneme + Hata Analizi', topics: ['Haftada 2 deneme', 'Eksik konu tekrarı', 'Hız geliştirme'], aciklama: '30 soruyu 40 dakikada çöz. Problem şablonlarını gözden geçir. En zor problemlere saldır.', sorular: 'Haftada 60+ Matematik sorusu', renk: '#6d28d9' },
  ],
  tips: [
    { icon: '🔢', txt: '<strong>Problem şablonları:</strong> Her problem tipinin bir kurulum şablonu var. Şablonu öğren, sayıları değiştir.' },
    { icon: '⏱️', txt: '<strong>Matematik için 40 dk ayır:</strong> 30 soruyu 40 dakikada bitir. Soru başına ~1,3 dk.' },
    { icon: '🧮', txt: '<strong>Geometriden fazla vakit harcama:</strong> 3-4 soru için çok zaman harcama. Önce problemleri bitir.' },
    { icon: '📊', txt: '<strong>Sayısal mantık artıyor:</strong> Son sınavlarda bu bölüm ağırlık kazandı. Haftada en az 3 kez çalış.' },
  ],
};

// ===== TARİH VERİSİ =====
const TARIH = {
  color: C.amber,
  overview: [
    { val: 27, label: 'Toplam Soru' },
    { val: 21, label: 'Hedef Net' },
    { val: '60 dk', label: 'Günlük Süre' },
    { val: '%78', label: 'Doğruluk Oranı' },
    { val: '~8', label: 'İnkılap Sorusu' },
    { val: '~10', label: 'Osmanlı Sorusu' },
  ],
  konular: [
    { no:1, ad:'İslamiyet Öncesi Türk Tarihi', prio:'orta', qs:'1-2', hafta:'1', aciklama:'Asya Hun, Göktürk ve Uygur devletleri. Temel özellikleri ve yönetim anlayışları.', notlar:['Göktürkler: İlk Türkçe yazılı belge (Orhun Kitabeleri)', 'Uygurlar: İlk şehirleşen Türk devleti, kağıt para', 'İslamiyet\'i kabul eden ilk Türk devleti: Karahanlılar'] },
    { no:2, ad:'Türk-İslam Devletleri', prio:'orta', qs:'2-3', hafta:'1-2', aciklama:'Karahanlılar, Gazneliler, Büyük Selçuklu, Anadolu Selçuklu devletleri.', notlar:['İlk Türk-İslam devleti: Karahanlılar', 'Dandanakan Savaşı (1040): Selçuklular Gaznelileri yendi', 'Malazgirt (1071): Anadolu kapıları açıldı → Sultan Alparslan', 'Anadolu Selçuklu başkenti: Konya'] },
    { no:3, ad:'Osmanlı Devleti — Kuruluş (1299-1453)', prio:'yüksek', qs:'2-3', hafta:'2', aciklama:'Kuruluştan Fatih\'e kadar temel olaylar, kurumlar ve padişahlar.', notlar:['1299: Osmanlı\'nın kuruluşu — Osman Bey', '1326: İznik alındı, ilk başkent Bursa', '1389: I. Kosova → Devşirme sistemi yaygınlaştı', '1396: Niğbolu — Haçlılar yenildi', '1402: Ankara — Timur yendi; Fetret Devri'] },
    { no:4, ad:'Osmanlı Devleti — Yükselme (1453-1579)', prio:'yüksek', qs:'3-4', hafta:'2-3', aciklama:'Fatih Sultan Mehmed\'den III. Murad\'a İstanbul\'un fethinden Sokullu\'nun ölümüne.', notlar:['1453: İstanbul Fethri — Fatih Sultan Mehmed', '1514: Çaldıran — Şah İsmail yenildi (Doğu Anadolu alındı)', '1516-17: Mercidabık ve Ridaniye — Mısır alındı; Halifelik geçti', '1521: Belgrad; 1522: Rodos; 1526: Mohaç — Kanuni', '1571: İnebahtı yenilgisi — Donanma güçlendirme başladı'] },
    { no:5, ad:'Osmanlı Devleti — Duraklama (1579-1699)', prio:'yüksek', qs:'2-3', hafta:'3', aciklama:'Celali isyanları, Kadızadeliler, Köprülüler, Viyana kuşatmaları.', notlar:['1683: II. Viyana Kuşatması — başarısız → gerileme başladı', '1699: Karlofça → Osmanlı ilk kez toprak verdi (Macaristan vs.)', 'Duraklama nedenleri: kapitülasyonlar, devşirme bozulması, Coğrafi keşifler'] },
    { no:6, ad:'Osmanlı Devleti — Gerileme (1699-1792)', prio:'yüksek', qs:'2', hafta:'3-4', aciklama:'Islahat denemeleri, Lale Devri, Avrupa ile ilişkiler, ilk matbaa.', notlar:['1718: Pasarofça — toprak kayıpları', 'Lale Devri: Nevşehirli İbrahim Paşa; ilk matbaa (1727)', '1774: Küçük Kaynarca → Osmanlı\'nın en ağır antlaşması'] },
    { no:7, ad:'Osmanlı Devleti — Dağılma (1792-1922)', prio:'yüksek', qs:'2-3', hafta:'4', aciklama:'Tanzimat, Islahat, Meşrutiyet, Osmanlıcılık-İslamcılık-Türkçülük akımları.', notlar:['1839: Tanzimat Fermanı — Mustafa Reşit Paşa', '1856: Islahat Fermanı — dış baskıyla', '1876: I. Meşrutiyet — Mithat Paşa', '1908: II. Meşrutiyet — İttihat ve Terakki', '1913: Bab-ı Ali Baskını — İTC tek parti'] },
    { no:8, ad:'Osmanlı Kültür ve Medeniyeti', prio:'orta', qs:'1-2', hafta:'4', aciklama:'Divan-ı Hümayun, tımar sistemi, lonca, medrese yapısı, mimari.', notlar:['Divan-ı Hümayun: en yüksek yönetim kurulu', 'Tımar: askeri hizmete karşılık toprak', 'Lonca: esnaf örgütü — Ahilik geleneği'] },
    { no:9, ad:'I. Dünya Savaşı ve Mondros', prio:'yüksek', qs:'1-2', hafta:'5', aciklama:'Osmanlı\'nın savaşa girişi, cepheler, Mondros Mütarekesi\'nin önemi.', notlar:['1914: İttifak: Almanya + Avusturya / İtilaf: İngiltere+Fransa+Rusya', 'Osmanlı İttifak yanında savaşa girdi.', '1918: Mondros Mütarekesi → İşgaller başladı', 'Mondros\'ta Boğazlar İtilaf devletlerine açıldı.'] },
    { no:10, ad:'Kurtuluş Savaşı — Hazırlık ve Teşkilatlanma', prio:'yüksek', qs:'2', hafta:'5', aciklama:'Mustafa Kemal\'in Anadolu\'ya geçişi, kongreler, TBMM\'nin açılması.', notlar:['19 Mayıs 1919: M.Kemal Samsun\'a çıktı', 'Erzurum Kongresi (23 Tem 1919): doğu bölgesi', 'Sivas Kongresi (4-11 Eyl 1919): ulusal birlik', '23 Nisan 1920: TBMM açıldı', 'Amasya Tamimi: ilk resmi belge → "Vatanın bütünlüğü tehlikede"'] },
    { no:11, ad:'Kurtuluş Savaşı Cepheleri', prio:'yüksek', qs:'2', hafta:'5-6', aciklama:'Doğu, Güney, Batı Cepheleri — sırasıyla ve sonuçları.', notlar:['Doğu Cephesi: Kâzım Karabekir → Ermenilere karşı → Gümrü (1920)', 'Güney Cephesi: Kuva-yı Milliye → Fransızlara karşı → Ankara Antlaşması (1921)', '1. İnönü (Ocak 1921): İlk zafer', '2. İnönü (Mart-Nisan 1921)', 'Sakarya (Ağustos 1921): Büyük zafere giden yol', 'Büyük Taarruz (Ağustos 1922) → Mudanya → Lozan'] },
    { no:12, ad:'Lozan Antlaşması (1923)', prio:'yüksek', qs:'1', hafta:'6', aciklama:'Misak-ı Millî sınırları, kapitülasyonların kaldırılması, Boğazlar.', notlar:['24 Temmuz 1923: Lozan imzalandı', 'Kapitülasyonlar kaldırıldı → tam bağımsızlık', 'Nüfus mübadelesi: Türkler-Rumlar', 'Boğazlar: Türkiye\'nin kontrolüne bırakıldı (kısmen)', 'Musul meselesi askıya alındı'] },
    { no:13, ad:'Atatürk İlkeleri (6 İlke)', prio:'yüksek', qs:'3-4', hafta:'6-7', aciklama:'Cumhuriyetçilik, Milliyetçilik, Halkçılık, Devletçilik, Laiklik, Devrimcilik.', notlar:['CUMHURİYETÇİLİK: Egemenlik kayıtsız şartsız milletindir.', 'MİLLİYETÇİLİK: Türk milletini yüceltmek.', 'HALKÇILIK: Kanun önünde eşitlik, sınıf ayrımı yok.', 'DEVLETÇİLİK: Devlet ekonomiye müdahil olur.', 'LAİKLİK: Din-devlet işleri ayrılığı.', 'DEVRİMCİLİK: İnkılapları koruma ve geliştirme.'] },
    { no:14, ad:'Atatürk İnkılapları', prio:'yüksek', qs:'3-4', hafta:'7', aciklama:'Siyasi, hukuki, eğitim, ekonomi ve sosyal alanlardaki inkılaplar — tarih sırasıyla.', notlar:['1922: Saltanatın kaldırılması', '1923: Cumhuriyet ilan (29 Ekim)', '1924: Hilafetin kaldırılması | Tevhid-i Tedrisat', '1925: Şapka Kanunu | Tekke-zaviyelerin kaldırılması | Hicri→Miladi takvim', '1926: Medeni Kanun (İsviçre\'den) | Türk Ceza Kanunu', '1928: Latin alfabesi | laiklik anayasaya eklendi', '1930: Belediye seçimlerinde kadına oy hakkı', '1932: Türk Tarih Kurumu | Türk Dil Kurumu', '1934: Milletvekili seçimlerinde kadına oy hakkı | Soyadı Kanunu'] },
    { no:15, ad:'Çağdaş Türk ve Dünya Tarihi', prio:'düşük', qs:'1-2', hafta:'8', aciklama:'I. ve II. Dünya Savaşı sonrası dünya düzeni, soğuk savaş, Türkiye\'nin dış politikası.', notlar:['1945: BM kuruldu | Türkiye II. DS\'ta tarafsız kaldı', '1952: NATO\'ya katıldık', '1963: Ortaklık Antlaşması (AET)', '1974: Kıbrıs Barış Harekâtı'] },
  ],
  haftaPlan: [
    { hafta: '1-2', baslik: 'İlk Türk ve İslam Devletleri', topics: ['İslamiyet öncesi', 'Karahanlı-Gazneli-Selçuklu', 'Anadolu Selçuklu'], aciklama: 'Kronolojik sırayla öğren. Devlet–padişah–olay üçlüsünü ezbere al. Kısa notlar hazırla.', sorular: 'Günde 10-12 Tarih sorusu', renk: '#f59e0b' },
    { hafta: '2-3', baslik: 'Osmanlı Kuruluş ve Yükselme', topics: ['Kuruluş devri', 'Fetih ve yükselme', 'Padişahlar kronolojisi'], aciklama: 'Padişah listesini ve dönem olaylarını şema olarak çiz. Her padişah için 1 kritik olay say.', sorular: 'Günde 12 Tarih sorusu', renk: '#fbbf24' },
    { hafta: '3-4', baslik: 'Duraklama, Gerileme, Dağılma', topics: ['Duraklama nedenleri', 'Tanzimat-Islahat', 'Meşrutiyetler'], aciklama: 'Islahat hareketleri kafa karıştırır. Tarih+içerik+kim üçlüsüyle tabloya al.', sorular: 'Günde 12 Tarih sorusu', renk: '#d97706' },
    { hafta: '5-6', baslik: 'Kurtuluş Savaşı', topics: ['Mondros', 'Kongreler', 'Cepheler ve sonuçları', 'Lozan'], aciklama: 'Kurtuluş Savaşı kronolojiyi öğren. Hangi kongre nerede, ne zaman, ne kararı? Ezberle.', sorular: 'Günde 12 Tarih sorusu', renk: '#b45309' },
    { hafta: '6-7', baslik: 'İnkılaplar — En Önemli Bölüm!', topics: ['6 İlke (tam ezberi)', 'İnkılaplar yıl sırasıyla', 'İnkılap alanları'], aciklama: '8 soruya yakın soru bu bölümden gelir. Tam ezber şart! Tablo yaparak yıl yıl inkılapları sırala.', sorular: 'Günde 12 Tarih sorusu', renk: '#92400e' },
    { hafta: '8-16', baslik: 'Tekrar + Çıkmış Sorular', topics: ['Tüm konular tekrar', 'Çıkmış soru bankası', 'Deneme sınavları'], aciklama: 'Tarihte ezber kritiktir. Flashcard yap. Her hafta tüm inkılapları 1 kez gözden geçir.', sorular: 'Haftada 40+ Tarih sorusu', renk: '#78350f' },
  ],
  tips: [
    { icon: '📋', txt: '<strong>İnkılap tablosu yap:</strong> Yıl | İnkılap adı | Hangi alanda | Önemi — bu tablo 8 soru değer eder.' },
    { icon: '👑', txt: '<strong>Padişahlar listesi:</strong> Osman → Orhan → I.Murat → Yıldırım → Çelebi → II.Murat → Fatih → Bayezid → Yavuz → Kanuni sırasını bilmek yeterli.' },
    { icon: '🗺️', txt: '<strong>Antlaşmalar kritik:</strong> Her antlaşmanın tarihi ve ne kaybettiğimiz/kazandığımız çıkar. Karlofça, Küçük Kaynarca, Lozan ezbere bil.' },
    { icon: '📅', txt: '<strong>Kronoloji önce:</strong> Olayları sıralayabilmek birçok soruyu çözer. Önemli tarihleri 5\'er yıllık dilimlere yerleştir.' },
  ],
};

// ===== COĞRAFYA VERİSİ =====
const COGRAFYA = {
  color: C.green,
  overview: [
    { val: 18, label: 'Toplam Soru' },
    { val: 14, label: 'Hedef Net' },
    { val: '45 dk', label: 'Günlük Süre' },
    { val: '%78', label: 'Doğruluk Oranı' },
    { val: '~7', label: 'Fiziki Coğrafya' },
    { val: '~6', label: 'Ekonomik Coğrafya' },
  ],
  konular: [
    { no:1, ad:'Türkiye\'nin Coğrafi Konumu', prio:'yüksek', qs:'1-2', hafta:'1', aciklama:'Matematik konumu (36°-42°K, 26°-45°D), özel konumu, komşuları.', notlar:['En güney noktası: Beysehir gölü civarı değil — Yumurtalık (Adana)', 'En kuzey: İğneada (Kırklareli)', 'Komşular (8 ülke): Yunanistan, Bulgaristan, Gürcistan, Ermenistan, İran, Azerbaycan (Nahçıvan), Irak, Suriye'] },
    { no:2, ad:'Yer Şekilleri', prio:'yüksek', qs:'2-3', hafta:'1', aciklama:'Dağlar, ovalar, platolar, vadiler — Türkiye\'nin yer şekli özellikleri.', notlar:['En yüksek dağ: Ağrı (5137 m)', 'En büyük ova: Konya Ovası', 'Kıyıya paralel dağlar: Karadeniz (Pontik), Akdeniz (Toros)', 'Kıyıya dik dağlar: Ege kıyıları → girintili çıkıntılı kıyı'] },
    { no:3, ad:'Akarsular ve Göller', prio:'orta', qs:'1-2', hafta:'1-2', aciklama:'Türkiye\'nin başlıca akarsuları, göller ve özellikleri.', notlar:['En uzun akarsu: Kızılırmak (1355 km)', 'En büyük göl: Van Gölü (soda gölü)', 'En büyük tatlı su gölü: Beyşehir', 'Fırat+Dicle: Mezopotamya ovasını besler', 'Dalyan Gölü: lagün gölü'] },
    { no:4, ad:'İklim Özellikleri', prio:'yüksek', qs:'2-3', hafta:'2', aciklama:'6 bölgede farklı iklim tipleri ve özellikleri.', notlar:['Karadeniz iklimi: yıl boyu yağış, ılıman → fındık, çay, mısır', 'Akdeniz iklimi: yazın kurak, kışın yağışlı → zeytin, narenciye', 'Karasal iklim: İç Anadolu/Doğu → geniş yıllık fark, az yağış → buğday, arpa', 'Doğu Anadolu: kışlar çok sert, yazlar kısa → mera ve hayvancılık', 'En fazla yağış: Rize (Karadeniz)'] },
    { no:5, ad:'Bitki Örtüsü ve Toprak Tipleri', prio:'orta', qs:'1', hafta:'2', aciklama:'Ormanlar, step, makiler, kıyı veg. ve toprak çeşitleri.', notlar:['Maki: Akdeniz kıyıları (kış yağışlarına uyum sağlamış)', 'Step (Bozkır): İç Anadolu ve Doğu Anadolu', 'Orman: Karadeniz (en geniş)', 'Terra rossa: Akdeniz kırmızı toprak', 'Volkanik toprak: Doğu Anadolu'] },
    { no:6, ad:'Nüfus ve Dağılışı', prio:'yüksek', qs:'1-2', hafta:'3', aciklama:'Nüfus artışı, nüfus yoğunluğu, göç, kentleşme.', notlar:['En kalabalık il: İstanbul', 'En seyrek il: Tunceli', 'Nüfus yoğunluğu fazla: Marmara, Ege kıyıları, Çukurova', 'Göç alan iller: İstanbul, İzmir, Ankara, Bursa', 'Göç veren: Doğu ve Kuzeydoğu Anadolu'] },
    { no:7, ad:'Yerleşme', prio:'orta', qs:'1', hafta:'3', aciklama:'Kır ve şehir yerleşmesi, köy tipleri, şehirleşme oranı.', notlar:['Dağınık yerleşme: engebeli, ormanlık alanlarda (Karadeniz)', 'Toplu yerleşme: ovalık, düz alanlarda (İç Anadolu)', 'Kıyı kumullarında yerleşme az görülür.'] },
    { no:8, ad:'Tarım Ürünleri', prio:'yüksek', qs:'2', hafta:'3-4', aciklama:'Hangi ürün hangi bölgede yetişir — bölgesel eşleştirme.', notlar:['Çay, fındık → Karadeniz', 'Zeytin, narenciye, pamuk, tütün → Ege+Akdeniz', 'Buğday, şeker pancarı → İç Anadolu', 'Tütün → Ege (İzmir)', 'Pirinç → Bafra, Çarşamba ovaları', 'Antep fıstığı → Güneydoğu Anadolu'] },
    { no:9, ad:'Hayvancılık', prio:'orta', qs:'1', hafta:'4', aciklama:'Büyükbaş, küçükbaş, kanatlı hayvancılık ve bölgesel dağılım.', notlar:['Manda: Karadeniz bölgesi', 'Koyun+keçi: Doğu Anadolu ve İç Anadolu', 'Arıcılık: Doğu Anadolu, Ege', 'Balıkçılık: Karadeniz (hamsi, palamut)', 'Antalya-Urfa: seracılık'] },
    { no:10, ad:'Madenler ve Enerji Kaynakları', prio:'yüksek', qs:'1-2', hafta:'4', aciklama:'Başlıca maden yatakları ve enerji kaynakları — hangi ilde, ne çıkar.', notlar:['Kömür (taş): Zonguldak', 'Kömür (linyit): Afyonkarahisar, Konya, Kütahya', 'Demir: Divriği (Sivas)', 'Bakır: Ergani (Diyarbakır), Murgul (Artvin)', 'Bor: Eskişehir, Kütahya, Balıkesir → Dünya rezervinin %70\'i Türkiye\'de', 'Tuz: Tuz Gölü (İç Anadolu)', 'Petrol: Batman, Silopi', 'Doğalgaz: İthal + Trakya sahası'] },
    { no:11, ad:'7 Coğrafi Bölge', prio:'yüksek', qs:'2-3', hafta:'5', aciklama:'Her bölgenin fiziki, beşeri ve ekonomik özellikleri — karşılaştırmalı.', notlar:['KARADENİZ: En fazla yağış, ormanlık, çay-fındık-mısır, dağ turizmi', 'EGE: Girintili-çıkıntılı kıyı, zeytin-tütün-incir-üzüm, turizm', 'AKDENİZ: Yaz turizmi en yoğun, narenciye-pamuk-seracılık', 'İÇ ANADOLU: En az yağış, buğday-arpa, tuz gölü, Ankara', 'DOĞU ANADOLU: En yüksek, en soğuk, hayvancılık, Van Gölü', 'GÜNEYDOĞU: Dicle-Fırat, fıstık-pamuk, GAP projesi', 'MARMARA: En kalabalık, sanayileşmiş, İstanbul'] },
  ],
  haftaPlan: [
    { hafta: '1-2', baslik: 'Fiziki Coğrafya', topics: ['Konum ve sınırlar', 'Yer şekilleri', 'Akarsular-göller', 'İklim'], aciklama: 'Türkiye haritası üzerinde çalış. Dağlar, ovalar, akarsular, iklim bölgelerini haritada gör.', sorular: 'Günde 8-10 Coğrafya sorusu', renk: '#10b981' },
    { hafta: '3-4', baslik: 'Beşeri ve Ekonomik', topics: ['Nüfus', 'Tarım ürünleri', 'Hayvancılık', 'Madenler'], aciklama: 'Ürün-bölge eşleşmelerini tablo yaparak ezberle. Maden-il eşleşmesini flashcard ile çalış.', sorular: 'Günde 8-10 Coğrafya sorusu', renk: '#34d399' },
    { hafta: '5-6', baslik: '7 Bölge Detayı', topics: ['Her bölgenin özellikleri', 'Karşılaştırmalı sorular'], aciklama: '7 bölgeyi karşılaştırmalı tablo yap. "En çok X hangi bölge?" sorularına hazırlan.', sorular: 'Günde 10 Coğrafya sorusu', renk: '#059669' },
    { hafta: '7-16', baslik: 'Tekrar + Çıkmış', topics: ['Harita soruları', 'Çıkmış soru bankası'], aciklama: 'Harita üzerinde göstererek tekrar et. Coğrafya görsel bellekle öğrenilir.', sorular: 'Haftada 30+ Coğrafya sorusu', renk: '#065f46' },
  ],
  tips: [
    { icon: '🗺️', txt: '<strong>Harita zorunlu:</strong> Türkiye haritası olmadan Coğrafya çalışma. Bölgeleri, dağları, nehirleri haritada gör.' },
    { icon: '📊', txt: '<strong>Tablo yaparak çalış:</strong> Ürün-Bölge tablosu, Maden-İl tablosu. Karşılaştırmalı öğrenmek sorularda işe yarar.' },
    { icon: '🌡️', txt: '<strong>İklim kuralı:</strong> Kıyıda ılıman, iç kesimlerde sert. Yüksekte serin. Akdeniz\'de yazın kurak.' },
    { icon: '🏆', txt: '<strong>"En" soruları:</strong> "En uzun akarsu", "En büyük göl", "En yüksek dağ" her sınavda çıkar. Listele ve ezberle.' },
  ],
};

// ===== VATANDAŞLIK VERİSİ =====
const VATANDASLIK = {
  color: C.pink,
  overview: [
    { val: 9, label: 'Toplam Soru' },
    { val: 7, label: 'Hedef Net' },
    { val: '30 dk', label: 'Günlük Süre' },
    { val: '%78', label: 'Doğruluk Oranı' },
    { val: '~4', label: 'Anayasa Sorusu' },
    { val: '~3', label: 'Hukuk Sorusu' },
  ],
  konular: [
    { no:1, ad:'Hukukun Temel Kavramları', prio:'yüksek', qs:'1-2', hafta:'1', aciklama:'Hukuk dalları (kamu-özel), hukuk kuralı özellikleri, yaptırım türleri.', notlar:['Kamu hukuku: devlet ile bireyler arası (Anayasa, Ceza, İdare...)', 'Özel hukuk: bireyler arası (Medeni, Borçlar, Ticaret...)', 'Hukuki yaptırım türleri: ceza, cebri icra, hükümsüzlük, iptal'] },
    { no:2, ad:'Türkiye Cumhuriyeti\'nin Temel Özellikleri', prio:'yüksek', qs:'1', hafta:'1', aciklama:'Anayasa md. 2: "Türkiye Cumhuriyeti, demokratik, laik ve sosyal bir hukuk devletidir."', notlar:['Demokrasi: halk egemenliği', 'Laik devlet: din-devlet ayrılığı', 'Hukuk devleti: devlet hukuka bağlı', 'Sosyal devlet: halka hizmet sunar'] },
    { no:3, ad:'1982 Anayasası — Genel Esaslar', prio:'yüksek', qs:'1-2', hafta:'1-2', aciklama:'Egemenlik, devletin bütünlüğü, resmi dil, başkent, bayrak, milli marş.', notlar:['Egemenlik: kayıtsız şartsız milletindir (md.6)', 'Resmi dil: Türkçe (md.3)', 'Başkent: Ankara (md.3)', 'Devlet şekli: Cumhuriyet değiştirilemez (md.4)', 'Bayrağımız: Ay-yıldızlı al bayrak'] },
    { no:4, ad:'Temel Hak ve Özgürlükler', prio:'yüksek', qs:'2', hafta:'2', aciklama:'Hak türleri: kişi hakları, sosyal-ekonomik haklar, siyasi haklar. Sınırlandırma ölçütleri.', notlar:['Kişi hakları: yaşam hakkı, özgürlük, ifade özgürlüğü...', 'Sosyal haklar: eğitim, sağlık, çalışma, konut...', 'Siyasi haklar: seçme-seçilme, referandum, dilekçe...', 'Temel hak sınırlandırması: Anayasa md.13 — ancak kanunla, özüne dokunulamaz'] },
    { no:5, ad:'Yasama — TBMM', prio:'orta', qs:'1', hafta:'2', aciklama:'TBMM\'nin yapısı, görevleri, seçim sistemi, milletvekili sayısı ve dokunulmazlık.', notlar:['600 milletvekili', 'Seçim: 5 yılda bir, 18 yaş seçmen, 25 yaş aday', 'Yasama dokunulmazlığı: milletvekilleri görevleri sırasında korunur', 'TBMM görevleri: kanun yapmak, bütçeyi onaylamak, Cumhurbaşkanı seçmek (dolaylı değil, halk seçiyor artık)'] },
    { no:6, ad:'Yürütme — Cumhurbaşkanı ve Bakanlar', prio:'orta', qs:'1', hafta:'3', aciklama:'Cumhurbaşkanlığı hükümet sistemi (2018 sonrası), görevler, seçim.', notlar:['Cumhurbaşkanı: 5 yılda bir, halk tarafından, 40 yaş, %50+1', 'Cumhurbaşkanı: kanun hükmünde kararname çıkarabilir', 'Bakanlar: Cumhurbaşkanı atar ve görevden alır', 'Artık Başbakan yok (2018\'de kaldırıldı)'] },
    { no:7, ad:'Yargı Organları', prio:'orta', qs:'1', hafta:'3', aciklama:'Anayasa Mahkemesi, Yargıtay, Danıştay, Sayıştay, AYM görevleri.', notlar:['Anayasa Mahkemesi: kanunların anayasaya uygunluğu', 'Yargıtay: adli yargı en üst mahkeme', 'Danıştay: idare mahkemelerinin üst mahkemesi', 'Sayıştay: kamu harcamaları denetimi', 'HSYK → HSK: hakim ve savcı atama'] },
    { no:8, ad:'Yerel Yönetimler', prio:'düşük', qs:'1', hafta:'3', aciklama:'İl özel idaresi, belediye, köy — yapı ve görevler.', notlar:['Belediye: nüfus 5.000 ve üzeri yerleşim yerleri', 'Büyükşehir belediyesi: nüfus 750.000+', 'İl özel idaresi: il genelinde hizmet (kırsal)', 'Köy: tüzel kişiliği olan en küçük yerel yönetim birimi'] },
  ],
  haftaPlan: [
    { hafta: '1-2', baslik: 'Anayasa ve Temel Haklar', topics: ['Hukuk kavramları', '1982 Anayasası esaslar', 'Temel haklar'], aciklama: 'Anayasa maddelerini sırasıyla öğren. Ezber gereken maddeler: 1, 2, 3, 4, 6, 13.', sorular: 'Günde 5-6 Vatandaşlık sorusu', renk: '#ec4899' },
    { hafta: '3-4', baslik: 'Devlet Organları', topics: ['TBMM', 'Cumhurbaşkanlığı sistemi', 'Yargı organları', 'Yerel yönetimler'], aciklama: '9 sorudan 7 net almak için her konudan 1-2 soruyu doğru yapmak yeterli. Fazla derine gitme.', sorular: 'Günde 5-6 Vatandaşlık sorusu', renk: '#f472b6' },
    { hafta: '5-16', baslik: 'Tekrar + Çıkmış Sorular', topics: ['Çıkmış soru bankası', 'Anayasa maddeleri tekrar'], aciklama: 'Vatandaşlık için haftada 1-2 saat yeterli. Çıkmış sorular büyük kısmı kapsar.', sorular: 'Haftada 15+ Vatandaşlık sorusu', renk: '#be185d' },
  ],
  tips: [
    { icon: '⚖️', txt: '<strong>Anayasa madde numaraları:</strong> 1 (devletin adı), 2 (nitelikleri), 3 (bütünlüğü), 4 (değiştirilemez), 6 (egemenlik) ezberle.' },
    { icon: '🏛️', txt: '<strong>2018 sistemi farkı:</strong> Artık başbakan yok. Cumhurbaşkanı hem devlet başkanı hem yürütme başkanı. Bu çok çıkıyor.' },
    { icon: '📋', txt: '<strong>Mahkeme-Görev eşleşmesi:</strong> Anayasa Mahkemesi=kanun denetimi, Yargıtay=son adli mahkeme, Danıştay=idare davaları.' },
    { icon: '💡', txt: '<strong>9 sorudan 7 al:</strong> Bu derste fazla zaman harcama. Çıkmış soruları çöz, temel kavramları öğren, ilerle.' },
  ],
};

// ===== GÜNCEL BİLGİLER VERİSİ =====
const GUNCEL = {
  color: C.red,
  overview: [
    { val: 6, label: 'Toplam Soru' },
    { val: '2-4', label: 'Hedef Net' },
    { val: '~30 dk', label: 'Haftalık Süre' },
    { val: 'Haber', label: 'Çalışma Yöntemi' },
  ],
  konular: [
    { no:1, ad:'Türkiye\'nin Güncel Siyasi Olayları', prio:'orta', qs:'1-2', hafta:'Sürekli', aciklama:'Son 6 aydaki önemli siyasi gelişmeler, seçimler, önemli kararlar.', notlar:['TRT Haber, BBC Türkçe\'yi düzenli takip et.', 'Önemli yasal değişiklikler ve Meclis kararları.', 'Sınav öncesi son 2 ayın özetini çıkar.'] },
    { no:2, ad:'Dünya Gündemindeki Gelişmeler', prio:'orta', qs:'1-2', hafta:'Sürekli', aciklama:'Uluslararası örgütler, önemli anlaşmalar, küresel olaylar.', notlar:['BM, NATO, AB ilişkileri', 'Aktif çatışma bölgeleri (genel bilgi)', 'G20, G7 kararları ve liderler'] },
    { no:3, ad:'Kültürel ve Bilimsel Haberler', prio:'düşük', qs:'1', hafta:'Haftalık', aciklama:'Nobel ödülleri, büyük bilimsel keşifler, sanat-spor dünyasındaki kayıplar.', notlar:['Nobel ödülleri: kim aldı, hangi alanda', 'Türkiye\'den uluslararası ödüller', 'Önemli vefatlar (uluslararası figürler)'] },
    { no:4, ad:'Türkiye\'nin Ekonomik Gelişmeleri', prio:'orta', qs:'1', hafta:'Haftalık', aciklama:'Enflasyon, faiz, büyüme, önemli ekonomik kararlar, büyük projeler.', notlar:['Merkez Bankası faiz kararları (genel)', 'Büyük altyapı projeleri (Kanal İstanbul vb.)', 'Bütçe ve dış ticaret gelişmeleri'] },
    { no:5, ad:'Önemli Atamalar ve Belgeler', prio:'orta', qs:'1', hafta:'Aylık', aciklama:'Yeni atanan bakanlar, kurumların yeni başkanları, imzalanan antlaşmalar.', notlar:['Bakanlar kurulu değişiklikleri', 'Uluslararası antlaşma imzaları', 'Kritik kurum atamalar (Merkez Bankası vb.)'] },
  ],
  haftaPlan: [
    { hafta: 'Her Gün', baslik: 'Günlük 10 dk Haber Takibi', topics: ['Sabah 1 haber özeti okuma', 'Gündemi not alma'], aciklama: 'Her sabah 10 dakika NTV/BBC Türkçe/TRT Haber oku. Önemli haberleri not al.', sorular: '—', renk: '#ef4444' },
    { hafta: 'Haftalık', baslik: 'Haftalık Özet', topics: ['O haftanın en önemli 3 haberi', 'Türkiye ve dünya karşılaştırması'], aciklama: 'Hafta sonları haftalık haber özetini çıkar. Bir deftere ana başlıkları yaz.', sorular: '~5 Güncel soru', renk: '#f87171' },
    { hafta: 'Sınav Öncesi', baslik: 'Son 2 Ay Özeti', topics: ['Son 2 aylık haberlerin özeti', 'Nobel, büyük atamalar, antlaşmalar'], aciklama: 'Sınav öncesi son 2 aylık haberleri özel olarak tara. Önemli gelişmeleri listele.', sorular: '—', renk: '#dc2626' },
  ],
  tips: [
    { icon: '📰', txt: '<strong>Kaynak önerileri:</strong> BBC Türkçe (günde 10 dk), TRT Haber, Sözcü/Cumhuriyet başlıkları. Haber okumayı alışkanlık yap.' },
    { icon: '📅', txt: '<strong>Nobel kesin çıkar:</strong> Her yıl Nobel ödülleri (Ekim ayı) KPSS\'de çıkma ihtimali yüksek. Kim aldı, hangi ülke, hangi alan.' },
    { icon: '⚠️', txt: '<strong>Çok zaman harcama:</strong> 6 sorudan 2-3 almak yeterli. Günde 10 dk haber okuyarak bunu karşılayabilirsin.' },
    { icon: '📝', txt: '<strong>Özet defter:</strong> Haftalık bir deftere 5-6 satır haber özeti yaz. Sınav öncesi bunu oku.' },
  ],
};

// ===== FAZI/AŞAMA VERİSİ =====
const PHASES = [
  {
    num: 1, name: 'Temel Kavramlar', weeks: '1-4. Hafta',
    desc: 'Tüm derslerin temel konularını öğren. Soru formatına alış. Hedef: 50-60 net.',
    tip: 'Henüz soru çözme baskısı yaratma. Önce anla, sonra uygula.',
    weekDetails: [
      { num: 1, focus: 'Türkçe Paragraf + Mat. Sayılar', items: ['Türkçe: Ana düşünce ve destekleyici fikir bulma teknikleri', 'Türkçe: 20 paragraf sorusu çözümü', 'Mat: Tam sayılar, asal sayılar, bölünebilme kuralları', 'Mat: OBEB, OKEK alıştırmaları (10 soru)', 'Tarih: İslamiyet öncesi Türk tarihi özeti', 'Coğrafya: Türkiye\'nin konumu ve komşuları'] },
      { num: 2, focus: 'Türkçe Anlam + Mat. Üslü-Köklü', items: ['Türkçe: Boşluk doldurma ve sıralama soruları (15 soru)', 'Türkçe: Sözcükte anlam, eş-zıt anlam (10 soru)', 'Mat: Üslü sayılar — kural ve uygulama (15 soru)', 'Mat: Köklü sayılar ve sadeleştirme (15 soru)', 'Tarih: Türk-İslam devletleri (Karahanlı, Gazneli, Selçuklu)', 'Coğrafya: Yer şekilleri — dağlar, ovalar, platolar'] },
      { num: 3, focus: 'Türkçe Dilbilgisi + Mat. Problemler', items: ['Türkçe: Ses bilgisi ve ses olayları (10 soru)', 'Türkçe: Sözcük türleri ve yapım ekleri (10 soru)', 'Mat: Sayı problemleri (15 soru)', 'Mat: Yüzde-faiz problemleri (15 soru)', 'Tarih: Osmanlı kuruluş dönemi', 'Coğrafya: Akarsular, göller, iklim özellikleri'] },
      { num: 4, focus: 'Yazım + Daha Fazla Problem + İlk Deneme', items: ['Türkçe: Yazım kuralları ve noktalama (10 soru)', 'Türkçe: Cümlenin ögeleri ve fiil çekimi (10 soru)', 'Mat: Yaş problemleri (15 soru)', 'Mat: Mutlak değer ve kesir problemleri (15 soru)', 'Tarih: Osmanlı yükselme dönemi', 'Coğrafya: Nüfus, yerleşme, tarım', '⭐ İLK TAM DENEME SINAVI → Analiz et'] },
    ]
  },
  {
    num: 2, name: 'Derinleştirme', weeks: '5-8. Hafta',
    desc: 'Konu bilgisini pekiştir. Bol soru çöz. Çıkmış sorulara yoğunlaş. Hedef: 65-75 net.',
    tip: 'Her dersten günlük 15-20 soru çöz. Hata defteri tut.',
    weekDetails: [
      { num: 5, focus: 'Türkçe Analoji + Mat. Mantık', items: ['Türkçe: Sözel mantık ve analoji soruları (20 soru)', 'Türkçe: Deyim-atasözü ezberi ve uygulama (10 soru)', 'Mat: Sayısal mantık ve örüntü soruları (20 soru)', 'Mat: Hız-mesafe problemleri (15 soru)', 'Tarih: Osmanlı duraklama dönemi', 'Coğrafya: Madenler ve enerji kaynakları', 'Vatandaşlık: Hukukun temel kavramları'] },
      { num: 6, focus: 'İnkılap + İşçi-Havuz + 7 Bölge', items: ['Tarih: Atatürk İlkeleri — 6 ilkeyi tam ezberle', 'Tarih: İnkılapları yıl sırasına göre tabloya al', 'Mat: İşçi-havuz ve kesir problemleri (20 soru)', 'Mat: Grafik yorumlama (10 soru)', 'Coğrafya: 7 coğrafi bölge karşılaştırmalı çalışma', 'Vatandaşlık: Anayasa esasları ve temel haklar'] },
      { num: 7, focus: 'Çıkmış Sorular Haftası', items: ['Çıkmış soru kitabından: tüm Türkçe soruları çöz', 'Çıkmış soru kitabından: tüm Matematik soruları çöz', 'Tarih: Kurtuluş Savaşı (hazırlık, kongreler)', 'Coğrafya: Ekonomik coğrafya detayları', 'Vatandaşlık: TBMM ve Cumhurbaşkanlığı sistemi', '⭐ 2. TAM DENEME SINAVI'] },
      { num: 8, focus: 'Zayıf Nokta Analizi', items: ['2. denemedeki hatalı soruları tek tek incele', 'En çok hata yapılan 3 konuya yoğunlaş', 'Tarih: Osmanlı gerileme-dağılma dönemi', 'Coğrafya: 7 bölge tekrar + harita soruları', 'Vatandaşlık: Yargı organları ve yerel yönetimler', 'Güncel bilgiler: Son 2 aylık haber özeti çıkar'] },
    ]
  },
  {
    num: 3, name: 'Pekiştirme', weeks: '9-12. Hafta',
    desc: 'Bol deneme sınavı. Hata analizi ve hızlı tekrar. Hedef: 80-88 net.',
    tip: 'Haftada 2 tam deneme çöz. Süre tutarak çalış. Zayıf konuları bitir.',
    weekDetails: [
      { num: 9, focus: 'Türkçe Hız + Deneme', items: ['Türkçe: 30 soruyu 30 dk\'da çözme egzersizi', 'Mat: 30 soruyu 40 dk\'da çözme egzersizi', 'Tarih: Çıkmış soru bankasından tarih soruları', 'Coğrafya: Çıkmış soru bankasından coğrafya soruları', '⭐ 3. DENEME + ⭐ 4. DENEME (sınav saatinde)'] },
      { num: 10, focus: 'Tarih Derinlemesine + Coğrafya Harita', items: ['Tarih: İnkılap tablosunu baştan sona oku (günlük)', 'Tarih: Osmanlı sultanları kronolojisi', 'Coğrafya: Harita üzerinde bölge çalışması', 'Mat: En zorlandığın problem tiplerini tekrar et', 'Türkçe: Paragraf soruları tekrar (yeni sorular)', '⭐ 5. DENEME + Detaylı hata analizi'] },
      { num: 11, focus: 'Karma Deneme + Eksik Kapatma', items: ['Her dersten günlük 20\'şer karma soru çöz', 'Tarih: Birinci Dünya Savaşı + Mondros', 'Vatandaşlık: Tüm konuları hızlı tekrar', 'Güncel bilgiler: Gündem güncelleme', '⭐ 6. DENEME + ⭐ 7. DENEME'] },
      { num: 12, focus: 'Net Hedef Kontrolü', items: ['Net analizini hesapla: Neredeyim? Hedefe ne kadar var?', 'Eksik kalan konuları sırala ve yoğunlaş', 'Tüm çıkmış soru bankalarını tarama', 'Motivasyon tekniği: Başarılı denemelerini incele', '⭐ 8. DENEME + ⭐ 9. DENEME'] },
    ]
  },
  {
    num: 4, name: 'Final Tekrar', weeks: '13-16. Hafta',
    desc: 'Son tekrar ve psikolojik hazırlık. Hedef: 90-94+ net.',
    tip: 'Artık yeni konu yok. Sadece pekiştir. Sınav stratejisi belirle.',
    weekDetails: [
      { num: 13, focus: 'Hızlı Tekrar Turları', items: ['Her konu başlığını 1 gün 1 saatte tara', 'Sadece önemli notlar ve formüllere bak', 'Mat: Problem şablonlarını gözden geçir', 'Tarih: İnkılap tablosunu ezberden yaz', '⭐ 10. DENEME (sınav koşullarında, sabah 10\'da)', 'Uyku düzenini sınav saatine göre ayarla (7-8 saat)'] },
      { num: 14, focus: 'Şampiyonluk Tekrarı', items: ['Türkçe: Paragraf çözme tekniği son kez gözden geçir', 'Mat: En zorlandığın problem tiplerini çöz', 'Tarih: Chronoloji tekrar (İnkılap+Savaş)', 'Coğrafya: 7 bölge + ürünler tablosu tekrar', '⭐ 11. DENEME + ⭐ 12. DENEME (son denemeler)', 'Sınav günü logistiğini planla'] },
      { num: 15, focus: 'Psikolojik Hazırlık', items: ['Ağır çalışmayı azalt — tekrar ağırlıklı', 'En iyi yaptığın konuları çöz (özgüven için)', 'Güncel bilgiler: Son 1 aylık haberleri tara', '94 net = %78 doğruluk. Bu çok mümkün!', 'Pozitif zihin egzersizleri ve görselleştirme', 'Erken yat, sağlıklı beslen'] },
      { num: 16, focus: 'Sınav Haftası', items: ['Pazartesi-Salı: Sadece hafif tekrar', 'Çarşamba: Hiç soru çözme, sadece önemli notları oku', 'Perşembe: Erken yat (23:00)', 'Cuma/Cumartesi: SINAV GÜNÜ! 🎯', 'Sınavda strateji: Önce kolay → sonra zor', 'Türkçe 30-35 dk · Mat 35-40 dk · Kültür 50-55 dk'] },
    ]
  },
];

// ===== ANALİZ VERİSİ =====
const ANALIZ = {
  soru_dagilim: [
    { label: 'Türkçe', count: 30, pct: 25, color: '#3b82f6', bg: '#3b82f622' },
    { label: 'Matematik', count: 30, pct: 25, color: '#8b5cf6', bg: '#8b5cf622' },
    { label: 'Tarih', count: 27, pct: 22.5, color: '#f59e0b', bg: '#f59e0b22' },
    { label: 'Coğrafya', count: 18, pct: 15, color: '#10b981', bg: '#10b98122' },
    { label: 'Vatandaşlık', count: 9, pct: 7.5, color: '#ec4899', bg: '#ec489922' },
    { label: 'Güncel Bilgi', count: 6, pct: 5, color: '#ef4444', bg: '#ef444422' },
  ],
};

// ===== TAKIP VERİSİ =====
const TAKIP_DERSLER = [
  { key: 'turkce', label: 'Türkçe', color: '#3b82f6', topics: ['Ana düşünce bulma', 'Destekleyici fikir', 'Boşluk doldurma ve sıralama', 'Paragraf anlam-yorum', 'Sözcükte anlam (eş/zıt)', 'Çok anlamlılık, gerçek-mecaz', 'Cümlede anlam (koşul, amaç, karşılaştırma)', 'Deyimler', 'Atasözleri', 'Ses bilgisi ve ses olayları', 'Yapım ekleri', 'Sözcük türleri', 'Cümlenin ögeleri', 'Fiil çekimi ve kip', 'Yazım kuralları', 'Noktalama işaretleri', 'Sözel mantık / analoji'] },
  { key: 'matematik', label: 'Matematik', color: '#8b5cf6', topics: ['Temel sayı kavramları', 'OBEB ve OKEK', 'Üslü sayılar', 'Köklü sayılar', 'Mutlak değer', 'Sayı problemleri', 'Yüzde ve faiz', 'Yaş problemleri', 'Hız-zaman-mesafe', 'İşçi ve havuz', 'Kesir problemleri', 'Sayısal mantık / dizi-örüntü', 'Grafik yorumlama', 'Temel geometri (açılar, üçgen)', 'Alan ve çevre'] },
  { key: 'tarih', label: 'Tarih', color: '#f59e0b', topics: ['İslamiyet öncesi Türk tarihi', 'Türk-İslam devletleri', 'Anadolu Selçukluları', 'Osmanlı kuruluş dönemi', 'Osmanlı yükselme dönemi', 'Osmanlı duraklama dönemi', 'Osmanlı gerileme dönemi', 'Osmanlı dağılma ve ıslahatlar', 'Osmanlı kültür-medeniyet', 'I. Dünya Savaşı ve Mondros', 'Kurtuluş Savaşı hazırlık ve kongreler', 'Kurtuluş Savaşı cepheleri', 'Lozan Antlaşması', 'Atatürk ilkeleri (6 ilke)', 'Atatürk inkılapları', 'Çağdaş Türk ve dünya tarihi'] },
  { key: 'cografya', label: 'Coğrafya', color: '#10b981', topics: ['Türkiye\'nin coğrafi konumu', 'Yer şekilleri', 'Akarsular ve göller', 'İklim özellikleri', 'Bitki örtüsü', 'Nüfus ve dağılışı', 'Yerleşme', 'Tarım ürünleri', 'Hayvancılık', 'Madenler ve enerji kaynakları', '7 Coğrafi Bölge (detay)'] },
  { key: 'vatandaslik', label: 'Vatandaşlık', color: '#ec4899', topics: ['Hukukun temel kavramları', 'TC temel özellikleri', '1982 Anayasası genel esaslar', 'Temel hak ve özgürlükler', 'Yasama (TBMM)', 'Yürütme (Cumhurbaşkanlığı)', 'Yargı organları', 'Yerel yönetimler'] },
  { key: 'guncel', label: 'Güncel Bilgiler', color: '#ef4444', topics: ['Türkiye güncel siyasi olayları', 'Dünya gündemi', 'Kültürel haberler', 'Türkiye ekonomisi', 'Önemli atamalar-belgeler'] },
];

const MOTIVATION = [
  'Kamu görevlisi olma yolunda her ders çalıştığın saatin değeri var. 94 net, sistematik çalışmanın ürünüdür. 💪',
  'Bugün verdiğin emeğin karşılığını sınav günü görürsün. Pes etme! 🔥',
  'KPSS 94 net = 120 sorudan 94\'ünü doğru. Her konuya hakim olsan 94 değil 110+ yaparsın! 🎯',
  'Günde 6 saat × 16 hafta = 672 saat! Bu özveriyle başarı kaçınılmazdır. 🏆',
  'Sabır ve azim her engeli aşar. Kamu hayatı seni bekliyor! ⭐',
  'Her hatalı soru bir fırsattır. Anla, öğren ve bir daha yanlış yapma. 📈',
  'Rakiplerinle değil, dünkü halinle yarış. Her gün %1 daha iyi ol. 🚀',
  'Türkiye\'nin en iyi kamu çalışanlarından biri olma yolundasın. Gurur ver! 💫',
];

// ===== TIMER DURUMU =====
let timerInterval = null;
let timerRunning = false;
let timerSeconds = 25 * 60;
let timerTotalSeconds = 25 * 60;
let pomodoroCount = parseInt(localStorage.getItem('pomodoroCount') || '0');
let todayMins = parseInt(localStorage.getItem('todayMins') || '0');
let totalMins = parseInt(localStorage.getItem('totalMins') || '0');
const lastDate = localStorage.getItem('lastDate');
const todayStr = new Date().toDateString();
if (lastDate !== todayStr) { localStorage.setItem('todayMins','0'); localStorage.setItem('lastDate',todayStr); todayMins=0; }

// ===== BAŞLATMA =====
document.addEventListener('DOMContentLoaded', () => {
  setCurrentDate();
  setMotivation();
  buildTodaySchedule();
  buildSubjectPage('turkce', TURKCE);
  buildSubjectPage('matematik', MATEMATIK);
  buildSubjectPage('tarih', TARIH);
  buildSubjectPage('cografya', COGRAFYA);
  buildSubjectPage('vatandaslik', VATANDASLIK);
  buildSubjectPage('guncel', GUNCEL);
  buildAnaliz();
  buildTakip();
  showPhase(1, document.querySelector('.phase-btn'));
  updateTimerDisplay();
  updateTimerStats();
  loadProgress();
});

// ===== GENEL =====
function setCurrentDate() {
  const d = new Date();
  document.getElementById('currentDate').textContent = d.toLocaleDateString('tr-TR', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  const exam = new Date('2026-05-10');
  const diff = Math.ceil((exam - d) / (1000*60*60*24));
  const el = document.getElementById('daysLeft');
  if (el) el.textContent = diff > 0 ? diff : '???';
}
function setMotivation() {
  const q = MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)];
  document.getElementById('motivationText').textContent = q;
}

const SCHEDULE_ITEMS = [
  { time:'09:00–10:30', subject:'Türkçe', color:'#3b82f6', dur:'90 dk' },
  { time:'10:30–10:45', subject:'☕ Mola', color:'#64748b', dur:'15 dk' },
  { time:'10:45–12:15', subject:'Matematik', color:'#8b5cf6', dur:'90 dk' },
  { time:'12:15–13:00', subject:'🍽️ Öğle Molası', color:'#475569', dur:'45 dk' },
  { time:'13:00–14:00', subject:'Tarih', color:'#f59e0b', dur:'60 dk' },
  { time:'14:00–14:45', subject:'Coğrafya', color:'#10b981', dur:'45 dk' },
  { time:'14:45–15:00', subject:'☕ Mola', color:'#64748b', dur:'15 dk' },
  { time:'15:00–15:30', subject:'Vatandaşlık', color:'#ec4899', dur:'30 dk' },
  { time:'15:30–16:30', subject:'Tekrar & Soru', color:'#94a3b8', dur:'60 dk' },
];
function buildTodaySchedule() {
  const c = document.getElementById('todaySchedule');
  c.innerHTML = SCHEDULE_ITEMS.map(s => `
    <div class="today-item">
      <div class="ti-dot" style="background:${s.color}"></div>
      <div class="ti-time">${s.time}</div>
      <div class="ti-subject">${s.subject}</div>
      <div class="ti-duration">${s.dur}</div>
    </div>`).join('');
}

// ===== NAVİGASYON =====
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById('section-' + name);
  const nav = document.getElementById('nav-' + name);
  if (sec) sec.classList.add('active');
  if (nav) nav.classList.add('active');
  if (window.innerWidth < 900) document.getElementById('sidebar').classList.remove('open');
}
function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }

// ===== DERS SAYFASI OLUŞTUR =====
function buildSubjectPage(key, data) {
  const container = document.getElementById(key + 'Content');
  if (!container) return;
  const col = data.color;

  // Özet kartlar
  const overviewHTML = `
    <div class="subject-overview">
      ${data.overview.map(o => `
        <div class="so-card">
          <div class="so-val" style="color:${col.text}">${o.val}</div>
          <div class="so-label">${o.label}</div>
        </div>`).join('')}
    </div>`;

  // İpuçları
  const tipsHTML = `
    <div class="section-block">
      <h2 class="block-title">💡 Çalışma Stratejisi</h2>
      ${data.tips.map(t => `
        <div class="tip-box">
          <div class="tip-icon">${t.icon}</div>
          <div class="tip-text">${t.txt}</div>
        </div>`).join('')}
    </div>`;

  // Konu tablosu (sadece konular varsa)
  let topicHTML = '';
  if (data.konular) {
    topicHTML = `
      <div class="section-block">
        <h2 class="block-title">📋 Konu Listesi ve Öncelikler</h2>
        <div class="topic-table-wrap">
          <table class="topic-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Konu</th>
                <th>Öncelik</th>
                <th>Soru Sayısı</th>
                <th>Çalışma Haftası</th>
              </tr>
            </thead>
            <tbody>
              ${data.konular.map(k => `
                <tr>
                  <td class="tt-num">${k.no}</td>
                  <td>
                    <div class="tt-name">${k.ad}</div>
                    <div class="tt-sub">${k.aciklama}</div>
                    ${k.notlar ? `<div style="margin-top:6px">${k.notlar.map(n=>`<div style="font-size:0.77rem;color:#64748b;padding:1px 0">• ${n}</div>`).join('')}</div>` : ''}
                  </td>
                  <td class="tt-prio">${prioTag(k.prio)}</td>
                  <td class="tt-qs" style="color:${col.text}">~${k.qs}</td>
                  <td class="tt-week">Hafta ${k.hafta}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  // Formüller (varsa)
  let formulHTML = '';
  if (data.formüller) {
    formulHTML = `
      <div class="section-block">
        <h2 class="block-title">📐 Temel Formüller ve Kurallar</h2>
        <div class="formula-grid">
          ${data.formüller.map(f => `
            <div class="formula-card">
              <div class="formula-title">${f.title}</div>
              <div class="formula-body">${f.body}</div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // Haftalık plan
  let weekHTML = '';
  if (data.haftaPlan) {
    weekHTML = `
      <div class="section-block">
        <h2 class="block-title">📅 Haftalık Çalışma Planı</h2>
        <div class="subject-week-plan">
          ${data.haftaPlan.map(w => `
            <div class="swp-item">
              <div class="swp-week" style="background:${w.renk}22;color:${w.renk};border:1px solid ${w.renk}">Hafta ${w.hafta}</div>
              <div class="swp-content">
                <h4>${w.baslik}</h4>
                <p>${w.aciklama}</p>
                <div class="swp-topics">
                  ${w.topics.map(t => `<span class="swp-tag" style="background:${w.renk}15;color:${w.renk};border-color:${w.renk}50">${t}</span>`).join('')}
                  <span class="swp-tag" style="background:rgba(255,255,255,0.05);color:var(--text-muted);border-color:rgba(255,255,255,0.1)">🎯 ${w.sorular}</span>
                </div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  container.innerHTML = overviewHTML + tipsHTML + topicHTML + formulHTML + weekHTML;
}

// ===== ANALİZ =====
function buildAnaliz() {
  const c = document.getElementById('analizContent');
  c.innerHTML = `
    <div class="section-block">
      <h2 class="block-title">📊 Soru Dağılımı (Toplam 120 Soru)</h2>
      <div class="bar-chart">
        ${ANALIZ.soru_dagilim.map(d => `
          <div class="bc-row">
            <div class="bc-label">${d.label}</div>
            <div class="bc-bar-wrap">
              <div class="bc-bar" style="width:${d.pct*3.5}%; background:${d.color};">
                ${d.count} soru
              </div>
            </div>
            <div class="bc-val">%${d.pct}</div>
          </div>`).join('')}
      </div>
    </div>

    <div class="section-block">
      <h2 class="block-title">📈 Yıllara Göre Soru Sayısı Trendi</h2>
      <div style="overflow-x:auto">
        <table class="weekly-table" style="min-width:600px">
          <thead>
            <tr>
              <th style="text-align:left">Ders</th>
              <th>2018</th><th>2020</th><th>2022</th><th>2024</th>
              <th>Trend</th><th>Ağırlık</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="color:#3b82f6;font-weight:700">📖 Türkçe</td><td>30</td><td>30</td><td>30</td><td>30</td><td style="color:#10b981">Sabit ✓</td><td><span style="background:#3b82f622;color:#3b82f6;padding:3px 8px;border-radius:6px;font-size:0.8rem">%25</span></td></tr>
            <tr><td style="color:#8b5cf6;font-weight:700">🔢 Matematik</td><td>30</td><td>30</td><td>30</td><td>30</td><td style="color:#10b981">Sabit ✓</td><td><span style="background:#8b5cf622;color:#8b5cf6;padding:3px 8px;border-radius:6px;font-size:0.8rem">%25</span></td></tr>
            <tr><td style="color:#f59e0b;font-weight:700">🏛️ Tarih</td><td>25</td><td>26</td><td>27</td><td>27</td><td style="color:#f59e0b">↑ Artıyor</td><td><span style="background:#f59e0b22;color:#f59e0b;padding:3px 8px;border-radius:6px;font-size:0.8rem">%22.5</span></td></tr>
            <tr><td style="color:#10b981;font-weight:700">🗺️ Coğrafya</td><td>20</td><td>18</td><td>18</td><td>18</td><td style="color:#10b981">Sabit ✓</td><td><span style="background:#10b98122;color:#10b981;padding:3px 8px;border-radius:6px;font-size:0.8rem">%15</span></td></tr>
            <tr><td style="color:#ec4899;font-weight:700">⚖️ Vatandaşlık</td><td>10</td><td>10</td><td>9</td><td>9</td><td style="color:#ef4444">↓ Azalıyor</td><td><span style="background:#ec489922;color:#ec4899;padding:3px 8px;border-radius:6px;font-size:0.8rem">%7.5</span></td></tr>
            <tr><td style="color:#ef4444;font-weight:700">🌍 Güncel</td><td>5</td><td>6</td><td>6</td><td>6</td><td style="color:#10b981">Sabit ✓</td><td><span style="background:#ef444422;color:#ef4444;padding:3px 8px;border-radius:6px;font-size:0.8rem">%5</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="section-block">
      <h2 class="block-title">🎯 Türkçe Konu Dağılımı (30 Soru)</h2>
      <div class="bar-chart">
        <div class="bc-row"><div class="bc-label">Paragraf Soruları</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:80%;background:#3b82f6">~15 soru</div></div><div class="bc-val">%50</div></div>
        <div class="bc-row"><div class="bc-label">Anlam-Yorum</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:40%;background:#60a5fa">~6 soru</div></div><div class="bc-val">%20</div></div>
        <div class="bc-row"><div class="bc-label">Dil Bilgisi</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:35%;background:#93c5fd">~5 soru</div></div><div class="bc-val">%17</div></div>
        <div class="bc-row"><div class="bc-label">Sözel Mantık</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:25%;background:#bfdbfe">~4 soru</div></div><div class="bc-val">%13</div></div>
      </div>
    </div>

    <div class="section-block">
      <h2 class="block-title">🔢 Matematik Konu Dağılımı (30 Soru)</h2>
      <div class="bar-chart">
        <div class="bc-row"><div class="bc-label">Problemler</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:75%;background:#8b5cf6">~14 soru</div></div><div class="bc-val">%47</div></div>
        <div class="bc-row"><div class="bc-label">Sayısal Mantık</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:40%;background:#a78bfa">~6 soru</div></div><div class="bc-val">%20</div></div>
        <div class="bc-row"><div class="bc-label">Sayı Teorisi</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:35%;background:#c4b5fd">~6 soru</div></div><div class="bc-val">%20</div></div>
        <div class="bc-row"><div class="bc-label">Geometri</div><div class="bc-bar-wrap"><div class="bc-bar" style="width:20%;background:#ddd6fe">~4 soru</div></div><div class="bc-val">%13</div></div>
      </div>
    </div>

    <div class="section-block">
      <h2 class="block-title">💡 Genel Strateji Önerileri</h2>
      <div class="strategy-grid">
        ${[
          {icon:'📖',title:'Paragraf Önce!',desc:'Türkçe\'nin %50\'si paragraf. Günde 10 paragraf sorusu çözümü en etkili yatırım.'},
          {icon:'🔢',title:'Problem Şablonları',desc:'Matematikte %47 problem sorusu. Her problem tipinin şablonunu öğren. Hız şart.'},
          {icon:'🏛️',title:'İnkılap Tam Ezberi',desc:'Atatürk İlke ve İnkılapları her yıl 6-8 soru. Tablo yap, ezberle, guaranteed net!'},
          {icon:'🗺️',title:'Harita ile Çalış',desc:'Coğrafyayı soyut değil harita üzerinde öğren. 7 bölgeyi karşılaştırmalı çalış.'},
          {icon:'⚖️',title:'Vatandaşlık Kolay Net',desc:'9 sorudan 7 almak hedef. Anayasa md. ve temel kavramları ezberle, bitti.'},
          {icon:'📰',title:'Güncel = 10 dk/Gün',desc:'BBC Türkçe, TRT Haber. Günde 10 dk yeterli. Nobel ve atamalar özellikle önemli.'},
          {icon:'⏱️',title:'Süre Yönetimi',desc:'130 dk / 120 soru = 1.1 dk/soru. Zorlanıyorsan geç, boş bırakma!'},
          {icon:'📋',title:'Çıkmış Sorular Şart',desc:'Son 5 yıl çıkmış soruları mutlaka çöz. ÖSYM soru kalıbını öğrenmek kritik!'},
        ].map(s=>`
          <div class="strategy-card">
            <div class="strategy-icon">${s.icon}</div>
            <div class="strategy-title">${s.title}</div>
            <div class="strategy-desc">${s.desc}</div>
          </div>`).join('')}
      </div>
    </div>`;
}

// ===== AŞAMA =====
function showPhase(num, btn) {
  document.querySelectorAll('.phase-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  const phase = PHASES[num - 1];
  const c = document.getElementById('phaseContent');
  c.innerHTML = `
    <div class="phase-description">
      <h3>Aşama ${phase.num}: ${phase.name} (${phase.weeks})</h3>
      <p>${phase.desc}</p>
      <p style="margin-top:8px;color:#fbbf24">💡 ${phase.tip}</p>
    </div>
    <div class="week-grid">
      ${phase.weekDetails.map(w => `
        <div class="week-item">
          <div class="week-num">${w.num}</div>
          <div class="week-content">
            <h4>📌 ${w.focus}</h4>
            <ul>${w.items.map(i=>`<li>${i}</li>`).join('')}</ul>
          </div>
        </div>`).join('')}
    </div>`;
}

// ===== TAKİP =====
function buildTakip() {
  const c = document.getElementById('takipContent');
  c.innerHTML = TAKIP_DERSLER.map((subj, si) => {
    const saved = JSON.parse(localStorage.getItem(`takip_${subj.key}`) || '[]');
    const done = saved.filter(Boolean).length;
    const pct = Math.round(done / subj.topics.length * 100);
    return `
      <div class="takip-subject" style="margin-bottom:20px">
        <div class="takip-header" style="background:var(--bg-card);border:1px solid var(--border);border-radius:10px 10px 0 0;padding:14px 20px;display:flex;align-items:center;gap:12px">
          <span style="font-weight:700;color:${subj.color};font-size:1rem">${subj.label}</span>
          <div class="takip-progress" style="flex:1">
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);margin-bottom:4px">
              <span id="tc_label_${si}">${done}/${subj.topics.length} konu</span>
              <span id="tc_pct_${si}">%${pct}</span>
            </div>
            <div class="takip-prog-bar"><div class="takip-prog-fill" id="tpf_${si}" style="width:${pct}%;background:${subj.color}"></div></div>
          </div>
        </div>
        <div class="takip-items" style="background:rgba(255,255,255,0.02);border:1px solid var(--border);border-top:none;border-radius:0 0 10px 10px">
          ${subj.topics.map((t, ti) => `
            <div class="takip-item">
              <input type="checkbox" id="tc_${si}_${ti}" ${saved[ti]?'checked':''} onchange="saveTakip(${si},${ti},this.checked,${subj.topics.length},'${subj.color}')" />
              <label for="tc_${si}_${ti}">${t}</label>
            </div>`).join('')}
        </div>
      </div>`;
  }).join('');
  loadProgress();
}

function saveTakip(si, ti, checked, total, color) {
  const key = `takip_${TAKIP_DERSLER[si].key}`;
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  saved[ti] = checked;
  localStorage.setItem(key, JSON.stringify(saved));
  const done = saved.filter(Boolean).length;
  const pct = Math.round(done / total * 100);
  const bar = document.getElementById(`tpf_${si}`);
  if (bar) bar.style.width = pct + '%';
  const lbl = document.getElementById(`tc_label_${si}`);
  if (lbl) lbl.textContent = `${done}/${total} konu`;
  const pctEl = document.getElementById(`tc_pct_${si}`);
  if (pctEl) pctEl.textContent = `%${pct}`;
  loadProgress();
}

function loadProgress() {
  let totalTopics = 0, doneTopics = 0;
  TAKIP_DERSLER.forEach(subj => {
    totalTopics += subj.topics.length;
    const saved = JSON.parse(localStorage.getItem(`takip_${subj.key}`) || '[]');
    doneTopics += saved.filter(Boolean).length;
  });
  const pct = totalTopics > 0 ? Math.round(doneTopics / totalTopics * 100) : 0;
  const bar = document.getElementById('overallProgressBar');
  const text = document.getElementById('overallProgressText');
  if (bar) bar.style.width = pct + '%';
  if (text) text.textContent = '%' + pct;
}

// ===== TIMER =====
function setTimerMode(mode, btn) {
  document.querySelectorAll('.timer-mode-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  resetTimer();
  document.getElementById('customTimerInput').style.display = 'none';
  const labels = { pomodoro:'Çalışma Zamanı', short:'Kısa Mola', long:'Uzun Mola' };
  const durations = { pomodoro:25*60, short:5*60, long:15*60 };
  if (mode === 'custom') { document.getElementById('customTimerInput').style.display='flex'; return; }
  timerTotalSeconds = durations[mode];
  timerSeconds = timerTotalSeconds;
  document.getElementById('timerLabel').textContent = labels[mode];
  updateTimerDisplay();
}
function applyCustomTimer() {
  const mins = parseInt(document.getElementById('customMinutes').value) || 25;
  timerTotalSeconds = mins * 60;
  timerSeconds = timerTotalSeconds;
  document.getElementById('timerLabel').textContent = `${mins} dk Çalışma`;
  updateTimerDisplay();
}
function toggleTimer() { timerRunning ? pauseTimer() : startTimer(); }
function startTimer() {
  timerRunning = true;
  document.getElementById('timerStartBtn').textContent = '⏸ Durdur';
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
      if (timerSeconds % 60 === 0) {
        todayMins++; totalMins++;
        localStorage.setItem('todayMins', todayMins);
        localStorage.setItem('totalMins', totalMins);
        updateTimerStats();
      }
    } else {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('timerStartBtn').textContent = '▶ Başlat';
      pomodoroCount++;
      localStorage.setItem('pomodoroCount', pomodoroCount);
      updateTimerStats();
      const td = document.getElementById('timerDisplay');
      td.style.color = '#10b981';
      setTimeout(() => { td.style.color = ''; }, 3000);
    }
  }, 1000);
}
function pauseTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
  document.getElementById('timerStartBtn').textContent = '▶ Devam';
}
function resetTimer() {
  timerRunning = false;
  clearInterval(timerInterval);
  timerSeconds = timerTotalSeconds;
  document.getElementById('timerStartBtn').textContent = '▶ Başlat';
  updateTimerDisplay();
}
function updateTimerDisplay() {
  const m = Math.floor(timerSeconds/60).toString().padStart(2,'0');
  const s = (timerSeconds%60).toString().padStart(2,'0');
  document.getElementById('timerDisplay').textContent = `${m}:${s}`;
  const circumference = 2 * Math.PI * 100;
  const progress = timerSeconds / timerTotalSeconds;
  const offset = circumference * (1 - progress);
  const circle = document.getElementById('timerProgressCircle');
  if (circle) {
    circle.style.strokeDashoffset = offset;
    const hue = Math.round(progress * 120);
    circle.style.stroke = `hsl(${hue},80%,55%)`;
  }
}
function updateTimerStats() {
  document.getElementById('pomodoroCount').textContent = pomodoroCount;
  document.getElementById('todayMinutes').textContent = todayMins;
  document.getElementById('totalMinutes').textContent = parseInt(localStorage.getItem('totalMins')||'0');
}
