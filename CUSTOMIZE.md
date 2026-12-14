# How to customize this portfolio

Almost everything you'd want to change is in **one file: `js/data.js`**. Edit it, save, and refresh the browser. You only need the other files for bigger changes (videos, colors, new sections).

## 0. Open the site the right way

Sound effects won't load if you double-click `index.html`. The easiest fix is the VS Code **Live Server** extension: right-click `index.html` → "Open with Live Server".

Or run a tiny local server from the `web dev` folder:

```bash
cd "web dev"
python3 -m http.server
```

Then open http://localhost:8000/porto-p3r/ in your browser.

One catch: Python's server can't jump to a point inside a video, so locally the title video loops from 0:00 instead of 0:03. Live Server and GitHub Pages don't have this problem.

If a change doesn't show up, hard-refresh with Cmd+Shift+R, or Ctrl+Shift+R on Windows.

---

## 1. Things you change in `js/data.js`

### Your name, role and bio
```js
name: "Alfie Fauzan Andriansyah",   // full name (About page)
shortName: "ALFIE FAUZAN A.",       // top-left of the menu
role: "Full stack web developer & art enthusiast",
status: "Student, X RPL",
bio: [ "First paragraph...", "Second paragraph..." ],
```
Add or remove strings in `bio` to change the number of paragraphs.

The big **ALFIE / FAUZAN ANDRIANSYAH** on the title screen is in `index.html` (search for `title-name`).

### Your photo
Put the image in `assets/img/` and point to it:
```js
photo: "assets/img/me.jpg",
```
A portrait (tall) photo looks best. If your head gets cut off, change `object-position: 45% 30%` under `.photo img` in `css/style.css`. A lower second number moves the crop up.

### Section subtitles
The line under each big section title, for example "Things I've built, from school assignments to this site." under PROJECTS. The same text shows above the blue bar on the main menu when that item is selected, so one edit changes both.
```js
subtitles: {
  projects: "Things I've built, from school assignments to this site.",
  skills: "The languages and tools I work with.",
  certificates: "Courses and awards I've completed.",
  about: "Who I am outside the code.",
  contact: "Send me a message."
},
```
- Set one to `""` to hide that subtitle.
- Keep each one to a single short sentence, around 60 characters, so it fits on one line on phones.
- If you add a new section (see section 3), add a line here with the same `id`, e.g. `gallery: "Photos from my life."`.

### Hobbies (About page)
```js
{ name: "Music", note: "Guitar and vocals...", rank: 4 },   // rank 1–5
```

### Projects
```js
{
  title: "Cafe De La Chute",
  subtitle: "Cafe website with menu and ordering",   // small line on the card
  desc: "Longer description shown in the side panel.",
  tags: ["HTML", "CSS"],
  url: "https://your-live-link.com"                  // "" = shows "No live page yet"
}
```
The order in the list sets the order on the page. Roman numerals (I, II, III…) are added for you.

> The current links point to your school folders (`../project sekolah/...`). They only work on your computer. Before you put the site online, upload those projects too (for example on GitHub Pages) and replace the `url` with the real link.

### Skills (logo tiles)
```js
{ group: "Backend", items: [
  { name: "PHP", img: "assets/skills/php.svg" },
]}
```
- **Add a skill:** add a line with a name and a logo file.
- **Add a group:** copy a whole `{ group: ..., items: [...] }` block.
- **Get a logo:** most tech logos are on the Devicon site (devicon.dev). Download the SVG into `assets/skills/`. The URL pattern is
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/NAME/NAME-original.svg`
  (e.g. `vuejs/vuejs-original.svg`, `nodejs/nodejs-original.svg`, `figma/figma-original.svg`).
  A PNG works too.
- Logos sit on a white plate, so colored logos stay readable.

### Certificates
Empty slots show as locked `?????` entries. Add one object per certificate:
```js
certificates: [
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2026", url: "assets/cert/rwd.pdf" },
  { title: "Juara 2 Lomba Web", issuer: "SMK ...", year: "2026", url: "" },   // no View button
],
```
Put the certificate files (PDF or JPG) in a new folder `assets/cert/`. The page always shows at least 6 slots. Once you have more than 4 certificates, 2 locked slots stay after your last one.

### Contact
```js
{ label: "GitHub", value: "egancreated", url: "https://github.com/egancreated", icon: "gh" },
```
- `icon` can be `"ig"` (Instagram), `"wa"` (WhatsApp/chat) or `"gh"` (GitHub).
- For an email, use `url: "mailto:you@gmail.com"` with `icon: "wa"` (a chat bubble), or add a new icon (see section 3).
- WhatsApp links use the format `https://wa.me/62812xxxx` (country code 62, no leading 0).

