/* ═══════════════════════════════════════════════════════════════
   play.js — the photo carousel on play.html

   The only parts you normally need to edit are PLACES and FOOD below.
   ═══════════════════════════════════════════════════════════════ */


/* ─────────────────────────────────────────────
   PLACES = the prints shown first; FOOD = the prints shown after
   clicking "Food" under the quote. Both work the same way.
   The prints, in order. The carousel loops: after the last one
   comes the first one again.
   TODO: swap these for your own favourite places, photos and food.
   - photo: path to the image (portrait photos fit the print best)
   - focus (optional): which part of the photo stays in view when it's
     cropped, e.g. "center 30%" = nearer the top
   - place: a specific spot (a café, a school, a beach…), shown on the
     top-left of the print, above the photo (leave "" to skip)
   - date (optional): shown small after the place on the top-left
   - location: the city, shown on the bottom-right of the print
   - title + desc: shown on the BACK of the print when it's clicked
     (leave desc "" and that print won't flip)
     (in desc, \n starts a new line; \n\n leaves a blank line)

   Formatting rules: keep the text inside "double quotes", and keep the
   comma after each line and after each closing }. If you need a double
   quote inside your text, write it as \" .
   ───────────────────────────────────────────── */
const PLACES = [
  {
    photo: "images/play/aurora-campus.jpg",
    date: "",
    place: "Walter Library, University of Minnesota",
    location: "Minneapolis, Minnesota",
    title: "Northern lights",
    desc: "",
  },
  {
    photo: "images/play/badminton-medals.jpg",
    date: "",
    place: "Université de Moncton",
    location: "Moncton, Canada",
    title: "Live Laugh Love",
    showTitle: true,     // show the title as a heading on the back of this print
    desc: "My last domestic competition.\n\nTo 雨苗姐，\n\nThank you for being a friend, training partner and someone I could ALWAYS rely on. " + "Through our talks, I not only grew as an athlete, but also matured as a person. I will forever cherish the rants, late night talks, net games and our 3 year long bet :). The only thing I won't miss is the controlling IYKYK."+ "\n\nWith love - Ares",
  },
  {
    photo: "images/play/arches.jpg",
    flip: false,         // description hidden for now; delete this line to show it again
    date: "",
    place: "Virani Hall, Rice University",
    location: "Houston, Texas",
    title: "Virani Hall",
    desc: "Beer bike, traffic cone on willy, and the baker 13. The unique traditions and exceptionally close knit community gave Rice a special feeling. "
  },
  {
    photo: "images/play/peru-sunset.jpg",
    flip: false,         // description hidden for now; delete this line to show it again
    place: "Larcomar",
    location: "Lima, Peru",
    title: "Larcomar sunset",
    desc: "Peru is my favourite country i've travelled to for competition. I took this photo from the cliffs at Larcomar in Miraflores, after the team dinner. " +
        "Winning gold at the Junior Pan Ams made Lima special, but it's the culture and the people I remember most. " +
        "I hope to return one day to visit old friends and Machu Picchu.",
  },
  {
    photo: "images/play/red-sand-beach.jpg",
    date: "",
    place: "Kinlock Beach",
    location: "Stratford, Canada",
    title: "Red sand beach",
    desc: "",
  },
  {
    photo: "images/play/badminton-celebration.jpg",

    place: "VIDENA - Multi-Sports Centre 1",
    location: "Lima, Peru",
    title: "Badminton",
    desc: "",
  },
  {
    photo: "images/play/michigan-law-library.jpg",
    date: "",
    place: "University of Michigan Law Library",
    location: "Ann Arbor, Michigan",
    title: "Michigan Law Library",
    desc: "",
  },
  {
    photo: "images/play/lake-sunset.jpg",
    date: "",
    place: "Reaune Park",
    location: "Windsor, Canada",
    title: "Sunset on the water",
    desc: "",
  },
  {
    photo: "images/play/northwestern-law.jpg",
    date: "",
    place: "Pritzker School of Law, Northwestern University",
    location: "Chicago, Illinois",
    title: "Northwestern Law",
    desc: "",
  },
  {
    photo: "images/play/marseille-vieux-port.jpg",
    date: "",
    place: "13000 Rue Henri Tasso",
    location: "Marseille, France",
    title: "Vieux-Port",
    desc: "",
  },
  {
    photo: "images/play/barcelona-avinguda-gaudi.jpg?v=2",
    focus: "50% center",   // keeps the Sagrada Família in the middle
    date: "",
    place: "Sagrada Família",
    location: "Barcelona, Spain",
    title: "Avinguda de Gaudí",
    desc: "",
  },
  {
    photo: "images/play/aguascalientes-san-antonio.jpg",
    date: "",
    place: "Catedral de Aguascalientes",
    location: "Aguascalientes, Mexico",
    title: "Templo de San Antonio",
    desc: "",
  },
  {
    photo: "images/play/santa-monica-beach.jpg",
    date: "",
    place: "Santa Monica Pier",
    location: "Santa Monica, California",
    title: "Santa Monica Beach",
    desc: "",
  },
  {
    photo: "images/play/night-blossoms.jpg",
    date: "",
    place: "Smith Hall, University of Minnesota",          // TODO: where this was taken
    location: "Minneapolis, Minnesota",       // TODO: the city
    title: "Blossoms at night",
    desc: "",
  },
  {
    photo: "images/play/fuzhou-lanes.jpg",
    date: "",
    place: "三坊七巷 - Heart Tree",
    location: "Fuzhou, China",
    title: "Three Lanes and Seven Alleys",
    desc: "",
  },
  {
    photo: "images/play/marseille-harbour.jpg",
    date: "",
    place: "Le Vieux porte ",
    location: "Marseille, France",
    title: "Marseille harbour",
    desc: "",
  },
  {
    photo: "images/play/snow-cart.jpg",
    date: "",
    place: "Riverside Badminton and Tennis Club",
    location: "Saskatoon, Canada",
    title: "Snow day",
    desc: "",
  },
  {
    photo: "images/play/library-reading-room.jpg",
    date: "",
    place: "Baker Tower, Dartmouth College",          // TODO: the library's name
    location: "Hanover, New Hampshire",       // TODO: the city
    title: "Library reading room",
    desc: "",
  },
  {
    photo: "images/play/beinecke-library.jpg",
    date: "",
    place: "Beinecke Library, Yale University",
    location: "New Haven, Connecticut",
    title: "Beinecke Library",
    desc: "",
  },
];

