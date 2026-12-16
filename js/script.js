"use strict";

/* EDIT YOUR PORTFOLIO HERE
   These lists contain sample content, not claims of experience.
   Remove a skill by deleting its quoted name and the comma after it.
   For real entries, set sample to false and fill in the date and details.
   Use a path relative to index.html for an image, or a public image URL.
*/
const skillGroups = [
  { title: "Programming Languages", icon: "code", topics: ["C", "Python", "Java", "JavaScript"] },
  { title: "Web Development", icon: "screen", topics: ["HTML", "CSS", "JavaScript"] },
  { title: "Computer Science Fundamentals", icon: "database",
    topics: ["Data Structures and Algorithms", "Object-Oriented Programming",
             "Database Management Systems", "Computer Networks", "Operating Systems"] },
  { title: "Tools and Platforms", icon: "terminal", topics: ["Git and GitHub", "VS Code", "MySQL", "Linux basics"] }
];

// Copy an object to add a milestone. The category filters update automatically.
const achievements = [
  {
    category: "Academic", icon: "cap", title: "Semester results",
    description: "Record a subject score, semester result or department award and the study habits behind it.",
    date: "", image: "", link: "", sample: true
  },
  {
    category: "Programming", icon: "code", title: "Coding challenge log",
    description: "List a HackerRank problem or an algorithm challenge and explain the approach that worked.",
    date: "", image: "", link: "", sample: true
  },
  {
    category: "Projects", icon: "folder", title: "First published website",
    description: "Share a working portfolio, the feature that took the most effort and a link to the code.",
    date: "", image: "", link: "", sample: true
  },
  {
    category: "Technical Events", icon: "screen", title: "Technical presentation",
    description: "Add the name of a college workshop, hackathon or paper presentation and describe your role.",
    date: "", image: "", link: "", sample: true
  },
  {
    category: "Learning", icon: "award", title: "Programming course",
    description: "Note an online course, such as an NPTEL module, and an exercise that helped you learn.",
    date: "", image: "", link: "", sample: true
  },
  {
    category: "Leadership & Community", icon: "people", title: "Peer learning session",
    description: "Describe a coding club activity, a workshop you helped organize or a topic you shared with classmates.",
    date: "", image: "", link: "", sample: true
  }
];

// Add a repo and demo URL to replace the sample buttons with direct links.
// Keep the example key unchanged to keep its built-in browser demo.
const projects = [
  {
    title: "Personal Portfolio Website", tech: ["HTML", "CSS", "JavaScript"],
    description: "Bring a student’s projects, study goals and contact details together on one responsive page.",
    mark: "</>", example: "portfolio", image: "", repo: "", demo: "", sample: true
  },
  {
    title: "Simple Calculator", tech: ["HTML", "CSS", "JavaScript"],
    description: "Handle four basic operations and show a helpful message when a number can’t be divided by zero.",
    mark: "+ − × ÷", example: "calculator", image: "", repo: "", demo: "", sample: true
  },
  {
    title: "Student Record Management System", tech: ["Python"],
    description: "Keep a class list, add student names and remove records when they’re no longer needed.",
    mark: "ID [ ]", example: "students", image: "", repo: "", demo: "", sample: true
  },
  {
    title: "To-Do List Application", tech: ["JavaScript"],
    description: "Plan a study session by adding tasks and checking them off as you go.",
    mark: "☑ ≡", example: "tasks", image: "", repo: "", demo: "", sample: true
  },
  {
    title: "Library Management System", tech: ["Python", "MySQL"],
    description: "Track a small library catalogue and update each book’s status when it’s borrowed or returned.",
    mark: "SQL", example: "library", image: "", repo: "", demo: "", sample: true
  },
  {
    title: "Number Guessing Game", tech: ["Python"],
    description: "Guess a secret number using higher or lower hints and count how many tries it takes.",
    mark: "1–100", example: "guess", image: "", repo: "", demo: "", sample: true
  },
  {
    title: "Tic-Tac-Toe Game", tech: ["HTML", "CSS", "JavaScript"],
    description: "Play a friend on the same screen and check rows, columns and diagonals for a win.",
    mark: "X O X", example: "board", image: "", repo: "", demo: "", sample: true
  }
];

