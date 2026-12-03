/**
 * Virexon Sphere — "Built & maintained by" footer badge
 * ---------------------------------------------------------
 * Host this ONE file somewhere stable (see notes below), then drop
 * the two-line snippet at the bottom of this file into any page's
 * footer — the cooperative dashboard, a client website, anything.
 *
 * When you move from a free subdomain to your real domain, you
 * change ONE line below (HOMEPAGE_URL) and every page that loads
 * this script updates instantly. You never touch the client pages.
 */
(function () {
  // ---- THE ONLY LINE YOU'LL EVER NEED TO EDIT -------------------
  var HOMEPAGE_URL = "https://veridiansystems.netlify.app";
  // -----------------------------------------------------------------

  var LABEL = "Built &amp; maintained by";
  var NAME = "Virexon Sphere";

  var el = document.createElement("div");
  el.setAttribute("data-veridian-badge", "");
  el.style.cssText =
    "font-family:'IBM Plex Mono',ui-monospace,monospace;" +
    "font-size:11px;letter-spacing:.04em;text-align:center;" +
    "padding:14px 0;opacity:.75;";
  el.innerHTML =
    LABEL +
    ' <a href="' +
    HOMEPAGE_URL +
    '" target="_blank" rel="noopener noreferrer" ' +
    'style="color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:3px;">' +
    NAME +
    "</a>";

  // Insert wherever the <script> tag was placed
  var here = document.currentScript;
  if (here && here.parentNode) {
    here.parentNode.insertBefore(el, here.nextSibling);
  } else {
    document.body.appendChild(el);
  }
})();

/**
 * USAGE — paste this at the bottom of any page's <body>, e.g. right
 * before </body> in the cooperative dashboard, the photographer
 * site, or any future client site:
 *
 *   <script src="https://clintongold.github.io/Veridian-badge/veridian-badge.js"></script>
 *
 * That's the whole integration. No per-page editing, ever again.
 */
