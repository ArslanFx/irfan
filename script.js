const EVENT_CONFIG = {
  // EDITABLE: venue name and Google Maps URL.
  locationName: "Mohsin Food Restaurant, Gulshan-e-Maymar",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mohsin%20Food%20Restaurant%20Gulshan-e-Maymar"
};

const eventDate = new Date("2026-12-20T22:00:00");
const pad = (value) => String(Math.max(0, value)).padStart(2, "0");

function updateCountdown() {
  const difference = eventDate.getTime() - Date.now();
  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => document.getElementById(id).textContent = "00");
    return;
  }
  const totalSeconds = Math.floor(difference / 1000);
  document.getElementById("days").textContent = pad(Math.floor(totalSeconds / 86400));
  document.getElementById("hours").textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
  document.getElementById("minutes").textContent = pad(Math.floor((totalSeconds % 3600) / 60));
  document.getElementById("seconds").textContent = pad(totalSeconds % 60);
}

function openRSVP() {
  const message = "Hi Arslan! I'm coming to celebrate your new Honda CG 125 on Sunday, 20 December 2026.";
  const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function configureLocation() {
  document.getElementById("locationName").textContent = EVENT_CONFIG.locationName;
  document.getElementById("mapsLink").href = EVENT_CONFIG.mapsUrl;
  document.getElementById("mapPreview").href = EVENT_CONFIG.mapsUrl;
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  elements.forEach((element) => observer.observe(element));
}

function setupCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow || window.matchMedia("(pointer: coarse)").matches) {
    if (glow) glow.style.display = "none";
    return;
  }
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

document.getElementById("rsvpButton").addEventListener("click", openRSVP);
configureLocation();
setupRevealAnimations();
setupCursorGlow();
updateCountdown();
setInterval(updateCountdown, 1000);
