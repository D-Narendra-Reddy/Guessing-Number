let randomNumber;
const startBtn = document.getElementById('startBtn');
const guessBtn = document.getElementById('guessBtn');
const quitBtn = document.getElementById('quitBtn');
const message = document.getElementById('message');
const statusText = document.getElementById('status');

startBtn.addEventListener('click', () => {
  const maxNumber = document.getElementById('maxNumber').value;
  if (!maxNumber || maxNumber <= 1) {
    alert("Please enter a valid number greater than 1");
    return;
  }

  randomNumber = Math.floor(Math.random() * maxNumber) + 1;
  document.querySelector('.game').style.display = 'block';
  message.textContent = '';
  statusText.textContent = `Game started! Guess a number between 1 and ${maxNumber}`;
});

guessBtn.addEventListener('click', () => {
  const guess = Number(document.getElementById('guessInput').value);

  if (!guess) {
    message.textContent = "⚠️ Please enter a number!";
    return;
  }

  if (guess === randomNumber) {
    message.textContent = "🎉 Congrats!! Your guess was correct!";
    message.style.color = "green";
  } else if (guess > randomNumber) {
    message.textContent = "📉 Too high! Try again.";
    message.style.color = "red";
  } else {
    message.textContent = "📈 Too low! Try again.";
    message.style.color = "red";
  }
});

quitBtn.addEventListener('click', () => {
  message.textContent = "👋 You quit the game.";
  message.style.color = "gray";
});
