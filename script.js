let score = 0;
const scoreDisplay = document.getElementById('score');
const clickBtn = document.getElementById('clickBtn');

clickBtn.addEventListener('click', () => {
  score++;
  scoreDisplay.textContent = score;

  // تغيير لون الخلفية عشوائيًا كل ضغط
  const r = Math.floor(Math.random()*256);
  const g = Math.floor(Math.random()*256);
  const b = Math.floor(Math.random()*256);
  document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
});