const certificates = [
  { title: "Programming Fundamentals", issuer: "", date: "", image: "", link: "", sample: true },
  { title: "Python Programming", issuer: "", date: "", image: "", link: "", sample: true },
  { title: "Web Development", issuer: "", date: "", image: "", link: "", sample: true },
  { title: "Database Management", issuer: "", date: "", image: "", link: "", sample: true },
  { title: "Technical Workshop", issuer: "", date: "", image: "", link: "", sample: true },
  { title: "Online Course Completion", issuer: "", date: "", image: "", link: "", sample: true }
];

const activities = [
  { title: "College workshops and technical seminars", description: "Explore how developers use the concepts we cover in class.", date: "", sample: true },
  { title: "Coding bootcamps and hackathons", description: "Work with a small team to prototype an idea in a limited time.", date: "", sample: true },
  { title: "Department activities and tech fests", description: "See student projects and learn how teams present their work.", date: "", sample: true },
  { title: "Volunteering and peer learning", description: "Help organize an event or explain a programming exercise to a classmate.", date: "", sample: true }
];

/* Navigation and appearance */
const get = selector => document.querySelector(selector);
const menu = get("#menu");
const nav = get("#navigation");
const links = nav.querySelectorAll("a");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}

// Show the university's local time, even for visitors in other time zones.
const kochiTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit"
});
function updateClock() {
  get("#clock").textContent = kochiTime.format(new Date()) + " IST";
}
updateClock();
setInterval(updateClock, 1000);

// Decorative code rain. CSS handles motion and pauses it for reduced motion.
const rain = get(".rain");
const alphabet = "01ABCDEF{}[]/;+$#<>*";
for (let i = 0; i < 30; i++) {
  const column = document.createElement("span");
  for (let n = 0; n < 16; n++) {
    column.textContent += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  column.style.left = (i * 100 / 30) + "%";
  column.style.top = (Math.random() * 80 - 30) + "%";
  column.style.animationDelay = (-Math.random() * 22) + "s";
  rain.append(column);
}

// A keyboard shortcut for the portfolio. Only these page actions are available.
function openTerminal() {
  setMenu(false);
  showPreview("Portfolio terminal", `
    <div class="console">
      <p>Type a section name or choose a command.</p>
      <div class="commands"></div>
      <p id="reply" role="status"></p>
      <form id="prompt">
        <label for="command">~$</label>
        <input id="command" type="text" placeholder="help" aria-label="Portfolio command"
               autocomplete="off" spellcheck="false" autocapitalize="off" maxlength="80">
        <button class="button primary">Run</button>
      </form>
    </div>`);

  const input = get("#command");
  const reply = get("#reply");
  const sections = Array.from(links, link => link.hash.slice(1));
  const commands = [...sections, "whoami", "theme", "resume", "help"];

  function run(command) {
    input.value = "";
    input.focus();
    const section = command.replace(/^cd\s+/, "").replace(/^~?\//, "");
    if (sections.includes(section)) {
      dialog.close();
      get('nav a[href="#' + section + '"]').click();
    } else if (command === "whoami") {
      reply.textContent = get("h1").textContent + " · First-year BCA student at " + get(".college").textContent;
    } else if (command === "theme") {
      theme.click();
      reply.textContent = "Theme switched.";
    } else if (command === "resume") {
      get("#resume").click();
      reply.textContent = "Requested résumé download (.txt).";
    } else if (command === "help" || command === "ls") {
      reply.textContent = "Try “cd projects” to jump to Projects, “whoami” for my profile, “theme” to change colors or “resume” to download my résumé. Press Esc to close.";
    } else if (command === "exit") {
      dialog.close();
    } else {
      reply.textContent = "Unknown command. Type help or select a command above.";
    }
  }

  for (const command of commands) {
    const button = document.createElement("button");
    button.textContent = command;
    button.onclick = () => run(command);
    get(".commands").append(button);
  }
  get("#prompt").onsubmit = event => {
    event.preventDefault();
    run(input.value.trim().toLowerCase());
  };
  input.focus();
}
get("#open-terminal").onclick = openTerminal;
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !dialog.open) {
    event.preventDefault();
    openTerminal();
  }
});

/* Download a small text resume using only the supplied profile and study goals.
   Replace this handler with a link to a PDF when a finished resume is available. */
get("#resume").onclick = () => {
  const resume = [
    get("h1").textContent,
    "First-year BCA student | Aspiring full stack developer",
    "",
    "CONTACT",
    ...Array.from(document.querySelectorAll(".contact-info a"), link => link.href.replace("mailto:", "")),
    "",
    "PROFILE",
    get(".summary").textContent,
    "",
    "EDUCATION",
    get("#education strong").textContent,
    get("#education li p").textContent,
    "",
    "LEARNING GOAL",
    get(".story p:nth-of-type(2)").textContent
  ];
  const file = new Blob([resume.join("\r\n")], { type: "text/plain;charset=utf-8" });
  const download = document.createElement("a");
  download.href = URL.createObjectURL(file);
  download.download = "Martin-Mathew-Resume.txt";
  download.click();
  setTimeout(() => URL.revokeObjectURL(download.href), 1000);
};

