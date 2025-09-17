document.getElementById("playBtn").addEventListener("click", () => {
  window.location.href = "play.html";
});

document.getElementById("scoreboardBtn").addEventListener("click", () => {
  window.location.href = "scoreboard.html";
});

document.getElementById("exitBtn").addEventListener("click", () => {
  if (confirm("Are you sure you want to exit?")) {
    window.close(); // only works if tab opened by JS
  }
});
