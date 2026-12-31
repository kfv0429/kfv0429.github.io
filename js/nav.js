const contactBtn = document.querySelector(".contact-toggle");
const contactList = document.getElementById("contact-list");

if (contactBtn && contactList) {
  function setOpen(open) {
    contactList.hidden = !open;
    contactBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  contactBtn.addEventListener("click", () => setOpen(contactList.hidden));

  document.addEventListener("click", (e) => {
    if (!contactList.hidden && !e.target.closest(".contact-menu")) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !contactList.hidden) {
      setOpen(false);
      contactBtn.focus();
    }
  });

  // Picking a link closes it too.
  contactList.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
}


/* ── Phone menu (three-line button, homepage) ──────────────────
   Opens/closes the nav as a dropdown on phones. The button only
   shows on small screens (section 7c of home.css). */
const menuBtn = document.querySelector(".menu-toggle");
const menuTop = menuBtn && menuBtn.closest(".top");

if (menuBtn && menuTop) {
  menuTop.classList.add("has-menu");   // tells the CSS it's safe to hide the links

  function setMenuOpen(open) {
    menuTop.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  menuBtn.addEventListener("click", () => setMenuOpen(!menuTop.classList.contains("menu-open")));

  // Tapping anywhere outside the menu closes it.
  document.addEventListener("click", (e) => {
    if (menuTop.classList.contains("menu-open") && !e.target.closest(".menu-toggle, .nav")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuTop.classList.contains("menu-open")) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });

  // Picking any link closes it too.
  menuTop.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
}

/* ── Clean page addresses ──────────────────────────────────────
   Hides ".html" in the address bar on the live site, so people see
   rongpengzhou.com/work instead of rongpengzhou.com/work.html (and just
   rongpengzhou.com for the homepage). GitHub Pages opens /work as
   work.html by itself, so these clean addresses also work when shared
   or refreshed. Skipped in your local preview, which can't open them.
   To turn it off: delete this block. */
const isLocal = location.protocol === "file:" ||
  ["localhost", "127.0.0.1", ""].includes(location.hostname);
if (!isLocal && location.pathname.endsWith(".html")) {
  const clean = location.pathname.replace(/(index)?\.html$/, "");
  history.replaceState(null, "", clean + location.search + location.hash);
}
