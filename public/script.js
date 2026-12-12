document.getElementById("bmi-form").addEventListener("submit", (e) => {
  const w = Number(document.getElementById("weight").value);
  const h = Number(document.getElementById("height").value);
  if (w <= 0 || h <= 0) {
    e.preventDefault(); // форманы жібермейді
    document.getElementById("error").textContent = "Enter positive numbers!";
  }
});