/**
 * ==========================================================
 *  AH Academy — Reviews Backend (Google Apps Script)
 *  يستقبل التقييمات من صفحة الهبوط ويخزنها في Google Sheet
 * ==========================================================
 *
 *  خطوات التركيب (5 دقائق):
 *  1. أنشئ Google Sheet جديد وسمّه مثلاً "AH Academy Reviews"
 *  2. من داخل الشيت: Extensions → Apps Script
 *  3. احذف الكود الموجود والصق هذا الملف كاملاً
 *  4. اضغط Deploy → New deployment → نوعه "Web app"
 *       - Execute as:  Me
 *       - Who has access:  Anyone
 *  5. انسخ رابط الـ Web app والصقه في صفحة الهبوط داخل:
 *       REVIEW_CONFIG.APPS_SCRIPT_URL
 */

const SHEET_NAME = 'Reviews';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // إنشاء الورقة مع رؤوس الأعمدة أول مرة
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(['التاريخ', 'الاسم', 'الإيميل', 'التقييم', 'النص', 'الصفحة', 'الحالة']);
      sheet.getRange('1:1').setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    // منع التقييم المكرر من نفس الإيميل
    const emails = sheet.getRange(2, 3, Math.max(sheet.getLastRow() - 1, 1), 1).getValues().flat();
    if (data.email && emails.indexOf(data.email) !== -1) {
      return jsonOut({ ok: false, error: 'duplicate' });
    }

    sheet.appendRow([
      new Date(),
      String(data.name || '').slice(0, 100),
      String(data.email || '').slice(0, 150),
      Number(data.rating) || 0,
      String(data.review || '').slice(0, 1000),
      String(data.page || '').slice(0, 300),
      'بانتظار المراجعة'   // غيّرها يدويًا إلى "منشور" لما توافق على التقييم
    ]);

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

// (اختياري) نقطة GET تُرجع التقييمات المنشورة فقط — لو حبيت لاحقًا
// تعرض التقييمات الجديدة تلقائيًا على الموقع
function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() < 2) return jsonOut([]);

  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 7).getValues();
  const published = rows
    .filter(r => r[6] === 'منشور')
    .map(r => ({ name: r[1], rating: r[3], review: r[4] }));

  return jsonOut(published);
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
