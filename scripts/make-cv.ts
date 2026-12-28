// Makes two PDFs: a public one for the website, and one with a phone number
// (from CV_PHONE in .env.local) for sending straight to employers.
import { chromium } from "@playwright/test";
import { certifications, coursework, education, jobs, me, otherJobs, projects, skills, summary } from "../src/data.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");
const a = (url: string) => `<a href="${url}">${short(url)}</a>`;
const row = (left: string, right: string) => `<div class="row"><span>${left}</span><span class="date">${esc(right)}</span></div>`;

const html = (phone?: string) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${me.name} CV</title><style>
  @page { size: A4; margin: 12mm 15mm; }
  body { font: 10pt/1.38 Calibri, Arial, sans-serif; color: #1a1a1a; margin: 0; }
  h1 { font-size: 22pt; margin: 0; line-height: 1.1; }
  h2 { font-size: 12.5pt; color: #1a1a1a; margin: 9pt 0 4pt; padding-bottom: 2pt; border-bottom: 2px solid #1e2b8f; break-after: avoid; }
  p, ul { margin: 0; } ul { padding-left: 14pt; } li { margin: 1.5pt 0; }
  a { color: #1a1a1a; text-decoration: none; }
  .new-page { break-before: page; margin-top: 0; }
  .role { font-size: 12.5pt; font-weight: 600; margin: 2pt 0 4pt; }
  .item { margin-bottom: 5pt; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12pt; } .date { white-space: nowrap; color: #555; }
</style></head><body>
<h1>${me.name}</h1><p class="role">${me.role}</p>
<p>${me.location}, open to remote | ${me.email}${phone ? ` | ${esc(phone)}` : ""}<br>${a(me.website)} | ${a(me.linkedin)} | ${a(me.github)}</p>
<h2>Summary</h2><p>${esc(summary)}</p>
<h2>Skills</h2>${skills.map(([g, l]) => `<p><b>${g}:</b> ${esc(l)}</p>`).join("")}
<h2>Experience</h2>${jobs.map((j) => `<div class="item">${row(`<b>${esc(j.title)}</b>, ${esc(j.company)}`, j.dates)}<ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
<div class="item"><b>Other roles</b>${otherJobs.map(([t, d]) => row(esc(t), d)).join("")}</div>
<h2 class="new-page">Projects</h2>${projects.map((p) => `<div class="item"><b>${p.name}</b>${p.team ? ` (${p.team.toLowerCase()})` : ""} | ${esc(p.stack.join(", "))}<br>${esc(p.cv)}<br>${[p.live, p.code].filter((u) => u !== undefined).map(a).join(" | ")}</div>`).join("")}
<h2>Education</h2>${education.map(([t, d]) => row(`<b>${esc(t)}</b>`, d)).join("")}<p>BYU-Idaho coursework: ${esc(coursework)}</p>
<h2>Certifications</h2><ul>${certifications.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
</body></html>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
async function save(path: string, phone?: string) {
  await page.setContent(html(phone));
  await page.pdf({ path, preferCSSPageSize: true, tagged: true });
  console.log("Saved", path);
}
await save("public/Emmanuel-Nduka-Eze-CV.pdf");
if (process.env.CV_PHONE) await save("private/Emmanuel-Nduka-Eze-CV.pdf", process.env.CV_PHONE);
else console.log("Set CV_PHONE in .env.local to also make the version with a phone number.");
await browser.close();
