# 🚀 دليل التثبيت السريع - Chrome Extension

## خطوات سريعة (5 دقائق)

### 1️⃣ إنشاء الأيقونات (اختياري)
```
افتح: extension/icons/create-icons.html في المتصفح
اضغط: "تحميل الكل"
احفظ الأيقونات في: extension/icons/
```

### 2️⃣ تثبيت Extension
```
1. افتح Chrome
2. اذهب إلى: chrome://extensions/
3. فعّل "وضع المطور" (Developer mode) في الأعلى
4. اضغط "تحميل غير معبأ" (Load unpacked)
5. اختر مجلد: extension
```

### 3️⃣ الاستخدام
```
- افتح صفحة الطلبات
- اضغط على أيقونة Extension في شريط الأدوات
- أو استخدم الزر الذي يظهر في الصفحة
```

## ✅ تم!

Extension جاهز للاستخدام الآن.

---

## 📁 البنية المطلوبة

```
extension/
├── manifest.json      ✓
├── content.js         ✓
├── popup.html         ✓
├── popup.js           ✓
└── icons/
    ├── icon16.png     ⚠️ (أنشئها من create-icons.html)
    ├── icon48.png     ⚠️ (أنشئها من create-icons.html)
    └── icon128.png    ⚠️ (أنشئها من create-icons.html)
```

**ملاحظة:** Extension سيعمل حتى بدون أيقونات، لكن الأفضل إضافتها.

