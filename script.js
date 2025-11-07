const gradeMap = { P: 60, M: 80, D: 100 };

function getVal(id) {
  let v = document.getElementById(id).value.trim().toUpperCase();
  if (gradeMap[v]) return gradeMap[v];
  let num = parseFloat(v);
  return (!isNaN(num) && num >= 0 && num <= 100) ? num : null;
}

function avg(list) {
  let vals = list.map(id => getVal(id));
  if (vals.some(v => v === null)) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function calculateFirst() {
  const first = avg(["f1", "f2", "f3", "f4", "f5"]);
  const output = document.getElementById("outputFirst");
  
  if (first === null) {
    output.innerHTML = "<i class='fas fa-exclamation-triangle'></i> تأكد من إدخال جميع الدرجات بشكل صحيح";
    output.classList.remove("highlight");
    return;
  }
  
  const resFirst = (first / 100) * 35;
  output.innerHTML = `<i class='fas fa-calculator'></i> معدل السنة الأولى: <span style="color: #4d7fe3;">${resFirst.toFixed(2)}</span> / 35`;
  output.classList.add("highlight");
}

function calculateSecond() {
  const second = avg(["s1", "s2", "s3", "s4"]);
  const output = document.getElementById("outputSecond");
  
  if (second === null) {
    output.innerHTML = "<i class='fas fa-exclamation-triangle'></i> تأكد من إدخال جميع الدرجات بشكل صحيح";
    output.classList.remove("highlight");
    return;
  }
  
  const resSecond = (second / 100) * 35;
  output.innerHTML = `<i class='fas fa-calculator'></i> معدل السنة الثانية: <span style="color: #4d7fe3;">${resSecond.toFixed(2)}</span> / 35`;
  output.classList.add("highlight");
}

function calculateCommon() {
  const common = avg(["c1", "c2", "c3", "c4"]);
  const output = document.getElementById("outputCommon");
  
  if (common === null) {
    output.innerHTML = "<i class='fas fa-exclamation-triangle'></i> تأكد من إدخال جميع الدرجات بشكل صحيح";
    output.classList.remove("highlight");
    return;
  }
  
  const resCommon = (common / 100) * 30;
  output.innerHTML = `<i class='fas fa-calculator'></i> معدل المواد المشتركة: <span style="color: #4d7fe3;">${resCommon.toFixed(2)}</span> / 30`;
  output.classList.add("highlight");
}

// تغيير الاقتباسات في شريط الأخبار
const quotes = [
  "<i class='fas fa-star'></i> النجاح يبدأ بخطوة صغيرة! استمر في السعي نحو التميز! <i class='fas fa-rocket'></i>",
  "<i class='fas fa-lightbulb'></i> العلم هو أقوى سلاح يمكنك استخدامه لتغيير العالم! <i class='fas fa-book'></i>",
  "<i class='fas fa-fire'></i> لا تستسلم، فالفشل مجرد فرصة للبداية من جديد! <i class='fas fa-fist-raised'></i>",
  "<i class='fas fa-rainbow'></i> اجعل اليوم أفضل من الأمس وغدًا أفضل من اليوم! <i class='fas fa-star'></i>",
  "<i class='fas fa-rocket'></i> الطموح هو الوقود الذي يدفعك نحو القمة! <i class='fas fa-star'></i>",
  "<i class='fas fa-book'></i> الاستثمار في المعرفة يدفع أفضل الفوائد! <i class='fas fa-lightbulb'></i>"
];

let quoteIndex = 0;
const newsBar = document.querySelector('.news-bar span');

if (newsBar) {
  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    newsBar.style.opacity = 0;
    
    setTimeout(() => {
      newsBar.innerHTML = quotes[quoteIndex];
      newsBar.style.opacity = 1;
    }, 500);
  }, 5000);
}

// إضافة تأثيرات إضافية عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  // إضافة تأثيرات للبطاقات
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });
  
  // إضافة تأثيرات للحقول عند التركيز
  const inputs = document.querySelectorAll('.form-control');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });
});