// --- DOM ELEMENT REFERENCES ---
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const playerChoiceEl = document.getElementById('player-choice');
const computerChoiceEl = document.getElementById('computer-choice');
const resultTextEl = document.getElementById('result-text');
const choiceBtns = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');
const gameOverModal = document.getElementById('game-over-modal');
const modalTitleEl = document.getElementById('modal-title');
const modalTextEl = document.getElementById('modal-text');
const playAgainBtn = document.getElementById('play-again-btn');

// --- GAME STATE ---
let playerScore = 0;
let computerScore = 0;
const WINNING_SCORE = 5;
const CHOICES = {
    rock: { name: 'Rock', emoji: '✊' },
    paper: { name: 'Paper', emoji: '✋' },
    scissors: { name: 'Scissors', emoji: '✌️' }
};

// --- EVENT LISTENERS ---
choiceBtns.forEach(button => {
    button.addEventListener('click', () => {
        handlePlayerChoice(button.dataset.choice);
    });
});
resetBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);

// --- GAME LOGIC ---

// Main function to handle a player's choice
function handlePlayerChoice(playerSelectionKey) {
    if (playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE) {
        return; // Stop the game if it's already over
    }
    
    const computerSelectionKey = getComputerChoiceKey();
    
    displayChoices(playerSelectionKey, computerSelectionKey);
    updateSelectedButton(playerSelectionKey);

    const winner = determineWinner(playerSelectionKey, computerSelectionKey);
    updateUI(winner, playerSelectionKey, computerSelectionKey);

    if (playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE) {
        // Use a short delay to allow the player to see the final score update
        setTimeout(endGame, 500);
    }
}

// Get the computer's choice randomly
function getComputerChoiceKey() {
    const keys = Object.keys(CHOICES);
    const randomIndex = Math.floor(Math.random() * keys.length);
    return keys[randomIndex];
}

// Show player and computer choices with an animation
function displayChoices(playerKey, computerKey) {
    playerChoiceEl.textContent = CHOICES[playerKey].emoji;
    computerChoiceEl.textContent = CHOICES[computerKey].emoji;
    playerChoiceEl.classList.add('pop-in-animation');
    computerChoiceEl.classList.add('pop-in-animation');

    // Remove animation class after it finishes
    setTimeout(() => {
        playerChoiceEl.classList.remove('pop-in-animation');
        computerChoiceEl.classList.remove('pop-in-animation');
    }, 500);
}

// Visually highlight the player's selected button
function updateSelectedButton(playerSelectionKey) {
    choiceBtns.forEach(btn => {
        if (btn.dataset.choice === playerSelectionKey) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

// Determine the winner of the round
function determineWinner(playerKey, computerKey) {
    if (playerKey === computerKey) return 'tie';
    if (
        (playerKey === 'rock' && computerKey === 'scissors') ||
        (playerKey === 'scissors' && computerKey === 'paper') ||
        (playerKey === 'paper' && computerKey === 'rock')
    ) {
        return 'player';
    }
    return 'computer';
}

// Update score and result text based on the winner
function updateUI(winner, playerKey, computerKey) {
    resultTextEl.classList.remove('result-win', 'result-lose', 'result-tie');

    if (winner === 'player') {
        playerScore++;
        resultTextEl.textContent = `You Win! ${CHOICES[playerKey].name} beats ${CHOICES[computerKey].name}.`;
        resultTextEl.classList.add('result-win');
    } else if (winner === 'computer') {
        computerScore++;
        resultTextEl.textContent = `You Lose! ${CHOICES[computerKey].name} beats ${CHOICES[playerKey].name}.`;
        resultTextEl.classList.add('result-lose');
    } else {
        resultTextEl.textContent = "It's a Tie!";
        resultTextEl.classList.add('result-tie');
    }

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
}

// --- GAME STATE MANAGEMENT ---

// End the game and show the modal
function endGame() {
    if (playerScore > computerScore) {
        modalTitleEl.textContent = 'You Won! 🎉';
        modalTextEl.textContent = 'Congratulations, you are the champion!';
    } else {
        modalTitleEl.textContent = 'You Lost... 😢';
        modalTextEl.textContent = 'The computer has bested you. Better luck next time!';
    }
    gameOverModal.classList.remove('hidden');
}

// Reset the game to its initial state
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    
    playerChoiceEl.textContent = '...';
    computerChoiceEl.textContent = '...';

    resultTextEl.textContent = "Let's play!";
    resultTextEl.classList.remove('result-win', 'result-lose', 'result-tie');

    choiceBtns.forEach(btn => {
        btn.classList.remove('selected');
    });

    gameOverModal.classList.add('hidden');
}

