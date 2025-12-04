/* ========== DYNAMIC CAR LISTING ========== */
const cars = [
  { name:"Toyota Camry (2020)", price:"₦30,000 / day", img:"images/toyota.png" },
  { name:"Lexus ES350 (2018)", price:"₦45,000 / day", img:"images/lexuses350.png" },
  { name:"Toyota Highlander (2019)", price:"₦55,000 / day", img:"images/highlander.png" },
  { name:"Mercedes-Benz C200 (2021)", price:"₦70,000 / day", img:"images/benz.png" }
];

const carContainer = document.getElementById("carContainer");
cars.forEach(car => {
  const card = `
    <div class="car-card">
      <img src="${car.img}" alt="${car.name}">
      <div class="car-info">
        <h3>${car.name}</h3>
        <p class="price">${car.price}</p>
      </div>
    </div>
  `;
  carContainer.innerHTML += card;
});

/* ========== FORM SUBMIT ALERT ========== */
const form = document.getElementById("bookingForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your booking request has been received.\nSniper Autos will contact you shortly.");
  form.reset();
});

/* ========== SMOOTH SCROLL ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});