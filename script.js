// Typing Effect
const typingText = document.getElementById("typing");

const words = [
  "Frontend Developer",
  "JavaScript Developer",
  "Web Designer"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {

  if (charIndex < words[wordIndex].length) {

    typingText.textContent += words[wordIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect, 100);

  } else {

    setTimeout(eraseEffect, 1000);
  }
}

function eraseEffect() {

  if (charIndex > 0) {

    typingText.textContent =
      words[wordIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 50);

  } else {

    wordIndex++;

    if (wordIndex >= words.length) {
      wordIndex = 0;
    }

    setTimeout(typeEffect, 500);
  }
}

typeEffect();


// Contact Form Validation
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event){

  event.preventDefault();

  const name =
    document.getElementById("name").value;

  const email =
    document.getElementById("email").value;

  const message =
    document.getElementById("message").value;

  const formMessage =
    document.getElementById("formMessage");

  if(name === "" || email === "" || message === ""){

    formMessage.style.color = "red";
    formMessage.textContent =
      "Please fill all fields";

    return;
  }

  if(!email.includes("@")){

    formMessage.style.color = "red";
    formMessage.textContent =
      "Please enter valid email";

    return;
  }

  if(message.length < 10){

    formMessage.style.color = "red";
    formMessage.textContent =
      "Message must be at least 10 characters";

    return;
  }

  formMessage.style.color = "lightgreen";
  formMessage.textContent =
    "Message sent successfully!";

  contactForm.reset();

});


// Dark Mode
const darkModeBtn =
  document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  // Save mode
  if(document.body.classList.contains("dark-mode")){

    localStorage.setItem("theme", "dark");

  } else {

    localStorage.setItem("theme", "light");
  }
});


// Load Saved Theme
window.addEventListener("load", () => {

  const savedTheme =
    localStorage.getItem("theme");

  if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");
  }
});


// Scroll to Top Button
const scrollTopBtn =
  document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    scrollTopBtn.style.display = "block";

  } else {

    scrollTopBtn.style.display = "none";
  }
});

scrollTopBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});