/* The "Food" set. TODO: swap these for your own food photos and fill in
   the place (restaurant / café) and location (city). */
const FOOD = [
  {
    photo: "images/play/buttermilk-coffee.jpg",
    place: "",
    location: "",
    title: "Coffee",
    desc: "",
  },
  {
    photo: "images/play/helado-neon.jpg",
    place: "",
    location: "",
    title: "Ice cream",
    desc: "",
  },
  {
    photo: "images/collage/barcelona-croissant.jpg",
    place: "",
    location: "Barcelona, Spain",
    title: "Croissant",
    desc: "",
  },
  {
    photo: "images/collage/MasterHa.jpg",
    place: "",
    location: "",
    title: "Dinner",
    desc: "",
  },
  {
    photo: "images/cards/Coffee-2.jpg",
    place: "",
    location: "",
    title: "Coffee",
    desc: "",
  },
  {
    photo: "images/cards/Icecream.jpg",
    place: "",
    location: "",
    title: "Ice cream",
    desc: "",
  },
];

/* Click the middle print to flip it over and read its title + description?
   false = off (the photo just stays put); true = on.
   Only prints with a desc flip; ones with desc: "" just stay put.
   To hide one print's description without deleting it, add flip: false, */
const FLIP_ON_CLICK = true;

/* Show each print's title as a heading on its back? false = no heading,
   just the description. To show it on just one print, add
   showTitle: true, to that print in the list above. (The title is still used as the photo's
   description for screen readers.) */
const SHOW_BACK_TITLE = false;

/* How many prints show on EACH side of the middle one (2 = five in view). */
const SIDE_COUNT = 2;


/* ───────────────────────── Behaviour ─────────────────────────
   You shouldn't need to change anything below unless you want to
   change how the carousel behaves. */

