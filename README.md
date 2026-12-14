# P3R Portfolio

My personal portfolio, styled after the **Persona 3 Reload** New Game+ title screen and menus.

**Live site:** https://egancreated.github.io/p3r-portfolio/

## What's inside

- **Title screen:** press any key (or tap) to enter. This is also when the music starts.
- **Main menu:** the five sections sit on a blue bar like the P3R menu. Use the arrow keys or swipe, and press Enter or tap to open one.
- **Projects:** slanted Social Link style cards with a details panel.
- **Skills:** logo tiles grouped into Frontend, Backend and Other.
- **Certificates:** a compendium-style list, with locked `?????` slots for ones not added yet.
- **About:** photo, bio and hobbies shown as ranks.
- **Contact:** the in-game phone mail screen, linking to Instagram, WhatsApp and GitHub.
- **Music player:** play/pause, next/previous, a song list and a volume slider that remembers your setting.

It works on desktop and mobile. You can move around with the keyboard (arrows, Enter, Esc), and the browser's Back button closes a section. The animations are turned down for visitors who ask their system to reduce motion.

## Built with

Plain HTML, CSS and JavaScript. No framework and no build step.

## Run it locally

Use the VS Code **Live Server** extension (right-click `index.html` → "Open with Live Server").

Or run:

```bash
python3 -m http.server
```

and open http://localhost:8000. Opening `index.html` by double-clicking blocks the sound effects.

## Customize it

All the text, projects, skills, certificates, contacts and songs are in **`js/data.js`**. See **[CUSTOMIZE.md](CUSTOMIZE.md)** for a step-by-step guide, including how to add a new section and how to put the site online.

## Project structure

```
index.html        page structure
css/style.css     all styles
js/data.js        all content (edit this)
js/main.js        menu, transitions, music player, page rendering
assets/
  video/          title, menu and section background videos
  music/          songs for the music player
  sfx/            menu sound effects
  skills/         skill logos
  fonts/          Rodin fonts
  img/            profile photo
```

## Credits

- This is a non-commercial fan project. Persona 3 Reload and its videos, music and artwork are © ATLUS and © SEGA.
- The layout, ripple transition, sound effects, fonts and section videos are adapted from the [P3R portfolio by Ilham Ziqri](https://github.com/Aiosssss/porto-persona3).
- The skill logos come from [Devicon](https://devicon.dev).
