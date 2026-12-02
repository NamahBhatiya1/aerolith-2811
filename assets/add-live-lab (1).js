// Run from your project folder (the one with problem.html, science.html, ...):
//   node add-live-lab.js
// It adds a "Live lab" link to the menu and a "Live lab" button to the footer
// of every page except index.html and aerolith-lab.html. Safe to run twice.
const fs = require('fs');
const skip = new Set(['index.html', 'aerolith-lab.html']);
const navLink = '<li><a href="aerolith-lab.html">Live lab</a></li>';
const footBtn = '<a class="btn" href="aerolith-lab.html">Live lab</a>';
const footTeam = '<a class="btn" href="team.html">Meet the team</a>';

for (const f of fs.readdirSync('.').filter(n => n.endsWith('.html') && !skip.has(n))) {
  let s = fs.readFileSync(f, 'utf8');
  if (s.includes('aerolith-lab.html')) { console.log('skipped (already has it): ' + f); continue; }
  let nav = false, foot = false;
  s = s.replace(/<li>\s*<a[^>]*href="team\.html"[^>]*>\s*Team\s*<\/a>\s*<\/li>/, m => { nav = true; return navLink + '\n      ' + m; });
  const i = s.lastIndexOf(footTeam);
  if (i > -1) { s = s.slice(0, i) + footBtn + s.slice(i); foot = true; }
  if (nav || foot) fs.writeFileSync(f, s);
  console.log(f + ': menu ' + (nav ? 'added' : 'NOT FOUND, add by hand') + ', footer ' + (foot ? 'added' : 'NOT FOUND, add by hand'));
}