/* The browser checks required fields and email format. Check whitespace too.
   mailto only prepares a draft. The visitor sends it from their email app. */
const contact = get("#contact-form");
contact.addEventListener("input", event => event.target.setCustomValidity(""));
contact.addEventListener("submit", event => {
  event.preventDefault();
  for (const field of contact.querySelectorAll("input, textarea")) {
    if (!field.value.trim()) {
      field.setCustomValidity("Please enter more than spaces.");
      field.reportValidity();
      return;
    }
  }
  const data = new FormData(contact);
  const subject = encodeURIComponent(data.get("subject").trim());
  const message = data.get("message").trim() + "\n\n" + data.get("name").trim() + "\n" + data.get("email").trim();
  const address = get(".contact-info a").href;
  contact.querySelector("small").textContent = "Send the draft in your email app. If it didn’t open, copy your message and email Martin directly.";
  window.location.href = address + "?subject=" + subject + "&body=" + encodeURIComponent(message);
});

/* Optional project examples. All demos run in JavaScript, including the
   previews of Python ideas. Closing the dialog discards demo data. */
function openDemo(project) {
  if (project.example === "portfolio") {
    showPreview(project.title, '<p>You’re viewing the live example. Try the theme switch or filter the achievement cards.</p><a class="button outline" href="#home">Explore the homepage</a>');
    content.querySelector("a").onclick = () => dialog.close();
    return;
  }
  showPreview(project.title, '<small>Sample JavaScript demo · Changes last until this preview closes.</small>');
  switch (project.example) {
    case "calculator": calculator(); break;
    case "students": listDemo(false); break;
    case "tasks": listDemo(true); break;
    case "library": libraryDemo(); break;
    case "guess": guessingGame(); break;
    case "board": ticTacToe(); break;
    default: content.textContent = "A live demo hasn’t been added yet.";
  }
}

function calculator() {
  content.insertAdjacentHTML("beforeend", '<output>0</output><div class="pad calc"></div>');
  const screen = content.querySelector("output");
  let first = 0;
  let operator = "";
  let fresh = true;
  for (const key of ["7","8","9","÷","4","5","6","×","1","2","3","−","C","0","=","+"]) {
    const button = document.createElement("button");
    button.textContent = key;
    button.onclick = () => {
      if (key === "C") {
        operator = "";
        screen.value = "0";
        fresh = true;
      } else if ("0123456789".includes(key)) {
        if (fresh || screen.value === "0") screen.value = key;
        else if (screen.value.length < 12) screen.value += key;
        fresh = false;
      } else {
        let number = Number(screen.value);
        if (!Number.isFinite(number)) return;
        if (operator && !fresh) {
          if (operator === "+") number = first + number;
          if (operator === "−") number = first - number;
          if (operator === "×") number = first * number;
          if (operator === "÷") number = first / number;
          screen.value = Number.isFinite(number) ? Number(number.toPrecision(12)) : "Cannot divide by zero";
        }
        first = number;
        operator = key === "=" ? "" : key;
        fresh = true;
      }
    };
    content.querySelector(".pad").append(button);
  }
}

// Both list demos share the same add/remove behavior.
function listDemo(tasks) {
  const label = tasks ? "Task" : "Student name";
  content.insertAdjacentHTML("beforeend", `
    <form class="demo-row"><input required maxlength="50" aria-label="${label}" placeholder="${label}">
    <button class="button primary">Add</button></form>`);
  const input = content.querySelector("input");
  content.querySelector("form").onsubmit = event => {
    event.preventDefault();
    if (!input.value.trim()) return;
    const row = document.createElement("div");
    row.className = "demo-row";
    row.innerHTML = (tasks ? '<input type="checkbox" aria-label="Task complete">' : "") +
      '<span></span><button class="button outline">Remove</button>';
    row.querySelector("span").textContent = input.value.trim();
    row.querySelector("button").onclick = () => row.remove();
    content.append(row);
    input.value = "";
    input.focus();
  };
}

