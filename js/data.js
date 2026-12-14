/* All site content lives here. Edit, save, refresh. */
window.SITE = {
  name: "Alfie Fauzan Andriansyah",
  shortName: "ALFIE FAUZAN A.",
  role: "Full stack web developer & art enthusiast",
  status: "Student, X RPL",
  photo: "assets/img/me.jpg",
  bio: [
    "I'm Alfie, a software engineering (RPL) student who builds websites from scratch with HTML, CSS, JavaScript and Tailwind.",
    "Outside of code I play guitar, sing and write poetry. This portfolio is my take on the Persona 3 Reload New Game+ screen."
  ],
  hobbies: [
    { name: "Music", note: "Guitar and vocals. If there's a song, I can play it.", rank: 4 },
    { name: "Web building", note: "Started with my own portfolio and kept going.", rank: 4 },
    { name: "Poetry", note: "Writing whenever something needs to be said.", rank: 3 }
  ],

  // url is relative to this folder; leave "" if a project has no page yet.
  projects: [
    {
      title: "P5R Portfolio",
      subtitle: "Persona 5 Royal themed landing page",
      desc: "A one-page portfolio styled after the Persona 5 Royal menus, with ransom-note lettering, screen wipes and a built-in music player.",
      tags: ["Tailwind CSS", "JavaScript"],
      url: "../Project%20Ujian/portfolio%20project/index.html"
    },
    
   
    
  ],

  // Each skill is a logo + name. Put new logos (SVG or PNG) in assets/skills/.
  skills: [
    { group: "Frontend", items: [
      { name: "HTML", img: "assets/skills/html5.svg" },
      { name: "CSS", img: "assets/skills/css3.svg" },
      { name: "JavaScript", img: "assets/skills/javascript.svg" },
      { name: "Tailwind CSS", img: "assets/skills/tailwindcss.svg" },
      { name: "React", img: "assets/skills/react.svg" }
    ]},
    { group: "Backend", items: [
      { name: "PHP", img: "assets/skills/php.svg" },
      { name: "Laravel", img: "assets/skills/laravel.svg" },
      { name: "MySQL", img: "assets/skills/mysql.svg" }
    ]},
    { group: "Other", items: [
      { name: "Python", img: "assets/skills/python.svg" },
      { name: "Robotics", img: "assets/skills/arduino.svg" }
    ]}
  ],

  // The line under each section title. It also shows on the main menu when that item is selected.
  // Leave one "" to hide it.
  subtitles: {
    projects: "project that i made.",
    skills: "The languages and tools I work with.",
    certificates: "Courses and awards I've completed.",
    about: "Who I am outside the code.",
    contact: "Send me a message."
  },

  // Add one object per certificate. Empty slots show as locked "?????" entries.
  // { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2026", url: "assets/cert/rwd.pdf" }
  certificates: [],

  contact: [
    { label: "Instagram", value: "@celjnxmntg", url: "https://instagram.com/celjnxmntg", icon: "ig" },
    { label: "WhatsApp", value: "0813 2294 4044", url: "https://wa.me/6281322944044", icon: "wa" },
    { label: "GitHub", value: "egancreated", url: "https://github.com/egancreated", icon: "gh" }
  ],

  // Songs for the music player and its song list. Put .mp3 files in assets/music/.
  music: [
    { title: "When The Moon's Reaching Out Stars -Reload-", src: "assets/music/moon-reaching-out-stars.mp3" },
    { title: "Color Your Night", src: "assets/music/color-your-night.mp3" },
    { title: "Joy (P3R ver.)", src: "assets/music/joy.mp3" }
  ]
};
