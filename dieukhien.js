    
    const scoreDisplay = document.getElementById('score');
    const timeDisplay = document.getElementById('time');
    const startButton = document.getElementById('startButton');
    const endButton = document.getElementById('endButton');
    const holes = document.querySelectorAll('.hole');
    const hammer = document.getElementById('hammer');
    const hitSound = document.getElementById('hitSound');

    let score = 0;
    let timeLimit = 30;
    let gameTimer;
    let moleTimer;
    let currentHoleIndex = null;

    const MIN_SPEED = 500;
    const MAX_SPEED = 1500;

    function calculateSpeed(timeLeft) {
      const elapsed = 30 - timeLeft;
      const range = MAX_SPEED - MIN_SPEED;
      return Math.max(MAX_SPEED - (elapsed * (range / 30)), MIN_SPEED);
    }

    function randomHoleIndex() {
      const index = Math.floor(Math.random() * holes.length);
      if (index === currentHoleIndex) return randomHoleIndex();
      currentHoleIndex = index;
      return index;
    }

    function peep() {
      if (timeLimit <= 0) {
        endGame();
        return;
      }

      const index = randomHoleIndex();
      const hole = holes[index];
      const mole = hole.querySelector('.mole');

      const speed = calculateSpeed(timeLimit);
      const showTime = speed * 0.6;

      mole.classList.add('up');

      setTimeout(() => {
        mole.classList.remove('up');
        moleTimer = setTimeout(peep, speed);
      }, showTime);
    }

    function bonk(e) {
      const mole = this.querySelector('.mole');
      if (!mole.classList.contains('up')) return;

      score++;
      scoreDisplay.textContent = `Điểm: ${score}`;
      mole.classList.remove('up');

      hitSound.currentTime = 0;
      hitSound.play();
    }

    holes.forEach(hole => hole.addEventListener('click', bonk));

    function startGame() {
      if (gameTimer) return;

      score = 0;
      timeLimit = 30;
      scoreDisplay.textContent = `Điểm: ${score}`;
      timeDisplay.textContent = `Thời gian: ${timeLimit}s`;

      startButton.disabled = true;
      endButton.disabled = false;

      peep();

      gameTimer = setInterval(() => {
        timeLimit--;
        timeDisplay.textContent = `Thời gian: ${timeLimit}s`;
        if (timeLimit <= 0) {
          endGame();
        }
      }, 1000);
    }

    function endGame() {
      clearInterval(gameTimer);
      clearTimeout(moleTimer);
      gameTimer = null;

      holes.forEach(hole => hole.querySelector('.mole').classList.remove('up'));

      startButton.disabled = false;
      endButton.disabled = true;

      alert(`🎉 GAME OVER! Bạn được: ${score} điểm`);
    }

    startButton.addEventListener('click', startGame);
    endButton.addEventListener('click', endGame);

    // Búa di
    document.addEventListener("mousemove", (e) => {
      hammer.style.left = `${e.pageX}px`;
      hammer.style.top = `${e.pageY}px`;
    });

    // Hiệu ứng đập búa
    document.addEventListener("mousedown", () => {
      hammer.style.transform = "translate(-50%, -50%) rotate(20deg)";
    });

    document.addEventListener("mouseup", () => {
      hammer.style.transform = "translate(-50%, -50%) rotate(0deg)";
    });