function libraryDemo() {
  for (const title of ["Introduction to Python", "Database Basics", "Web Design"]) {
    const row = document.createElement("div");
    row.className = "demo-row";
    row.innerHTML = `<span>${title}</span><button class="button outline">Borrow</button>`;
    const button = row.querySelector("button");
    button.onclick = () => {
      button.textContent = button.textContent === "Borrow" ? "Return" : "Borrow";
    };
    content.append(row);
  }
}

function guessingGame() {
  content.insertAdjacentHTML("beforeend", `
    <form class="demo-row"><input type="number" required min="1" max="100" placeholder="1 to 100" aria-label="Guess a number from 1 to 100">
    <button class="button primary">Guess</button></form>
    <output>Guess a number between 1 and 100.</output>`);
  const input = content.querySelector("input");
  const result = content.querySelector("output");
  let secret = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;
  content.querySelector("form").onsubmit = event => {
    event.preventDefault();
    attempts++;
    const guess = Number(input.value);
    if (guess === secret) {
      result.value = `Correct! Attempts: ${attempts}. Try a new number.`;
      secret = Math.floor(Math.random() * 100) + 1;
      attempts = 0;
    } else {
      result.value = guess < secret ? "Try higher." : "Try lower.";
    }
    input.select();
  };
}

function ticTacToe() {
  content.insertAdjacentHTML("beforeend", '<output>X to play</output><div class="pad"></div><button class="button outline">Restart</button>');
  const result = content.querySelector("output");
  const grid = content.querySelector(".pad");
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const board = Array(9).fill("");
  let turn = "X";
  let finished = false;
  for (let i = 0; i < 9; i++) {
    const square = document.createElement("button");
    square.setAttribute("aria-label", "Square " + (i + 1));
    square.onclick = () => {
      if (finished || board[i]) return;
      board[i] = turn;
      square.textContent = turn;
      square.setAttribute("aria-label", "Square " + (i + 1) + ", " + turn);
      if (lines.some(line => line.every(index => board[index] === turn))) {
        result.value = turn + " wins!";
        finished = true;
      } else if (!board.includes("")) {
        result.value = "Draw!";
        finished = true;
      } else {
        turn = turn === "X" ? "O" : "X";
        result.value = turn + " to play";
      }
    };
    grid.append(square);
  }
  content.querySelector(".outline").onclick = () => {
    content.replaceChildren(content.querySelector("small"));
    ticTacToe();
  };
}

menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
window.addEventListener("resize", () => setMenu(false));

// Mark the last section whose top has passed the reading line.
function markSection() {
  let current = links[0];
  for (const link of links) {
    if (get(link.hash).getBoundingClientRect().top <= 120) current = link;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = links[links.length - 1];
  }
  if (!current.hasAttribute("aria-current")) {
    links.forEach(link => link.removeAttribute("aria-current"));
    current.setAttribute("aria-current", "location");
  }
  get("#back").hidden = window.scrollY < 550;
}
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);

const theme = get("#theme");
function setTheme(light) {
  document.documentElement.classList.toggle("light", light);
  theme.querySelector("use").setAttribute("href", light ? "#moon" : "#sun");
  theme.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
}

