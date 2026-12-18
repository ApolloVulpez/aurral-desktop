const { ipcRenderer } = require("electron");

window.addEventListener("DOMContentLoaded", () => {
  const back = document.getElementById("back");
  const forward = document.getElementById("forward");
  const changelog = document.getElementById("changelog");
  const update = document.getElementById("update");
  const settings = document.getElementById("settings");

  function togglePopup(button) {
    const { right } = button.getBoundingClientRect();
    ipcRenderer.send("aurral:toggle-caption-popup", button.id, { x: right, alignLeft: false });
  }

  if (process.platform === "darwin") document.body.classList.add("mac");

  back.addEventListener("click", () => ipcRenderer.send("aurral:navigate-history", "back"));
  forward.addEventListener("click", () => ipcRenderer.send("aurral:navigate-history", "forward"));
  update.addEventListener("click", () => ipcRenderer.send("aurral:check-for-update"));
  changelog.addEventListener("click", () => togglePopup(changelog));
  settings.addEventListener("click", () => togglePopup(settings));
  ipcRenderer.on("aurral:settings-shortcut", () => togglePopup(settings));
  ipcRenderer.on("aurral:caption-popup-visibility", (_event, popup) => {
    for (const button of [changelog, settings]) button.setAttribute("aria-expanded", String(button.id === popup));
  });
  const title = document.querySelector(".title");
  ipcRenderer.on("aurral:window-title", (_event, text) => {
    title.textContent = text;
    document.title = text;
  });
  ipcRenderer.on("aurral:fullscreen", (_event, fullscreen) => {
    document.body.classList.toggle("fullscreen", fullscreen === true);
  });
  ipcRenderer.on("aurral:history-state", (_event, state) => {
    back.disabled = !state.back;
    forward.disabled = !state.forward;
  });
  ipcRenderer.on("aurral:update-state", (_event, state) => {
    update.disabled = state.busy;
    update.classList.toggle("available", state.available);
    update.title = state.label;
    update.setAttribute("aria-label", state.label);
  });
});
