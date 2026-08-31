// ===============================
// HERO FADE-IN
// ===============================

window.addEventListener("load", () => {
document.body.classList.add("loaded");
});

// ===============================
// HEADER ON SCROLL
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {

header.style.padding = "15px 7%";
header.style.background = "rgba(6,8,13,.96)";

} else {

header.style.padding = "25px 7%";
header.style.background = "rgba(6,8,13,.85)";
}

});

// ===============================
// FADE-IN ANIMATIONS
// ===============================

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

// ===============================
// VIDEO CARD CLICK EFFECT
// ===============================

document.querySelectorAll(".video-card").forEach(card=>{

card.addEventListener("click",()=>{

card.animate([
{transform:"scale(1)"},
{transform:"scale(.96)"},
{transform:"scale(1)"}
],{
duration:220
});

});

});

// ===============================
// NEWSLETTER
// ===============================

const newsletter = document.querySelector("#newsletter form");

if(newsletter){

newsletter.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thanks for signing up! (This will later connect to your mailing list.)");

newsletter.reset();

});

}

// ===============================
// CONTACT FORM
// ===============================


