const lessons = {
  html: [
    {
      title: "HTML nima?",
      text: "HTML — web sahifa tuzilishini yaratish uchun ishlatiladi.",
      example: "<h1>Salom Dunyo</h1>"
    },
    {
      title: "HTML taglar",
      text: "HTML taglar ochilish va yopilishdan iborat.",
      example: "<p>Bu paragraf</p>"
    }
  ],

  css: [
    {
      title: "CSS nima?",
      text: "CSS sahifani chiroyli qilish uchun ishlatiladi.",
      example: "p { color: red; }"
    }
  ],

  js: [
    {
      title: "JavaScript nima?",
      text: "JavaScript sahifani jonlantiradi.",
      example: "alert('Salom');"
    }
  ]
};

// Typing effect
const text = "HTML • CSS • JavaScript";
let i = 0;
const typing = document.querySelector(".typing");

function typeEffect() {
  if (i < text.length) {
    typing.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}
typing.textContent = "";
typeEffect();

// Button click animation
document.getElementById("startBtn").onclick = () => {
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: "smooth"
  });
};
