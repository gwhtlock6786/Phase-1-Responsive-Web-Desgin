const startButton = document.getElementById("start-button");
const stopButton = document.getElementById("stop-button");
const spinner = document.getElementById("spinner");
const spinnerText = document.getElementById("loading-text");

startButton.addEventListener("click", () => {
  spinner.style.display = "block";
  spinnerText.style.display = "block";
  stopButton.style.display = "block";
  startButton.style.display = "none";
});

stopButton.addEventListener("click", () => {
  spinner.style.display = "none";
  spinnerText.style.display = "none";
  stopButton.style.display = "none";
  startButton.style.display = "block";
});
