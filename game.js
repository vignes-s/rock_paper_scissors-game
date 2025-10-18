
    let playerScore = 0;
    let computerScore = 0;

    function playGame(playerChoice) {
      const choices = ["rock", "paper", "scissors"];
      const computerChoice = choices[Math.floor(Math.random() * 3)];

      const resultDisplay = document.getElementById("result");
      const choiceDisplay = document.getElementById("choices");
      const scoreDisplay = document.getElementById("score");

      choiceDisplay.textContent = `🧑 You: ${playerChoice.toUpperCase()} | 💻 Computer: ${computerChoice.toUpperCase()}`;

      let result = "";

      if (playerChoice === computerChoice) {
        result = "🤝 It's a Tie!";
        resultDisplay.style.color = "yellow";
      } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
      ) {
        result = "🎉 You Win!";
        resultDisplay.style.color = "lime";
        playerScore++;
      } else {
        result = "💀 You Lose!";
        resultDisplay.style.color = "#ff4444";
        computerScore++;
      }

      resultDisplay.textContent = result;
      scoreDisplay.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
    }
  