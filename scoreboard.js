document.addEventListener("DOMContentLoaded", () => {
  let scores = JSON.parse(localStorage.getItem("snakeScores")) || [];
  const scoreList = document.getElementById("scoreList");

  if (scores.length === 0) {
    scoreList.innerHTML = "<li>No scores yet!</li>";
  } else {
    scores.forEach((entry, index) => {
      let li = document.createElement("li");
      li.innerHTML = `<span>${index + 1}. ${entry.name}</span> <span>${entry.score}</span>`;
      scoreList.appendChild(li);
    });
  }
});
