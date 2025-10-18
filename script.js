function goToBook() {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const date = document.getElementById("date").value;
  const passengers = document.getElementById("passengers").value;

  if (!from || !to || !date || passengers < 1) {
    alert("Please fill out all fields correctly.");
    return;
  }

  localStorage.setItem("selectedDestination", to);

  alert("Finding ticket... Redirecting to booking page.");
  window.location.href = "booking-page.html";
}


function confirmBooking() {
  console.log("confirmBooking() started.");  // Debugging

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const location = document.getElementById("location").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const termsChecked = document.getElementById("terms").checked;
  const driver = document.getElementById("driver-select").value;
  const date = new Date().toLocaleDateString();

  const destinationPoint = localStorage.getItem("selectedDestination") || "Unknown Destination";

  if (!name || !email || !location || !contact) {
    alert("Please fill out all fields.");
    return;
  }
  if (name.split(" ").length < 2) {
    alert("Please enter your full name (first and last name).");
    return;
  }
  if (!email.toLowerCase().endsWith("@gmail.com")) {
    alert("Email must end with @gmail.com.");
    return;
  }
  if (!contact.startsWith("+63")) {
    alert("Contact number must start with +63.");
    return;
  }
  if (!termsChecked) {
    alert("Please agree to the Terms and Privacy Policy.");
    return;
  }

  let controlNumber = localStorage.getItem("controlNumber") || 0;
  controlNumber = parseInt(controlNumber) + 1;
  localStorage.setItem("controlNumber", controlNumber);

  const departureDate = new Date();
  const departureTime = "3:00 PM";
  const pickUpPoint = "Mamburao Grand Terminal";
  const seat = "A4";
  const fare = "Php 300.00";

  const travelHours = {
    "Sablayan, Occidental Mindoro": 2,
    "San Jose, Occidental Mindoro": 4,
    "Abra, Occidental Mindoro": 1,
    "Sta. Cruz, Occidental Mindoro": 1
  };

  const hoursToAdd = travelHours[destinationPoint] || 0;
  const arrivalDate = new Date(departureDate.getTime() + hoursToAdd * 60 * 60 * 1000);
  const arrivalDateStr = arrivalDate.toLocaleDateString();
  const arrivalTimeStr = arrivalDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const plateNumbers = {
    "Jerry Magramo": "DAF 2575",
    "Alexander Capillo": "NCN 290",
    "Nolasco Nutanawan": "DAG 1546"
  };
  const plateNo = plateNumbers[driver] || "Unknown";

  const purchasedOn = new Date().toLocaleString();

  const modalText = `
    <strong>Name:</strong> ${name}<br>
    <strong>Phone Number:</strong> ${contact}<br>
    <strong>Departure Date:</strong> ${departureDate.toLocaleDateString()}<br>
    <strong>Time:</strong> ${departureTime}<br>
    <strong>Destination Arrival Date:</strong> ${arrivalDateStr}<br>
    <strong>Time:</strong> ${arrivalTimeStr}<br>
    <strong>Pick Up Point:</strong> ${pickUpPoint}<br>
    <strong>Destination Point:</strong> ${destinationPoint}<br>
    <strong>Seat:</strong> ${seat}<br>
    <strong>Fare:</strong> ${fare}<br>
    <strong>Driver:</strong> ${driver}<br>
    <strong>Plate no:</strong> ${plateNo}<br>
    <strong>Purchased on:</strong> ${purchasedOn}<br>
    <strong>Control #:</strong> ${controlNumber}
  `;

  const modalTextElement = document.getElementById("modal-text");
  if (modalTextElement) modalTextElement.innerHTML = modalText;

  const bookingModal = document.getElementById("bookingModal");
  if (bookingModal) bookingModal.style.display = "block";
}

  const messageElement = document.getElementById("message");
  if (messageElement) {
    messageElement.textContent = "";
  }

function closeModal() {
  const bookingModal = document.getElementById("bookingModal");
  if (bookingModal) {
    bookingModal.style.display = "none";
    bookingModal.classList.add("hidden");  
  }
}

function openTermsModal() {
  const termsModal = document.getElementById("termsModal");
  if (termsModal) {
    termsModal.style.display = "block";
    termsModal.classList.remove("hidden");  
  }
}

function closeTermsModal() {
  const termsModal = document.getElementById("termsModal");
  if (termsModal) {
    termsModal.style.display = "none";
    termsModal.classList.add("hidden"); 
  }
}

window.onclick = function(event) {
  const bookingModal = document.getElementById("bookingModal");
  const termsModal = document.getElementById("termsModal");
  if (event.target === bookingModal) {
    closeModal();
  }
  if (event.target === termsModal) {
    closeTermsModal();
  }
};