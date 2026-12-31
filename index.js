const slider = document.getElementById("slider");
const btnLeft = document.getElementById("btnLeft");
const btnRight = document.getElementById("btnRight");
const underInfo = document.getElementById("underInfo");

// array list
const PROFILES = [
  {
    name: "Chea Sokty",
    group: "SX16",
    age: 20,
    call: "0123456789",
    address: "TK",
    img: "img/photo_2026-09-02_09-25-25.jpg",
  },
  {
    name: "Bun Shithy",
    group: "SX16",
    age: 168,
    call: "0123456789",
    address: "PP",
    img: "img/w.jpg",
  },
  {
    name: "Somnang",
    group: "SX16",
    age: 90,
    call: "0123456789",
    address: "KOK",
    img: "img/q.jpg",
  },
  {
    name: "Jing Jork",
    group: "SX16",
    age: 5,
    call: "0123456789",
    address: "LA",
    img: "img/photo_2026-12-24_08-03-35.jpg",
  },
  {
    name: "Han Luka",
    group: "SX16",
    age: 50,
    call: "0123456789",
    address: "KPS",
    img: "img/g.jpg",
  },
  {
    name: "Phek kdey",
    group: "SX16",
    age: 0,
    call: "0123456789",
    address: "MDK",
    img: "img/e.jpg",
  },
];

let currentIndex = 0;

// Make text profile
function infoHTML(p) {
  return `Name: ${p.name}<br>
    Group: ${p.group}<br>
    Age: ${p.age}<br>
    Call: ${p.call}<br>
    Address: ${p.address}`;
}

// Show card profile under
function showProfile(p) {
  underInfo.innerHTML = `
    <div class="saved_card">
      <img src="${p.img}" alt="${p.name}">
      <div class="under_text">${infoHTML(p)}</div>
    </div>`;

  // remove
  underInfo.querySelector(".saved_card").onclick = () => {
    underInfo.innerHTML = `<p class="placeholder_text">Click on a profile to show the information here.</p>`;
  };
}

// Create all slider cards
// slider.innerHTML = "";

PROFILES.forEach((p) => {
  const card = document.createElement("div");
  card.className = "pic_container";
  card.innerHTML = `
    <img class="image" src="${p.img}" alt="${p.name}">
    <p class="p_1">${infoHTML(p)}</p>`;
  card.onclick = () => showProfile(p);
  slider.appendChild(card);
});

// Move profile slider
function goToSlide(index, behavior = "smooth") {
  currentIndex = (index + PROFILES.length) % PROFILES.length;
  slider.scrollTo({ left: slider.children[currentIndex].offsetLeft, behavior });
}

// btn click left and right
btnLeft.onclick = () => goToSlide(currentIndex - 1);
btnRight.onclick = () => goToSlide(currentIndex + 1);
// window.onresize = () => goToSlide(currentIndex, "auto");
