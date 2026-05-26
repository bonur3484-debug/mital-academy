# 📦 Katalog Sayti

## Fayl tuzilmasi

```
catalog-site/
├── index.html       ← Asosiy sahifa (o'zgartirmang)
├── style.css        ← Dizayn (o'zgartirmang)
├── script.js        ← FAQAT SHU YERGA mahsulot qo'shing
└── images/
    ├── 1.jpg
    ├── 2.jpg
    └── ... (xohlagancha rasm)
```

---

## ➕ Yangi rasm / mahsulot qo'shish

**1.** Rasm faylini `images/` papkasiga joylashtiring  
**2.** `script.js` faylini oching  
**3.** `products` ro'yxatiga yangi mahsulot qo'shing:

```js
{
  title:    "Mahsulot nomi",
  desc:     "Qisqacha tavsif",
  price:    "200 000 so'm",
  category: "Kategoriya",
  img:      "images/yangi_rasm.jpg"
},
```

**Cheklov yo'q** — xohlagancha mahsulot qo'shishingiz mumkin!

---

## 🚀 GitHub Pages ga joylashtirish

1. GitHub da yangi repository oching
2. Barcha fayllarni (`index.html`, `style.css`, `script.js`, `images/` papkasi) yuklang
3. **Settings → Pages → Branch: main → Save** bosing
4. Bir necha daqiqadan keyin sait tayyor!

> ⚠️ Muhim: `images/` papkasini ham albatta yuklang!

---

## ✏️ Sarlavhani o'zgartirish

`index.html` faylida:
```html
<title>Sizning nomingiz</title>   ← brauzer tab nomi
<h1>Каталог</h1>                  ← sahifa sarlavhasi
```
