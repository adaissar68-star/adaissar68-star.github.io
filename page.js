// Only forward to an https address.
if (typeof SITE_URL === "string" && SITE_URL.startsWith("https://")) {
  // Links in emails arrive as #/path: go straight to that page on the current address.
  const path = location.hash.slice(1);
  if (path.startsWith("/")) location.replace(SITE_URL + path);
  const enter = document.getElementById("enter");
  enter.href = SITE_URL;
  enter.hidden = false;
  document.getElementById("away").hidden = true;
}
