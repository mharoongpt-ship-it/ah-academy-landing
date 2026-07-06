# خطوات الإعداد قبل الإطلاق

## 1) نظام التقييمات (Google Sign-In + Google Sheet)

### أ. الداتا بيز — Google Sheet + Apps Script (~5 دقائق)

1. أنشئ Google Sheet جديد باسم `AH Academy Reviews`
2. من داخل الشيت: **Extensions → Apps Script**
3. احذف الكود الموجود والصق محتوى `backend/reviews-apps-script.js`
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. انسخ رابط الـ Web app

### ب. تسجيل الدخول بقوقل — OAuth Client ID (~10 دقائق)

1. افتح [console.cloud.google.com](https://console.cloud.google.com) → أنشئ مشروع جديد
2. **APIs & Services → OAuth consent screen** → External → عبّي اسم التطبيق والإيميل
3. **Credentials → Create Credentials → OAuth Client ID**
   - Application type: **Web application**
   - Authorized JavaScript origins: ضع دومين الموقع (مثال: `https://ahacademy.com`)
     ولإتاحة التجربة محليًا أضف أيضًا `http://localhost:8000`
4. انسخ الـ **Client ID**

### ج. الربط بالصفحة

افتح `index.html` وابحث عن `REVIEW_CONFIG` وحدّث القيمتين:

```js
const REVIEW_CONFIG = {
  GOOGLE_CLIENT_ID: 'xxxxxxxx.apps.googleusercontent.com',
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/xxxxxxxx/exec'
};
```

### د. إدارة التقييمات

- كل تقييم جديد يظهر في الشيت بحالة **"بانتظار المراجعة"**
- لنشر تقييم: غيّر عمود الحالة إلى **"منشور"**
- التقييم المكرر من نفس الإيميل يُرفض تلقائيًا

---

## 2) قائمة المشاكل المفتوحة قبل الإطلاق

مرتبة حسب الأولوية (من فحص ما قبل الإطلاق):

### 🔴 حرجة
- [ ] **وجهة أزرار الاشتراك**: كل أزرار "اشترك الآن" تشير إلى `#footer` بدون آلية تسجيل/دفع فعلية — يجب ربطها بنموذج تسجيل أو رابط دفع أو واتساب مباشر
- [ ] **أكواد التتبع**: لا يوجد Meta Pixel / TikTok / Snap / GA4 — إلزامي قبل أول حملة
- [x] ~~رقم الواتساب والإيميل~~ (تم: +970598451660 / support.ahacademy@gmail.com)

### 🟠 مهمة
- [ ] **حجم الصفحة ~940KB**: نفس اللوقو مدمج base64 ثلاث مرات (~700KB زائدة) — يجب ضغطه وتوحيده
- [ ] **الروابط القانونية ميتة**: سياسة الاسترجاع / الخصوصية / الشروط كلها `href="#"` — وأصبحت **إلزامية** الآن لأن نظام التقييمات يجمع إيميلات المستخدمين
- [ ] **OG tags + favicon**: مشاركة الرابط بالواتساب تظهر بدون معاينة/صورة
- [ ] **عرض اليوم الوطني بدون تاريخ نهاية**: نظام وزارة التجارة السعودي يتطلب وضوح مدة العرض (وقد يتطلب ترخيص تخفيضات)

### 🟡 قرار تجاري
- [ ] **الإثبات الاجتماعي المُصنّع**: عداد المشتركين التلقائي + بوب أب الاشتراكات + الآراء المكتوبة + أرقام ROAS — يُنصح بشدة استبدالها ببيانات حقيقية (مخاطر قانونية وإعلانية)

### 🟢 صغيرة
- [ ] عنوانا H1 في سلايدر الهيرو (الثاني يجب أن يكون div)
- [ ] العداد يظهر "0+" إذا تعطل JavaScript
- [ ] SVGs بدون `aria-hidden`
