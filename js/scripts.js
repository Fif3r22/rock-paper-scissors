(() => {
  const choices = ['rock', 'paper', 'scissors'];
  const beats = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
  let playerScore = 0;
  let computerScore = 0;
  const playerScoreEl = document.querySelector('#player-score');
  const computerScoreEl = document.querySelector('#computer-score');
  const kicker = document.querySelector('#round-kicker');
  const result = document.querySelector('#result');
  const detail = document.querySelector('#round-detail');
  const playerReveal = document.querySelector('#player-reveal');
  const playerImage = document.querySelector('#player-image');
  const playerCaption = document.querySelector('#player-caption');
  const computerReveal = document.querySelector('#computer-reveal');
  const computerImage = document.querySelector('#computer-image');
  const computerCaption = document.querySelector('#computer-caption');
  let revealTimer;

  document.querySelectorAll('.choice').forEach((button) => {
    button.addEventListener('click', () => {
      const player = button.dataset.choice;
      const computer = choices[Math.floor(Math.random() * choices.length)];
      window.clearTimeout(revealTimer);
      playerReveal.dataset.choice = player;
      playerImage.src = `img/${player}.svg`;
      playerImage.alt = `You chose ${player}`;
      playerCaption.textContent = `You chose ${player}`;
      computerReveal.dataset.choice = computer;
      computerImage.src = `img/${computer}.svg`;
      computerImage.alt = `Computer chose ${computer}`;
      computerCaption.textContent = `Computer chose ${computer}`;
      revealTimer = window.setTimeout(() => {
        playerReveal.dataset.choice = 'hand';
        playerImage.src = 'img/hand.svg';
        playerImage.alt = 'Your hand is ready';
        computerReveal.dataset.choice = 'hand';
        computerImage.src = 'img/hand.svg';
        computerImage.alt = 'Computer is ready';
        computerCaption.textContent = 'The computer awaits';
      }, 1800);
      kicker.textContent = 'Round played';
      if (player === computer) {
        result.textContent = 'A draw';
        detail.textContent = `You both chose ${player}. The score stands.`;
      } else if (beats[player] === computer) {
        playerScore += 1;
        result.textContent = 'A point to you!';
        detail.textContent = `${player} beats ${computer}.`;
      } else {
        computerScore += 1;
        result.textContent = 'The computer takes the round';
        detail.textContent = `${computer} beats ${player}.`;
      }
      playerScoreEl.textContent = playerScore;
      computerScoreEl.textContent = computerScore;
    });
  });

  document.querySelector('#reset').addEventListener('click', () => {
    window.clearTimeout(revealTimer);
    playerReveal.dataset.choice = 'hand';
    playerImage.src = 'img/hand.svg';
    playerImage.alt = 'Your hand is ready';
    computerReveal.dataset.choice = 'hand';
    computerImage.src = 'img/hand.svg';
    computerImage.alt = 'Computer is ready';
    computerCaption.textContent = 'The computer awaits';
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    kicker.textContent = 'Make your choice';
    result.textContent = 'Choose your weapon';
    detail.textContent = 'The next round awaits.';
  });
})();
