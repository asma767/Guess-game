// ===== Player Objects =====
let player1 = { name: "", attempts: 0 };
let player2 = { name: "", attempts: 0 };

let secretWord = "";
let guessHistory = [];
let guessTimer = null;  // timeout for end of round
let guessTickInterval = null;  // interval for countdown display
let wordGuessed = false; // Track if word is guessed


// Step 1: Setup player names and extract first names using slice() and indexOf()
function startSetup() {
    let fullName1 = document.getElementById("player1Name").value.trim() || "Player 1";
    let fullName2 = document.getElementById("player2Name").value.trim() || "Player 2";

    let spaceIndex1 = fullName1.indexOf(" ");// finds position of first space character
    let spaceIndex2 = fullName2.indexOf(" ");// used to extract only the first name

    if (spaceIndex1 !== -1) fullName1 = fullName1.slice(0, spaceIndex1);
    if (spaceIndex2 !== -1) fullName2 = fullName2.slice(0, spaceIndex2);

    player1.name = fullName1;
    player2.name = fullName2;

    document.getElementById("setupSection").style.display = "none";
    document.getElementById("wordSection").style.display = "block";
    document.getElementById("wordPrompt").innerText =
        `${player1.name}, please set the secret word for ${player2.name}.`;
    // animation using jQuery UI
    $("h1").effect("highlight", { color: "#fffa65" }, 800);
}

// Stop the timer completely (both timeout and interval)
function stopTimer() {
    if (guessTimer) clearTimeout(guessTimer);
    if (guessTickInterval) clearInterval(guessTickInterval);
    document.getElementById("countdown").innerText = "";
}

// Step 2: Player 1 sets the secret word
function setSecretWord() {
    secretWord = document.getElementById("secretWord").value.toLowerCase().trim();

    if (secretWord === "") {
        alert("Please enter a valid word!");
        return;
    }

    document.getElementById("wordSection").style.display = "none";
    document.getElementById("gameSection").style.display = "block";

    document.getElementById("turnInfo").innerText = `${player2.name}'s Turn`;
    document.getElementById("playerInfo").innerText =
        `👤 ${player2.name} | Attempts: ${player2.attempts}`;

    // Initialize game
    // revealedLetters = [];
    wordGuessed = false;

    startTimer();  // Start the timer when guessing begins
}



// TIMER FUNCTION (10 seconds)
// This function starts a countdown timer that gives Player 2 ten seconds to guess.
// If the timer finishes before the player makes a guess, the input field gets disabled.
function startTimer() {
    if (wordGuessed) return; // Don't start timer if word is already guessed

    stopTimer(); // Clear any existing timer first

    let timeLeft = 10;
    document.getElementById("countdown").innerText = `Time left: ${timeLeft}s`;

    // Update countdown display every second
    guessTickInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("countdown").innerText = `Time left: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(guessTickInterval);
        }
    }, 1000);

    // Disable input when time's up
    guessTimer = setTimeout(() => {
        document.getElementById("message").innerHTML =
            "<span style='color:red;'>⏳ Time's up! You didn't guess in time.</span>";
        document.getElementById("guess").disabled = true;
        document.getElementById("countdown").innerText = "";
    }, 10000); // 10 seconds
}

// Step 3: Player 2 guesses
function checkWord() {
    if (wordGuessed) return; // Prevent guessing after word is found

    stopTimer(); // Stop timer when guess is made

    let userGuess = document.getElementById("guess").value.toLowerCase().trim();
    let message = "";

    if (userGuess === "") {
        startTimer(); // if empty guess, restart timer
        return;
    }

    player2.attempts++;
    guessHistory.push(userGuess);

    if (userGuess === secretWord) {
        // FULL WORD GUESSED!
        wordGuessed = true;
        stopTimer(); // STOP THE TIMER COMPLETELY



        message = `🎉 ${player2.name} guessed the word '${secretWord}' in ${player2.attempts} attempts!`;
        document.getElementById("message").innerHTML = message;
        if (window.$) {
            $("#message").effect("highlight", { color: "#b2ffb2" }, 800);
        }

        // Disable guessing after word is found
        document.getElementById("guess").disabled = true;

        // Show Play Again button
        document.getElementById("playAgainBtn").style.display = "inline-block";


    } else {
        // INCORRECT GUESS
        message = `That's not the word.`;
    }

    document.getElementById("message").innerHTML = message;
    document.getElementById("playerInfo").innerText =
        `👤 ${player2.name} | Attempts: ${player2.attempts}`;

    // Guess History

    // foreach loop to display history
    let historyText = "Your Guess History:<br>";
    guessHistory.forEach((guess) => {
        historyText += `• ${guess}<br>`;
    });
    document.getElementById("history").innerHTML = historyText;

    // Restart timer for next attempt (unless word is guessed)
    if (!wordGuessed) {
        startTimer();
    }
    document.getElementById("guess").value = "";
}

// Play Again function - resets the game for another round
function playAgain() {
    stopTimer();

    guessHistory = [];
    secretWord = "";
    wordGuessed = false;

    document.getElementById("wordSection").style.display = "block";
    document.getElementById("gameSection").style.display = "none";

    document.getElementById("message").innerHTML = "";
    document.getElementById("history").innerHTML = "";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;
    document.getElementById("secretWord").value = "";
    document.getElementById("countdown").innerText = "";

    // Reset attempts for the new round
    player2.attempts = 0;

    document.getElementById("wordPrompt").innerText =
        `${player1.name}, please set a new secret word for ${player2.name}.`;

    // animation using jQuery UI
    if (window.$) {
        $("h1").effect("highlight", { color: "#fffa65" }, 800);
    }
}


// Step 4: Reset game
function resetGame() {
    stopTimer();

    player1.attempts = 0;
    player2.attempts = 0;
    guessHistory = [];
    secretWord = "";
    wordGuessed = false;


    document.getElementById("gameSection").style.display = "none";
    document.getElementById("setupSection").style.display = "block";

    document.getElementById("message").innerHTML = "";
    document.getElementById("history").innerHTML = "";
    document.getElementById("guess").value = "";
    document.getElementById("guess").disabled = false;
    document.getElementById("secretWord").value = "";
    document.getElementById("countdown").innerText = "";
}

