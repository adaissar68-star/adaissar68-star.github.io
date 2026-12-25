const away = () => {
  document.getElementById("away").hidden = false;
  document.getElementById("lead").hidden = true;
};
// Only forward to an https address.
if (typeof SITE_URL === "string" && SITE_URL.startsWith("https://")) {
  // Links in emails arrive as #/path: go straight to that page on the current address.
  const path = location.hash.slice(1);
  if (path.startsWith("/")) location.replace(SITE_URL + path);
  for (const link of document.querySelectorAll("a[data-path]")) {
    link.href = SITE_URL + link.dataset.path;
    link.rel = "noreferrer";
  }
  // The site runs on one computer that is sometimes off. A small picture from it tells whether it answers.
  const probe = new Image();
  probe.onerror = away;
  probe.src = SITE_URL + "/static/icons/ada-192.png?" + Date.now();
} else {
  away();
}