// Some browsers disable local storage for local files. The toggle still works.
try {
  setTheme(localStorage.getItem("martin-theme") === "light");
} catch {
  setTheme(false);
}
theme.addEventListener("click", () => {
  const light = !document.documentElement.classList.contains("light");
  setTheme(light);
  try {
    localStorage.setItem("martin-theme", light ? "light" : "dark");
  } catch {
    // Keep the selected theme for this visit.
  }
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Type once so that the full designation stays readable.
  const role = get(".role span");
  const title = role.textContent;
  let count = 0;
  role.textContent = "";
  const timer = setInterval(() => {
    count++;
    role.textContent = title.slice(0, count);
    if (count === title.length) clearInterval(timer);
  }, 55);
}

/* Shared card and preview helpers.
   Only the lists written in this file are used as HTML. User input uses textContent. */
function icon(id) {
  return `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
}

function tags(items) {
  return '<div class="tags">' + items.map(item => `<span>${item}</span>`).join("") + '</div>';
}

function sampleLabel(item, label = "Sample") {
  return item.sample ? `<span class="label">${label}</span>` : "";
}

function externalLink(url, text) {
  return `<a class="button outline" href="${url}" target="_blank" rel="noopener">${text}</a>`;
}

const dialog = get("#preview");
const content = get("#preview-content");

function showPreview(title, html) {
  get("#preview-title").textContent = title;
  content.innerHTML = html;
  dialog.showModal();
}
get("#dismiss").onclick = () => dialog.close();
dialog.addEventListener("click", event => {
  if (event.target === dialog && !dialog.matches(":hover")) dialog.close();
});

get("#skill-list").innerHTML = skillGroups.filter(group => group.topics.length).map(group => `
  <article class="card">
    <h3>${icon(group.icon)}${group.title}</h3>
    ${tags(group.topics)}
  </article>`).join("");

/* Achievements and proof */
const filters = get("#filters");
const categories = ["All", ...new Set(achievements.map(item => item.category))];
for (const category of categories) {
  const button = document.createElement("button");
  button.textContent = category;
  button.setAttribute("aria-pressed", category === "All");
  button.onclick = () => {
    for (const choice of filters.children) {
      choice.setAttribute("aria-pressed", choice === button);
    }
    for (const card of get("#achievement-list").children) {
      card.hidden = category !== "All" && card.dataset.category !== category;
    }
  };
  filters.append(button);
}

for (const item of achievements) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.category = item.category;
  card.innerHTML = `
    <div class="meta">${icon(item.icon)} ${item.category} ${sampleLabel(item)}</div>
    <h3>${item.title}</h3>
    <p>${item.description}</p>
    <small>Academic year · ${item.date || "To be added"}</small>
    ${item.image ? `<button class="proof" aria-label="View proof for ${item.title}"><img src="${item.image}" alt="Proof of ${item.title}"></button>`
                : `<div class="proof">${icon("award")} Proof placeholder</div>`}
    ${item.link ? externalLink(item.link, "View record") : ""}`;
  if (item.image) {
    card.querySelector("button").onclick = () => showPreview(item.title, `<img src="${item.image}" alt="Proof of ${item.title}">`);
  }
  get("#achievement-list").append(card);
}

for (const cert of certificates) {
  const card = document.createElement("article");
  card.className = "card";
  const details = `<p>Issuer · ${cert.issuer || "To be added"}<br>Completed · ${cert.date || "Date to be added"}</p>`;
  card.innerHTML = `
    <div class="meta">${icon("award")}${sampleLabel(cert)}</div>
    <h3>${cert.title}</h3>
    ${details}
    <button class="button outline">View Certificate</button>`;
  card.querySelector("button").onclick = () => {
    const preview = cert.image ? `<img src="${cert.image}" alt="${cert.title} certificate">`
      : `<div class="paper">${cert.sample ? "Sample certificate placeholder" : "Preview unavailable"}
         ${icon("award")}<strong>${cert.title}</strong></div>`;
    showPreview(cert.title, preview + details + (cert.link ? externalLink(cert.link, "View credential") : ""));
  };
  get("#certificate-list").append(card);
}

get("#activity-list").innerHTML = activities.map(item => `
  <li>
    <small>${item.sample ? "Sample · " : ""}${item.date || "Date to be added"}</small>
    <strong>${item.title}</strong>
    <p>${item.description}</p>
  </li>`).join("");

/* Project cards. A repository is never implied when its URL is missing. */
for (const project of projects) {
  const card = document.createElement("article");
  card.className = "card";
  const image = project.image ? `<img src="${project.image}" alt="${project.title} preview">`
                              : '<b aria-hidden="true"></b>';
  const github = icon("github") + "GitHub";
  card.innerHTML = `
    <div class="art">${image}</div>
    <div>${sampleLabel(project, "Project idea")}</div>
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    ${tags(project.tech)}
    <div class="actions">
      ${project.repo ? externalLink(project.repo, github) : `<button class="button repo">${github}</button>`}
      ${project.demo ? externalLink(project.demo, "Live Demo") : '<button class="button outline demo">Live Demo</button>'}
    </div>`;
  // Treat the code symbol as text so the browser displays the angle brackets.
  if (!project.image) card.querySelector(".art b").textContent = project.mark;
  if (!project.repo) {
    card.querySelector(".repo").onclick = () => showPreview(project.title,
      '<p>No repository is linked for this project yet.</p>' +
      externalLink(get(".socials a").href, "Visit Martin’s GitHub profile"));
  }
  if (!project.demo) card.querySelector(".demo").onclick = () => openDemo(project);
  get("#project-list").append(card);
}
markSection();

// Reveal once. Content remains visible when IntersectionObserver is unavailable.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("waiting");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "80px" });
  document.querySelectorAll(".reveal").forEach(section => {
    if (section.getBoundingClientRect().top > window.innerHeight) section.classList.add("waiting");
    observer.observe(section);
  });
}
