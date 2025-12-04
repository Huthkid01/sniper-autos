// Dynamic car listing
const cars = [
  { name:"Toyota Camry (2020)", price:"₦30,000 / day", img:"images/toyota.png" },
  { name:"Lexus ES350 (2018)", price:"₦45,000 / day", img:"images/lexuses350.png" },
  { name:"Toyota Highlander (2019)", price:"₦55,000 / day", img:"images/highlander.png" },
  { name:"Mercedes-Benz C200 (2021)", price:"₦70,000 / day", img:"images/benz.png" }
];

// Populate car cards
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

// Populate car select options
const carSelect = document.getElementById("carType");
cars.forEach(car => {
  const option = document.createElement("option");
  option.value = car.name;
  option.textContent = car.name;
  carSelect.appendChild(option);
});

// Booking form submit with validation
const form = document.getElementById("bookingForm");
form.addEventListener("submit", e => {
  e.preventDefault();

  const fromDateInput = document.getElementById("fromDate");
  const toDateInput = document.getElementById("toDate");
  const carType = document.getElementById("carType").value;

  if(!carType){
    alert("Please select a car type.");
    return;
  }

  const fromDate = new Date(fromDateInput.value);
  const toDate = new Date(toDateInput.value);

  if(toDate < fromDate){
    alert("Error: 'To' date cannot be before 'From' date.");
    return;
  }

  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  const formattedFrom = fromDate.toLocaleDateString('en-GB', options);
  const formattedTo = toDate.toLocaleDateString('en-GB', options);

  alert(`Thank you, ${form.querySelector('input[type="text"]').value}!\nYour booking request for ${carType} from ${formattedFrom} to ${formattedTo} has been received.\nSniper Autos will contact you shortly.`);

  form.reset();
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});