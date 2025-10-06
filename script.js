// Helper function: replaces content inside #out
function render(html) {
  document.getElementById("out").innerHTML = html;
}

/* -------------------------------
   Demo 1: Click (counter)
-------------------------------- */
let clickCount = 0;

document.getElementById("btnClick").addEventListener("click", () => {
  clickCount++;
  render(`<p>You clicked ${clickCount} times on the button.</p>`);
});

/* --------------------------------------
   Demo 2: Double-click (toggle highlight)
--------------------------------------- */
const dblCard = document.getElementById("dblCard");

dblCard.addEventListener("dblclick", () => {
  dblCard.classList.toggle("activated");
  const state = dblCard.classList.contains("activated") ? "ON" : "OFF";
  render(`<p>Double-click highlight is <strong>${state}</strong>.</p>`);
});

/* --------------------------------
   Demo 3: Keypress (show key/code)
--------------------------------- */
const kbKey = document.getElementById("kbKey");
const kbCode = document.getElementById("kbCode");

document.addEventListener("keydown", (e) => {
  kbKey.textContent = e.key === " " ? "(space)" : e.key;
  kbCode.textContent = e.code;
});

/* ----------------------------------------
   Demo 4: Show Time (12-hour format + day)
----------------------------------------- */

/* -------------------------
   Utility: Clear output
-------------------------- */
document.getElementById("btnClear").addEventListener("click", () => {
  render('<span class="text-secondary">Output cleared.</span>');
  clickCount = 0;
});

/* =================================================
   🔥 Event Listeners Challenge (Output Box Hover)
   - Tracks how many times user hovered over the output box
   - Changes color while hovered
================================================== */

const outputBox = document.getElementById("out");
let hoverCount = 0;

outputBox.addEventListener("mouseenter", () => {
  hoverCount++;
  outputBox.classList.add("hovering");
  render(
    `<p>You hovered over the output box <strong>${hoverCount}</strong> time${
      hoverCount === 1 ? "" : "s"
    }.</p>`
  );
});

outputBox.addEventListener("mouseleave", () => {
  outputBox.classList.remove("hovering");
  render("<p>You left the output box area.</p>");
});
