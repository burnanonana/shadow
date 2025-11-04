const helpBtn = document.getElementById("help");

helpBtn.addEventListener("touchstart", () => {
  window.location.href = "help.html";
});

const startBtn = document.getElementById("gostart");

startBtn.addEventListener("touchstart", () => {
  window.location.href = "game.html";
});