const text = "اميرة يمبعي طالبة باكالوريا شعبة رياضيات.♡♡♡.";
let index = 0;
let Deleting = false;

const speed = 120;      // سرعة الكتابة
const eraseSpeed = 80;  // سرعة المحو
const delay = 1200;     // توقف قبل المحو

function typingEffect() {
  const h1 = document.getElementById("typing");
  if (!Deleting) {
    h1.textContent = text.slice(0, index++);
    if (index > text.length) {
      Deleting = true;
      setTimeout(typingEffect, delay);
      return;
    }
  } else {
    h1.textContent = text.slice(0, index--);
    if (index < 0) {
      Deleting = false;
      index = 0;
    }
  }

  setTimeout(typingEffect, Deleting ? eraseSpeed : speed);
}

typingEffect();

