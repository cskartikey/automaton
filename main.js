const COLS = 50;
const ROWS = 10;

let isDragging = false;

function initGrid() {
  const dotContainer = document.getElementById("container-of-dots");
  for (let i = 0; i < COLS * ROWS; i++) {
    const element = document.createElement("div");
    element.classList.add("the-dot");
    dotContainer.appendChild(element);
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


// born
// live == 3
// // dies
// neighbour < 2 or neighbour > 3