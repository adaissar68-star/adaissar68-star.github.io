const away = () => {
  document.getElementById("away").hidden = false;
  document.getElementById("lead").hidden = true;
};
const start = async () => {
  // The address changes whenever the site restarts, so never use a stored copy of it.
  const text = await (await fetch("link.js", { cache: "no-store" })).text();
  // Only forward to an https address.
  const site = text.match(/"(https:\/\/[A-Za-z0-9.-]+)\/?"/)?.[1];
  if (!site) return away();
  // Links in emails arrive as #/path: go straight to that page on the current address.
  const path = location.hash.slice(1);
  if (path.startsWith("/")) location.replace(site + path);
  for (const link of document.querySelectorAll("a[data-path]")) {
    link.href = site + link.dataset.path;
    link.rel = "noreferrer";
  }
  // The site runs on one computer that is sometimes off. A small picture from it tells whether it answers.
  const probe = new Image();
  probe.onerror = away;
  probe.src = site + "/static/icons/ada-192.png?" + Date.now();
};
start().catch(away);
