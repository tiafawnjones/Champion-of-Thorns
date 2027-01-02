const tabList = document.querySelector(".guide-index");
const tabs = Array.from(tabList.querySelectorAll("a"));
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

function selectEntry(index) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}

function selectLinkedEntry() {
  const index = tabs.findIndex(tab => tab.hash === window.location.hash);
  if (index !== -1) selectEntry(index);
}

function visitEntry(index) {
  selectEntry(index);
  history.replaceState(null, "", tabs[index].hash);
}

tabList.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tab.id);
  panel.tabIndex = 0;

  tab.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visitEntry(index);
  });

  tab.addEventListener("keydown", event => {
    const destination = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      " ": index,
    }[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    tabs[destination].focus();
    visitEntry(destination);
  });
});

selectEntry(0);
selectLinkedEntry();
window.addEventListener("hashchange", selectLinkedEntry);

// A tap or key press keeps the light on after the preview ends.
const mark = document.querySelector(".claiming-mark");
if (mark) {
  const cue = mark.querySelector("span");
  mark.addEventListener("click", () => {
    const lit = mark.getAttribute("aria-pressed") !== "true";
    mark.setAttribute("aria-pressed", String(lit));
    cue.textContent = lit ? "Let the mark rest" : "Awaken the mark";
    mark.classList.toggle("resting", !lit);
  });
  const resetPreview = () => mark.classList.remove("resting");
  mark.addEventListener("pointerenter", resetPreview);
  mark.addEventListener("focus", resetPreview);
}
