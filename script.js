const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

const skills = {
  "Programming and development": ["Java","Python","JavaScript","SQL","Spring Boot","REST APIs","Node.js","React.js","HTML","CSS","MySQL","MongoDB"],
  "Testing and troubleshooting": ["Unit testing","Integration testing","Acceptance testing","Selenium WebDriver","TestNG","Automation testing","Test code refactoring","Debugging","Troubleshooting"],
  "Design and security": ["Requirements analysis","Technical design documentation","User documentation","Secure coding","User privacy","Authentication","UX"],
  "Practices and collaboration": ["SDLC","Agile","Code reviews","Git/GitHub","OOP","DSA","DBMS","Operating systems","Cross-functional collaboration","Communication"]
};
function drawSkills(q = "") {
  q = q.toLowerCase().trim();
  const html = Object.entries(skills).map(([group, list]) => {
    const hits = group.toLowerCase().includes(q) ? list : list.filter(s => s.toLowerCase().includes(q));
    return hits.length ? `<div><h3>${group}</h3>${hits.map(s => `<span class="chip">${s}</span>`).join("")}</div>` : "";
  }).join("");
  $("#skillList").innerHTML = html;
  $("#noSkill").hidden = !!html;
}
drawSkills();
$("#skillSearch").oninput = e => drawSkills(e.target.value);

const projects = [
  {name:"Employee Management System", tech:["Java","REST APIs","Node.js","MongoDB","React.js"],
   short:"A full stack app for creating, reading, updating and deleting employee records.",
   points:["Coded CRUD features and REST APIs using Java OOP concepts.","Ran unit and automation tests and debugged issues.","Documented code, API usage and results on GitHub."]},
  {name:"AI CRM Assistant for Healthcare Professionals", tech:["Python","REST APIs","React.js","MySQL"],
   short:"A CRM with Python APIs, a React interface and a MySQL database.",
   points:["Built REST endpoints, the React interface and MySQL tables with join queries.","Wrote unit tests for assigned modules and recorded results.","Used Git/GitHub and followed Agile practices."]},
  {name:"Heart Disease Prediction System", tech:["Python","Machine Learning","SQL"],
   short:"Reads patient data from SQL and applies machine learning to predict heart disease.",
   points:["Coded the Python application and database reading.","Validated model outputs against expected results.","Documented steps so others can reproduce them."]}
];
function drawProjects(filter) {
  $("#projectList").innerHTML = projects.map((p, i) => filter === "All" || p.tech.includes(filter) ?
    `<article class="project"><h3>${p.name}</h3><button data-project="${i}">View details</button><div><p>${p.short}</p>${p.tech.map(t => `<span class="chip">${t}</span>`).join("")}</div></article>` : "").join("");
}
["All","Java","Python","React.js","SQL","MySQL"].forEach((f, i) => {
  const b = document.createElement("button");
  b.textContent = f; b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => { $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b)); drawProjects(f); };
  $("#filters").append(b);
});
drawProjects("All");
$("#projectList").onclick = e => {
  const p = projects[e.target.dataset.project];
  if (!p) return;
  $("#modalBody").innerHTML = `<h3>${p.name}</h3><ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul>`;
  $("#modal").showModal();
};
$("[data-close]").onclick = () => $("#modal").close();

const checks = ["writes Java, Python and JavaScript","runs unit and integration tests","follows secure coding practices","completed a software engineering internship","documents code and results","graduated with a B.Tech in 2026"];
$("#run").onclick = () => {
  const btn = $("#run"); btn.disabled = true; $("#tests").innerHTML = ""; $("#result").textContent = "Running…";
  checks.forEach((c, i) => setTimeout(() => {
    $("#tests").insertAdjacentHTML("beforeend", `<li><b>✓</b>${c}</li>`);
    if (i === checks.length - 1) { $("#result").textContent = `All ${checks.length} checks passed. Ready to join your team.`; btn.disabled = false; btn.textContent = "Run again"; }
  }, 350 * (i + 1)));
};

const toast = msg => { $("#toast").textContent = msg; $("#toast").classList.add("show"); setTimeout(() => $("#toast").classList.remove("show"), 2000); };
$("#copy").onclick = () => navigator.clipboard.writeText("syedahmedshan8@gmail.com").then(() => toast("Email copied"), () => toast("Copy failed. Select the address instead."));
$("#form").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  location.href = `mailto:syedahmedshan8@gmail.com?subject=${encodeURIComponent("Portfolio message from " + d.get("name"))}&body=${encodeURIComponent(d.get("message"))}`;
};

$("#menuBtn").onclick = () => $("#menuBtn").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max ? scrollY / max * 100 : 0) + "%";
  let current = "";
  $$("section[id]").forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 3) current = s.id; });
  $$("#nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
});

const sections = ["About","Skills","Experience","Projects","Terminal","Contact"];
function drawCmd(q = "") {
  $("#cmdList").innerHTML = sections.filter(s => s.toLowerCase().includes(q.toLowerCase())).map(s => `<button>${s}</button>`).join("");
}
function openPalette() { if ($("#palette").open) return; $("#cmd").value = ""; drawCmd(); $("#palette").showModal(); }
const go = name => { $("#palette").close(); location.hash = ""; location.hash = name.toLowerCase(); };
$("#cmdBtn").onclick = openPalette;
$("#cmd").oninput = e => drawCmd(e.target.value);
$("#cmd").onkeydown = e => { const first = $("#cmdList button"); if (e.key === "Enter" && first) { e.preventDefault(); go(first.textContent); } };
$("#cmdList").onclick = e => { if (e.target.tagName === "BUTTON") go(e.target.textContent); };
$("#palette").onclick = e => { if (e.target === $("#palette")) $("#palette").close(); };
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); } });
$$(".tile").forEach(t => t.addEventListener("pointermove", e => {
  const r = t.getBoundingClientRect();
  t.style.setProperty("--x", e.clientX - r.left + "px");
  t.style.setProperty("--y", e.clientY - r.top + "px");
}));
$("#vcard").onclick = () => {
  const card = ["BEGIN:VCARD","VERSION:3.0","N:Nawaz;Syed Ahmed;;;","FN:Syed Ahmed Nawaz","TEL:+918019262003","EMAIL:syedahmedshan8@gmail.com","URL:https://github.com/Syed-Ahmed-shan","END:VCARD"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([card], {type:"text/vcard"}));
  a.download = "Syed_Ahmed_Nawaz.vcf"; a.click();
  URL.revokeObjectURL(a.href);
};
