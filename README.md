# rongpengzhou.com

The personal website of Rongpeng (Ares) Zhou: [rongpengzhou.com](https://rongpengzhou.com)

Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## Pages

| Page | What it is | Styles | Script |
| --- | --- | --- | --- |
| `index.html` | Homepage | `css/home.css` | `js/home.js` |
| `about.html` | About | `css/about.css` | |
| `work.html` | Experience, leadership and projects | `css/work.css` | `js/work.js` |
| `play.html` | Photo carousel | `css/play.css` | `js/play.js` |
| `accounting.html` | Relevant coursework | `css/coursework.css` | `js/coursework.js` |

Every page also loads `css/home.css` (shared colours, header and footer) and
`js/nav.js` (Contact menu and clean page addresses).

## Images

```
images/
  about/     About page photos
  cards/     Homepage detail cards
  collage/   Homepage collage (6 photos)
  icons/     Homepage icon buttons
  logos/     Company and club logos on the Work page
  play/      Play page photos
  work/      Work page photo
```

## Common edits

- **Words on a page:** edit that page's `.html` file
- **Homepage cards:** edit `ITEMS` in `js/home.js`
- **Play photos:** edit `PLACES` in `js/play.js`
- **Colours and shared styles:** edit `css/home.css`
- **Nav or footer:** change it in all five `.html` files
- **CSS or JS not updating:** raise the `?v=` number where the page loads the file

Name new images in lowercase with hyphens (`lake-sunset.jpg`), and remove
location data from photos before adding them.