### Music
```js
{ title: "Color Your Night", src: "assets/music/color-your-night.mp3" },
```
- Put `.mp3` files in `assets/music/`. Avoid spaces and apostrophes in file names.
- The first song plays when someone enters the site. Songs play in list order, and after the last one it loops back to the first.
- Visitors can pick a song and change the volume from the ♫ list button in the player. The site remembers their volume and whether they paused.

---

## 2. Things you change in other files

| I want to… | File | What to change |
|---|---|---|
| Change a menu label (e.g. PROJECTS on the blue bar) | `js/main.js` | `SECTIONS` at the top: `label` |
| Change a section's background video | `index.html` | `data-src="assets/video/....mp4"` inside that section |
| Change the title or menu video | `index.html` | `src` of the video in `#title` or `#menu` |
| Change where the title video loops back to | `js/main.js` | `TITLE_LOOP_FROM` (seconds; now `3`) |
| Change the colors | `css/style.css` | `:root` at the top (`--cyan`, `--navy`, `--red`…) |
| Change the page heading (e.g. PROJECTS) | `index.html` | the `<h2>` in that section |
| Change the sound effects | `assets/sfx/` | replace the files, keeping the same names |
| Change the browser tab title/description | `index.html` | `<title>` and `<meta name="description">` |

Keep videos short and small (under about 10 MB each), because big videos load slowly on phones. HandBrake (free) can shrink them: use the "Fast 720p30" preset with audio removed.

---

## 3. Bigger changes

### Add a new contact icon (e.g. email, TikTok)
In `js/main.js`, find `const ICON = {` and add a key with SVG shapes drawn on a 24×24 grid:
```js
mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
```
Then use `icon: "mail"` in `data.js`.

### Add a whole new menu section (e.g. "GALLERY")
1. **`js/main.js`**: add `{ id: "gallery", label: "GALLERY" }` to `SECTIONS`, and add `gallery: "..."` to `subtitles` in `data.js`.
2. **`index.html`**: copy one `<section id="page-about" ...>` block and rename every `about` to `gallery`, including `page-gallery`, `h-gallery`, and the video `data-src`.
3. **`js/main.js`**: in `const RENDER = {`, add a `gallery() { ... }` function that fills your section with HTML. The `about()` function is a good one to copy.
4. **`css/style.css`**: add styles for anything new.

The menu bar, ripple transition, back button and Esc key work for the new section automatically.

### Remove a section
Delete its line in `SECTIONS` (`js/main.js`). The page markup can stay; it's never opened.

---

## 4. Putting it online (GitHub Pages)

1. Create a GitHub repository and upload the **contents** of `porto-p3r` (so `index.html` is at the top level).
2. In the repo, go to **Settings → Pages → Branch: main → Save**.
3. After a minute the site is live at `https://YOUR-NAME.github.io/REPO-NAME/`.

GitHub blocks files over 100 MB, and all the videos together are about 60 MB, so it fits. Remember to fix the project links first (see Projects above).

---

## 5. If something breaks

- **Blank page or menu missing:** usually a typo in `data.js`, like a missing comma or quote. Press F12 → Console. The error shows the line number.
- **No music:** check that the file name in `src` matches exactly, including capital letters. Music only starts after the first click or key press, because browsers require that.
- **Logo not showing:** check the `img` path and that the file is in `assets/skills/`.
- **Phone volume slider does nothing (iPhone):** that's normal. iOS only allows the hardware volume buttons.
