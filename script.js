// TYPEWRITER
const text =
"Museum Of\nFuture\nTechnology";

const typewriter =
document.getElementById("typewriter");

let i = 0;

function typeEffect() {

  if (i < text.length) {

    typewriter.innerHTML =
      text.substring(0, i + 1)
      + '<span class="cursor"></span>';

    i++;

    setTimeout(typeEffect, 38);

  } else {

    typewriter.innerHTML = text;

  }

}

setTimeout(typeEffect, 600);

const video =
document.getElementById("bgVideo");

video.playbackRate = 0.8;

video.play();



// MOBILE MENU

const menuBtn =
document.getElementById("menuBtn");

const mobileMenu =
document.getElementById("mobileMenu");

let menuOpen = false;

menuBtn.addEventListener("click", () => {

  menuOpen = !menuOpen;

  mobileMenu.classList.toggle("active");

  const spans =
    menuBtn.querySelectorAll("span");

  if (menuOpen) {

    spans[0].style.transform =
      "rotate(45deg) translateY(10px)";

    spans[1].style.opacity =
      "0";

    spans[2].style.transform =
      "rotate(-45deg) translateY(-10px)";

  } else {

    spans[0].style.transform =
      "none";

    spans[1].style.opacity =
      "1";

    spans[2].style.transform =
      "none";

  }

});


// CLOSE MENU ON LINK CLICK

document
.querySelectorAll(".mobile-menu a")
.forEach(link => {

  link.addEventListener("click", () => {

    mobileMenu.classList.remove("active");

    menuOpen = false;

    const spans =
      menuBtn.querySelectorAll("span");

    spans[0].style.transform =
      "none";

    spans[1].style.opacity =
      "1";

    spans[2].style.transform =
      "none";

  });

});


// COPY EMAIL

const copyBtn =
document.getElementById("copyEmail");

copyBtn.addEventListener("click", () => {

  navigator.clipboard.writeText(
    "future@museum.tech"
  );

  const original =
    copyBtn.innerHTML;

  copyBtn.innerHTML =
    "Copied ✓";

  setTimeout(() => {

    copyBtn.innerHTML =
      original;

  }, 2000);

});


// SCROLL REVEAL

const cards =
document.querySelectorAll(".card");

const observer =
new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0)";

}

});

},

{
threshold: 0.2
}

);

cards.forEach(card => {

card.style.opacity = "0";

card.style.transform =
"translateY(40px)";

card.style.transition =
"all .8s ease";

observer.observe(card);

});