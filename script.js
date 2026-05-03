// 1. وظيفة فتح وإغلاق القائمة (Hamburger Menu)
function myFunction() {
    const nav = document.getElementById("myTopnav");
    const icon = document.getElementById("menu-icon");
    const sound = document.getElementById("click-sound");

    // تشغيل صوت النقرة إذا كان الملف موجوداً
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch(e => console.log("تحتاج للتفاعل مع الصفحة أولاً لتشغيل الصوت"));
    }

    // تبديل الكلاس لفتح القائمة
    if (nav) {
        nav.classList.toggle("responsive");
    }

    // تغيير شكل الأيقونة عند الفتح (من خطوط إلى X)
    if (icon && nav) {
        if (nav.classList.contains("responsive")) {
            icon.classList.replace("bx-menu", "bx-x");
        } else {
            icon.classList.replace("bx-x", "bx-menu");
        }
    }
}

// 2. تبديل وضع الظلام (Dark Mode) مع الحفظ
const themeButton = document.getElementById('theme-button');
const body = document.body;

if (themeButton) {
    themeButton.addEventListener('click', () => {
        body.classList.toggle('dark');
        // حفظ الاختيار لكي لا يختفي عند تحديث الصفحة
        const currentTheme = body.classList.contains('dark')? 'dark' : 'light';
        localStorage.setItem('selected-theme', currentTheme);
    });
}

// استرجاع السمة المحفوظة عند فتح الموقع
if (localStorage.getItem('selected-theme') === 'dark') {
    body.classList.add('dark');
}

// 3. تحديث شريط تقدم القراءة (هذا السطر تم تصحيحه ليكون في سطر واحد)
window.onscroll = function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.getElementById("myBar");
    if (progressBar) {
        progressBar.style.width = scrolled + "%";
    }
};