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
