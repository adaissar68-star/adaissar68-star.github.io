// Only forward to an https address.
if (typeof SITE_URL === "string" && SITE_URL.startsWith("https://")) {
  const enter = document.getElementById("enter");
  enter.href = SITE_URL;
  enter.hidden = false;
  document.getElementById("away").hidden = true;
}
