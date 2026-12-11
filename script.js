const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const hotelSelect = document.getElementById("hotel");
const nightsInput = document.getElementById("nights");
const totalOutput = document.getElementById("estimatedTotal");
const bookingForm = document.getElementById("bookingForm");
const modal = document.getElementById("bookingModal");

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(value);
}

function calculateTotal() {
  const selected = hotelSelect.options[hotelSelect.selectedIndex];
  const price = Number(selected.dataset.price || 0);
  const nights = Math.max(1, Number(nightsInput.value) || 1);
  totalOutput.textContent = formatRupiah(price * nights);
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

hotelSelect.addEventListener("change", calculateTotal);
nightsInput.addEventListener("input", calculateTotal);

document.querySelectorAll(".choose-stay").forEach(button => {
  button.addEventListener("click", () => {
    hotelSelect.value = button.dataset.hotel;
    calculateTotal();
    document.getElementById("pesan").scrollIntoView({ behavior: "smooth" });
  });
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const destination = document.getElementById("destination").value;
  const hotel = hotelSelect.value;
  const date = document.getElementById("visitDate").value;
  const nights = Number(nightsInput.value);
  const price = Number(hotelSelect.options[hotelSelect.selectedIndex].dataset.price || 0);
  const total = price * nights;

  const rows = [
    ["Nama", name],
    ["Email", email],
    ["Destinasi", destination],
    ["Penginapan", hotel],
    ["Tanggal", new Date(date + "T00:00:00").toLocaleDateString("id-ID", {day:"numeric", month:"long", year:"numeric"})],
    ["Durasi", `${nights} malam`],
    ["Estimasi biaya", formatRupiah(total)]
  ];

  document.getElementById("bookingSummary").innerHTML = rows.map(([label, value]) =>
    `<div class="summary-row"><span>${label}</span><strong>${escapeHTML(value)}</strong></div>`
  ).join("");

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("formMessage").textContent = "Ringkasan berhasil dibuat. Ini masih simulasi, belum ada reservasi.";
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  })[char]);
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("confirmDemo").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

const dateInput = document.getElementById("visitDate");
const today = new Date();
dateInput.min = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
calculateTotal();
