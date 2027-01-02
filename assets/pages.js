// Preserve links printed or shared before the sections moved to their own pages.
const movedSections = {
  "/champion-of-thorns/": ["champion-of-thorns", "book-title", "publication-announcement",
    "champion-of-thorns-hardcover", "champion-of-thorns-paperback", "early-reader-praise", "praise-title"],
  "/shop/": ["shop", "shop-title", "signed-hardcover", "signed-title", "retail-title"],
  "/join/": ["reader-signups", "signups-title", "arc-signup-title", "street-team-title"],
  "/averen/": ["averen", "guide-title", "guide-realm", "guide-courts", "guide-trials", "guide-claiming",
    "tab-realm", "tab-courts", "tab-trials", "tab-claiming", "realm-title", "courts-title", "trials-title", "claiming-title"],
  "/about/": ["about", "author-title"],
};

function followSection() {
  const id = location.hash.slice(1);
  if (!id) return;
  const current = location.pathname.replace(/index\.html$/, "");
  const entry = Object.entries(movedSections).find(([, ids]) => ids.includes(id));
  if (entry && (current === "/" || (current === "/reviews/" && entry[0] === "/join/"))) {
    const [path, ids] = entry;
    let anchor = id === ids[0] ? "" : location.hash;
    if (path === "/averen/" && /^(tab-|.*-title$)/.test(id) && id !== "guide-title") {
      anchor = "#guide-" + id.replace(/^tab-|-title$/g, "");
    }
    location.replace(path + location.search + anchor);
    return;
  }
  const details = document.getElementById(id)?.closest("details");
  if (details) {
    details.open = true;
    document.getElementById(id).scrollIntoView();
  }
}

followSection();
window.addEventListener("hashchange", followSection);

// Keep navigation visible when JavaScript is unavailable.
const toggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("main-nav");
const compact = window.matchMedia("(max-width: 68rem)");

function setMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute("aria-expanded", String(open));
  navigation.hidden = compact.matches && !open;
}

setMenu(false);
compact.addEventListener("change", () => setMenu(false));
toggle.addEventListener("click", () => setMenu(navigation.hidden));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && compact.matches && !navigation.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
