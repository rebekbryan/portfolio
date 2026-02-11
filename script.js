// script.js
(function () {
  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme toggle (persist)
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const saved = localStorage.getItem("theme");
  if (saved === "light") root.classList.add("light");

  themeBtn?.addEventListener("click", () => {
    root.classList.toggle("light");
    localStorage.setItem("theme", root.classList.contains("light") ? "light" : "dark");
  });

  // Mobile drawer
  const drawer = document.getElementById("drawer");
  const menuBtn = document.getElementById("menuBtn");
  const closeBtn = document.getElementById("closeDrawerBtn");

  function openDrawer() {
    drawer?.classList.add("open");
    drawer?.setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    drawer?.classList.remove("open");
    drawer?.setAttribute("aria-hidden", "true");
  }

  menuBtn?.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);

  // Close drawer when clicking a link
  drawer?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => closeDrawer());
  });

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("show");
    });
  }, { threshold: 0.14 });

  revealEls.forEach((el) => io.observe(el));

  // Contact form -> opens email client (no backend)
  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const name = encodeURIComponent(String(data.get("name") || ""));
    const email = encodeURIComponent(String(data.get("email") || ""));
    const message = encodeURIComponent(String(data.get("message") || ""));
    const subject = encodeURIComponent(`Portfolio message from ${decodeURIComponent(name) || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${decodeURIComponent(name)}\nEmail: ${decodeURIComponent(email)}\n\nMessage:\n${decodeURIComponent(message)}`
    );

    window.location.href = `mailto:bryanperdomo837@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
  });
})();
