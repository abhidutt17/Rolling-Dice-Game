const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");
const dice = document.getElementById("dice");
const rollBtn = document.getElementById("rollDice");
const roundEl = document.getElementById("round");
const container = document.getElementById("container");

const ROUNDS_MAX = 3;
let currentRound = 1;   // 1..3
let currentPlayer = 1;  // 1 = P1, 2 = P2

// store numeric results per round (null until rolled)
const p1Rolls = [null, null, null];
const p2Rolls = [null, null, null];

function getRoundSpan(playerEl, roundIdx) {
  return playerEl.querySelectorAll("span")[roundIdx]; // spans only (not the h2)
}

function setActivePlayer(p) {
  player1.classList.toggle("active", p === 1);
  player2.classList.toggle("active", p === 2);
}

function renderResultPanel(p1Total, p2Total) {
  // hide roll button
  rollBtn.disabled = true;
  rollBtn.style.display = "none";

  // remove old panel if any
  const old = document.getElementById("result-panel");
  if (old) old.remove();

  const panel = document.createElement("div");
  panel.id = "result-panel";

  const winnerText =
    p1Total === p2Total
      ? "🤝 It's a Tie!"
      : p1Total > p2Total
        ? "🏆 Player 1 Wins!"
        : "🏆 Player 2 Wins!";

  panel.innerHTML = `
    <h3>Results</h3>
    <div class="totals">Player 1: ${p1Total} &nbsp;|&nbsp; Player 2: ${p2Total}</div>
    <div class="winner-line">${winnerText}</div>
    <button id="play-again">Play Again</button>
  `;

  container.appendChild(panel);

  document.getElementById("play-again").addEventListener("click", resetGame);
}

function endGame() {
  const p1Total = p1Rolls.reduce((a, b) => a + (b || 0), 0);
  const p2Total = p2Rolls.reduce((a, b) => a + (b || 0), 0);

  // ensure the last span paint is visible before we show results panel
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      renderResultPanel(p1Total, p2Total);
    });
  });
}

function resetGame() {
  // remove panel
  const panel = document.getElementById("result-panel");
  if (panel) panel.remove();

  // reset arrays
  for (let i = 0; i < 3; i++) {
    p1Rolls[i] = null;
    p2Rolls[i] = null;
  }

  // clear spans + classes
  player1.querySelectorAll("span").forEach(s => {
    s.textContent = "";
    s.classList.remove("winner", "loser","draw");
  });
  player2.querySelectorAll("span").forEach(s => {
    s.textContent = "";
    s.classList.remove("winner", "loser","draw");
  });

  // reset state/UI
  currentRound = 1;
  currentPlayer = 1;
  roundEl.textContent = "Round 1";
  setActivePlayer(1);
  dice.src = "dice-2.png";

  // show roll button again
  rollBtn.disabled = false;
  rollBtn.style.display = "";
}

rollBtn.addEventListener("click", () => {
  if (currentRound > ROUNDS_MAX) {
    // already finished
    endGame();
    return;
  }

  // prevent spamming while GIF plays
  rollBtn.disabled = true;

  // play rolling GIF
  dice.src = "dice-roll.gif";

  setTimeout(() => {
    const roll = Math.floor(Math.random() * 6) + 1; // 1..6
    dice.src = `dice-${roll}.png`;

    const idx = currentRound - 1; // 0..2 for 3 rounds

    if (currentPlayer === 1) {
      // Player 1 turn
      p1Rolls[idx] = roll;

      const s1 = getRoundSpan(player1, idx);
      s1.textContent = roll;
      s1.classList.remove("winner", "loser");

      currentPlayer = 2;
      setActivePlayer(2);

      rollBtn.disabled = false; // allow P2 to roll
    } else {
      // Player 2 turn
      p2Rolls[idx] = roll;

      const s2 = getRoundSpan(player2, idx);
      s2.textContent = roll;
      s2.classList.remove("winner", "loser");

      // decide round winner (both have rolled)
      const s1 = getRoundSpan(player1, idx);
      const p1 = p1Rolls[idx];
      const p2 = p2Rolls[idx];

    
      if (p1 > p2) {
        s1.classList.add("winner");
        s2.classList.add("loser");
      } else if (p2 > p1) {
        s2.classList.add("winner");
        s1.classList.add("loser");
      } else {
        s1.classList.add("draw");
        s2.classList.add("draw");
      }

      // advance to next round
      currentRound++;
      if (currentRound <= ROUNDS_MAX) {
        roundEl.textContent = `Round ${currentRound}`;
      } else {
        roundEl.textContent = "Game Over";
      }

      currentPlayer = 1;
      setActivePlayer(1);

    
      if (currentRound > ROUNDS_MAX) {
          rollBtn.disabled = false;
        endGame();
      } else {
        rollBtn.disabled = false;    }
    }
  }, 1000); 
});

setActivePlayer(1);