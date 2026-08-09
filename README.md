<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>سایت شخصی من</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, Arial, sans-serif;
    background: #000;
    color: #fff;
}

header {
    background: #111;
    padding: 50px 20px;
    text-align: center;
    border-bottom: 1px solid #222;
}

header h1 {
    color: #00ff99;
    font-size: 30px;
    margin-bottom: 15px;
}

header p {
    color: #ccc;
    font-size: 16px;
}

.container {
    max-width: 700px;
    margin: auto;
    padding: 20px;
}

.card {
    background: #151515;
    margin: 20px 0;
    padding: 25px;
    border-radius: 15px;
    border: 1px solid #292929;
    box-shadow: 0 0 15px rgba(0,255,153,0.12);
}

.card h2 {
    color: #00ff99;
    margin-top: 0;
}

.card p,
.card li {
    color: #ddd;
    line-height: 2;
}

ul {
    padding-right: 25px;
}

/* فرم پیام */

form {
    margin-top: 20px;
}

input,
textarea {
    width: 100%;
    padding: 14px;
    margin-bottom: 15px;
    background: #0b0b0b;
    color: white;
    border: 1px solid #333;
    border-radius: 10px;
    font-family: Tahoma, Arial, sans-serif;
    font-size: 15px;
}

input:focus,
textarea:focus {
    outline: none;
    border-color: #00ff99;
}

textarea {
    min-height: 130px;
    resize: vertical;
}

button {
    width: 100%;
    padding: 14px;
    background: #00ff99;
    color: #000;
    border: none;
    border-radius: 10px;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
}

button:hover {
    background: #00cc7a;
}

footer {
    text-align: center;
    padding: 30px 20px;
    color: #777;
    border-top: 1px solid #222;
    margin-top: 30px;
}

.success {
    display: none;
    background: #073d29;
    color: #00ff99;
    padding: 15px;
    border-radius: 10px;
    margin-top: 15px;
    text-align: center;
}
</style>
</head>

<body>

<header>
    <h1>به سایت شخصی من خوش آمدید</h1>
    <p>این سایت شخصی من است</p>
</header>

<div class="container">

    <div class="card">
        <h2>درباره من</h2>
        <p>
            سلام! به سایت شخصی من خوش آمدید.
            در اینجا می‌توانید با من و فعالیت‌هایم آشنا شوید.
        </p>
    </div>

    <div class="card">
        <h2>مهارت‌های من</h2>

        <ul>
            <li>طراحی وب</li>
            <li>برنامه‌نویسی</li>
            <li>هوش مصنوعی</li>
            <li>کسب درآمد آنلاین</li>
        </ul>
    </div>

    <div class="card">

        <h2>💬 پیام برای من</h2>

        <p>
            اگر دوست من هستید، می‌توانید از اینجا برای من پیام بفرستید.
        </p>

        <form
            action="https://formspree.io/f/mpqvnrgz"
            method="POST"
            onsubmit="showSuccess()"
        >

            <input
                type="text"
                name="name"
                placeholder="نام شما"
                required
            >

            <input
                type="email"
                name="email"
                placeholder="ایمیل شما"
                required
            >

            <textarea
                name="message"
                placeholder="پیام خود را بنویسید..."
                required
            ></textarea>

            <button type="submit">
                ارسال پیام
            </button>

        </form>

        <div id="success" class="success">
            پیام شما با موفقیت ارسال شد ✅
        </div>

    </div>

</div>

<footer>
    © 2026 تمامی حقوق محفوظ است.
</footer>

<script>
function showSuccess() {
    document.getElementById("success").style.display = "block";
}
</script>

</body>
</html>
