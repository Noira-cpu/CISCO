const list = projects.map(p => `• ${p.name} (${p.tech.join(", ")}): ${p.short}`).join("\n");
const facts = {
  about: [/about|who|yourself|introduce|summary|syed/, "Syed Ahmed Nawaz is a fresher and 2026 B.Tech graduate in AI & Data Science, with internship experience at Adept AI Solution Ltd. He focuses on coding, testing, debugging and secure coding."],
  skills: [/skill|stack|tech|language|java|python|javascript|react|sql|node|spring|mongo/, Object.entries(skills).map(([g, l]) => `${g}: ${l.join(", ")}`).join("\n")],
  experience: [/experience|intern|work|company|adept/, "Software Engineer Intern at Adept AI Solution Ltd (remote, UK), Jan–Apr 2026. He coded in Python and JavaScript, ran unit and integration tests, helped debug, followed secure coding guidelines and wrote documentation."],
  projects: [/project|built|portfolio|crm|heart|employee/, list],
  testing: [/test|debug|quality|selenium|testng/, "Unit, integration, acceptance and automation testing (Selenium WebDriver, TestNG), test code refactoring, debugging and troubleshooting."],
  security: [/secur|privacy|auth/, "He applies secure coding practices, user privacy principles and authentication."],
  education: [/educat|degree|college|study|school|b\.?tech/, "B.Tech in AI & Data Science, Viswam Engineering College (2022–2026)\nIntermediate MPC, Bharathi Junior College (2020–2022)\nSSC, Indian Public School (2019–2020)"],
  certifications: [/certif|course|nptel|ibm|mern/, "IBM Cloud Fundamentals, NPTEL Software Engineering, MERN Stack (AlgoPrep) and Java Automation Testing (QSpiders)."],
  leadership: [/lead|president|hackathon|team|agile/, "President of the AI & DS Student Association, where he led hackathons and workshops. He works with Agile practices and code reviews."],
  contact: [/contact|email|phone|reach|hire|linkedin|github/, "Email: syedahmedshan8@gmail.com\nPhone: +91 8019262003\nLinkedIn and GitHub links are in the Contact section."]
};
function answer(q) {
  q = q.toLowerCase();
  const order = ["projects","certifications","education","contact","security","testing","experience","leadership","skills","about"];
  const key = order.find(k => facts[k][0].test(q));
  return key ? facts[key][1] : "I only know what’s on Syed’s resume. Try skills, projects, experience, education or contact, or email syedahmedshan8@gmail.com.";
}

function say(text, who) {
  const d = document.createElement("div");
  d.className = "msg " + who; d.textContent = text;
  $("#log").append(d); $("#log").scrollTop = $("#log").scrollHeight;
}
function ask(q) {
  say(q, "me");
  setTimeout(() => {
    const a = answer(q); say(a, "bot");
    if ($("#voice").getAttribute("aria-pressed") === "true" && window.speechSynthesis) { speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(a)); }
  }, 300);
}
["About Syed","Skills","Projects","Experience","Contact"].forEach(t => {
  const b = document.createElement("button"); b.textContent = t; b.onclick = () => ask(t); $("#suggest").append(b);
});
$("#chatOpen").onclick = () => { $("#chat").hidden = false; if (!$("#log").children.length) say("Hi! Ask me anything about Syed’s background.", "bot"); $("#q").focus(); };
const closeChat = () => { $("#chat").hidden = true; window.speechSynthesis?.cancel(); $("#chatOpen").focus(); };
$("#chatClose").onclick = closeChat;
$("#chat").onkeydown = e => { if (e.key === "Escape") closeChat(); };
$("#voice").onclick = e => { const on = e.target.getAttribute("aria-pressed") !== "true"; e.target.setAttribute("aria-pressed", on); if (!on) window.speechSynthesis?.cancel(); };
$("#ask").onsubmit = e => { e.preventDefault(); const q = $("#q").value.trim(); if (q) ask(q); $("#q").value = ""; };

const commands = {
  help: () => "about  skills  projects  experience  education  certifications  leadership  contact\ntest  resume  json  clear",
  test: () => checks.map(c => "PASS  " + c).join("\n"),
  resume: () => { const a = document.createElement("a"); a.href = "assets/Syed_Ahmed_Nawaz_Resume.docx"; a.download = ""; a.click(); return "Downloading resume…"; },
  json: () => JSON.stringify({ name: "Syed Ahmed Nawaz", status: "Fresher, 2026 graduate", skills, projects }, null, 2)
};
["about","skills","projects","experience","education","certifications","leadership","contact"].forEach(k => commands[k] = () => facts[k][1]);
const past = []; let at = 0;
$("#term").onkeydown = e => {
  const input = e.target, v = input.value.trim().toLowerCase();
  if (e.key === "Enter" && v) {
    past.push(v); at = past.length;
    if (v === "clear") $("#out").textContent = "";
    else $("#out").textContent += `$ ${v}\n${Object.hasOwn(commands, v) ? commands[v]() : "Command not found. Type help."}\n\n`;
    input.value = ""; $("#out").scrollTop = $("#out").scrollHeight;
  } else if (e.key === "Tab" && v) {
    const hit = [...Object.keys(commands), "clear"].find(c => c.startsWith(v));
    if (hit && hit !== v) { e.preventDefault(); input.value = hit; }
  } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault(); at = Math.max(0, Math.min(past.length, at + (e.key === "ArrowUp" ? -1 : 1))); input.value = past[at] || "";
  }
};
