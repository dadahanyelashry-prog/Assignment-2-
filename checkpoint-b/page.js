import { items } from "./items.js";

// Draw the given items into #list, replacing what was there.
export function renderItems(list) {
  const ul = document.querySelector("#list");
  ul.innerHTML = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.classList.add("row");
    li.textContent = `${item.name} - ${item.price} EGP`;
    ul.append(li);
  }
}

// Only the items over 100 EGP.
export function matching() {
  return items.filter((item) => item.price > 100);
}

// Show everything, then narrow the list when the button is clicked.
export function start() {
  renderItems(items);

  document.querySelector("#narrow").addEventListener("click", () => {
    renderItems(matching());
  });
}