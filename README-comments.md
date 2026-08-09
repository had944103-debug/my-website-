# Comment widget for GitHub-Issues via Netlify Functions

این شاخه تغییرات لازم برای فعال‌سازی بخش کامنت بر پایه‌ی GitHub Issues و Netlify Functions را شامل می‌شود.

فایل‌های اضافه‌شده:
- netlify/functions/comments.js — تابع Netlify برای خواندن و نوشتن کامنت‌ها (GET/POST)
- static/comment-widget.js — قطعهٔ فرانت برای قراردادن در صفحات (index.html)
- netlify.toml — تنظیمات ساده برای Netlify (مسیر functions)
- README-comments.md — راهنمای نصب و مرحله به مرحله

قدم‌های لازم پس از merge:
1) در GitHub یک Personal Access Token (PAT) بسازید:
   - برای مخزن عمومی: scope کافی `public_repo` یا `repo:issues` (یا permission issues) را انتخاب کنید.
   - برای مخزن خصوصی: از scope `repo` استفاده کنید.
2) در تنظیمات سایت Netlify خود (Site settings → Build & deploy → Environment) متغیرهای زیر را اضافه کنید:
   - GITHUB_TOKEN = (PAT شما)
   - REPO_OWNER = had944103-debug
   - REPO_NAME = my-website-
   - SECRET_TOKENS = JSON string که هر کلید یک توکن و مقدارش آرایهٔ pathهای مجاز است.
     مثال: {"A1B2C3":["/index.html"]}
3) Deploy سایت Netlify (توابع Netlify را فعال می‌کند). URL تابع به شکل:
   https://<your-netlify-site>.netlify.app/.netlify/functions/comments
4) در صفحات GitHub Pages خود (index.html) قطعهٔ فرانت را قرار دهید و `API_BASE` را در static/comment-widget.js به آدرس Netlify تغییر دهید.

نکات امنیتی:
- توکن‌ها در URL قرار می‌گیرند؛ آن‌ها را فقط به افرادی که می‌خواهید ارسال کنید.
- PAT را هرگز در فرانت یا چت منتشر نکنید. آن را فقط در Environment variables پنل Netlify بگذارید.
- اگر نیاز به توکن یک‌بارمصرف دارید، لازم است ذخیره‌سازی توکن‌ها در یک دیتابیس یا سیستم قابل نوشتن داشته باشیم (env متغیرها قابلیت حذف هنگام اجرا را ندارند).

اگر مایل باشی من می‌تونم بعد از Merge، یک PR دیگر هم اضافه کنم که قابلیت یک‌بارمصرف‌سازی توکن‌ها را با استفاده از یک فایل JSON داخل مخزن یا یک small KV در Cloudflare اضافه کنه.
