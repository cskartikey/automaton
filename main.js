const dotCount = 1000;
let isDragging = false;

function initGrid() {
  const dotContainer = document.getElementById("container-of-dots");
  dotContainer.append();
  for (let i = 0; i < dotCount; i++) {
    const element = document.createElement("div");
    // element.textContent = i+1;
    element.classList = "the-dot";
    dotContainer.append(element);
  }
}

function paintIfDot(e) {
  const el = e.target;
  if (el.classList.contains("the-dot")) {
    el.classList.add("clicked");
  }
}

initGrid();
document.addEventListener("mousedown", (e) => {
  isDragging = true;
  paintIfDot(e);
});
document.addEventListener("mousemove", (e) => {
  if (isDragging) paintIfDot(e);
});
document.addEventListener("mouseup", () => (isDragging = false));
