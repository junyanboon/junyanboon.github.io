// Old address junyanboon.github.io/day-hub/... now lives at junyan.danceannex.ca (sign-in needed).
// Keeps the page name, drops an old pairing code (#pair=...).
(function () {
  var p = location.pathname.replace(/^\/day-hub(\/|$)/, "/").replace(/^\/still(\/|$)/, "/");
  if (p === "/index.html") p = "/";
  var h = /pair=/.test(location.hash) ? "" : location.hash;
  location.replace("https://junyan.danceannex.ca" + p + location.search + h);
})();