const carousel = document.getElementById("carousel");
const track = document.getElementById("carousel-track");
let PHOTOS = PLACES;   // the set on screen right now
let cards = [];
let current = 0;

// Build one print (front: photo + place/location, back: title + description).
function makeCard(item, i) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "print";
  card.setAttribute("aria-label", [item.title, item.place, item.location].filter(Boolean).join(", "));

  const flip = document.createElement("div");
  flip.className = "print-flip";

  const front = document.createElement("div");
  front.className = "print-face print-front";
  const img = document.createElement("img");
  img.src = item.photo;
  img.alt = item.title;
  img.loading = i < 3 || i > PHOTOS.length - 3 ? "eager" : "lazy";
  if (item.focus) img.style.objectPosition = item.focus;
  const strip = document.createElement("div");
  strip.className = "print-strip";
  const left = document.createElement("span");
  left.className = "print-place";
  left.textContent = item.place || "";
  if (item.date) {
    const date = document.createElement("span");
    date.className = "print-date";
    date.textContent = item.date;
    left.append(date);
  }
  front.append(left);   // sits in the top border (see .print-place in play.css)
  const loc = document.createElement("span");
  loc.className = "print-location";
  loc.textContent = item.location || "";
  strip.append(loc);
  front.append(img, strip);

  flip.append(front);
  const canFlip = FLIP_ON_CLICK && Boolean(item.desc) && item.flip !== false;
  if (canFlip) {
    card.classList.add("can-flip");
    const back = document.createElement("div");
    back.className = "print-face print-back";
    const desc = document.createElement("p");
    desc.textContent = item.desc;
    const where = document.createElement("p");
    where.className = "print-back-where";
    where.textContent = [item.date, item.location].filter(Boolean).join(" · ");
    if (SHOW_BACK_TITLE || item.showTitle) {
      const title = document.createElement("h2");
      title.textContent = item.title;
      back.append(title);
    }
    back.append(desc, where);
    flip.append(back);
  }
  card.append(flip);

  // Click a side print to move to it (and, if FLIP_ON_CLICK is on, click
  // the middle print to flip it).
  card.addEventListener("click", () => {
    if (i !== current) go(i);
    else if (canFlip) card.classList.toggle("flipped");
  });
  return card;
}

// Swap the carousel to a different set of photos (PLACES or FOOD).
function showSet(list) {
  PHOTOS = list;
  current = 0;
  track.replaceChildren();
  cards = PHOTOS.map(makeCard);
  track.append(...cards);
  layout();
}

// The "Places / Food" buttons under the quote.
const tabs = document.querySelectorAll(".play-tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.setAttribute("aria-pressed", t === tab ? "true" : "false"));
    showSet(tab.dataset.set === "food" ? FOOD : PLACES);
  });
});

function layout() {
  const n = PHOTOS.length;
  cards.forEach((card, i) => {
    let o = (i - current) % n;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    card.style.setProperty("--o", o);
    card.style.setProperty("--abs", Math.abs(o));
    card.classList.toggle("is-current", o === 0);
    card.classList.toggle("is-hidden", Math.abs(o) > SIDE_COUNT);
    card.tabIndex = o === 0 ? 0 : -1;
    if (o !== 0) card.classList.remove("flipped");  
  });
}

function go(i) {
  const n = PHOTOS.length;
  current = ((i % n) + n) % n;
  layout();
}

carousel.querySelector(".prev").addEventListener("click", () => go(current - 1));
carousel.querySelector(".next").addEventListener("click", () => go(current + 1));

let wheelLock = false;
carousel.addEventListener("wheel", (e) => {
  const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (Math.abs(d) < 4) return;
  e.preventDefault();                 
  if (wheelLock) return;
  wheelLock = true;
  go(current + (d > 0 ? 1 : -1));
  setTimeout(() => (wheelLock = false), 450);  
}, { passive: false });


let touchX = null;
carousel.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
carousel.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

// Left / right arrow keys.
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") go(current - 1);
  if (e.key === "ArrowRight") go(current + 1);
});

showSet(PLACES);   // start on Places
