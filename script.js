window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});

// typing effect
const text =
  "Aspiring Software Developer | Tech Enthusiast";

let index = 0;

function typingEffect() {
  const typingText =
    document.getElementById("typing-text");

  if (!typingText) return;

  if (index < text.length) {
    typingText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typingEffect, 70);
  }
}

typingEffect();