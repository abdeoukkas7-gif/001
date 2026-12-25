# بناء APK لتطبيق ورقة

لا يمكن توليد ملف APK داخل هذه البيئة لأن Android SDK/JDK غير مثبتين. المشروع جاهز للبناء.

## أسرع خيار بدون تثبيت Android Studio (GitHub Actions)
1. أنشئ مستودع GitHub جديد وارفع هذا المجلد كله إليه.
2. تأكد أن الفرع اسمه `main` أو `master` (الملف موجود في `.github/workflows/android-debug.yml`).
3. ادخل إلى تبويب **Actions** في GitHub.
4. شغّل workflow باسم **Build Android Debug APK** (أو انتظر تشغيله بعد الدفع).
5. بعد نجاحه حمّل الملف من **Artifacts** باسم `waraqa-debug-apk`.
6. داخل الـ artifact ستجد: `app-debug.apk` (هذا هو ملف التطبيق للهاتف).

## خيار Android Studio (محلي)
```bat
cd /d "C:\Users\عبدو\Documents\01"
npm install
npm run build
npx cap sync android
npx cap open android
```
ثم من Android Studio:
**Build > Build Bundle(s) / APK(s) > Build APK(s)**

مسار الملف الناتج:
`android\app\build\outputs\apk\debug\app-debug.apk`

## خيار سطر الأوامر (إذا SDK/JDK مثبتان)
```bat
cd /d "C:\Users\عبدو\Documents\01"
npm install
npm run build
npx cap sync android
cd android
gradlew.bat assembleDebug
```

## ملاحظة
- ملف `app-debug.apk` للتجربة والتركيب المباشر.
- للنشر على المتجر تحتاج Release APK/AAB بتوقيع (Signing).
