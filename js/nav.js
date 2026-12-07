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
