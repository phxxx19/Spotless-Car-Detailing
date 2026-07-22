document.addEventListener("DOMContentLoaded", () => {
  const quoteForm = document.querySelector(".quote-form");

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const vehicle = document.getElementById("vehicle").value;
      const service = document.getElementById("service").value;

      alert(`Thanks ${name}! Your request for a ${service} on your ${vehicle} has been sent to Spotless Car Detailing. We will call you back at ${phone} shortly.`);
      quoteForm.reset();
    });
  }

  // Force video playback fallback
  const videos = document.querySelectorAll("video");
  videos.forEach((video) => {
    video.muted = true;
    video.play().catch((err) => console.log("Autoplay prevented:", err));
  });

  // Smooth scrolling
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetElement = document.querySelector(this.getAttribute("href"));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});