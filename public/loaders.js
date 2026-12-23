const loadingElement = document.querySelector("#loading");

document.addEventListener("submit", () => {
  loadingElement.hidden = false;
});

window.addEventListener("pageshow", () => {
  loadingElement.hidden = true;
});
