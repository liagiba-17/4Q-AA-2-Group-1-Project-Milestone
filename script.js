const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
const DIFF = PARAMS.get("diff");

let SWORDS = [];
let maxTrials = 0;

if (DIFF === 'Easy') {
    SWORDS = [
        "ABOUT", "AFTER", "AGAIN", "BELOW", "COULD",
        "EVERY", "FIRST", "FOUND", "GREAT", "HOUSE",
        "LARGE", "LEARN", "NEVER", "OTHER", "PLACE",
        "PLANT", "POINT", "RIGHT", "SMALL", "SOUND",
        "SPELL", "STILL", "STUDY", "THEIR", "THERE",
        "THESE", "THING", "THINK", "THREE", "WATER",
        "WHERE", "WHICH", "WORLD", "WOULD", "WRITE",
        "HAPPY", "LIGHT", "MONEY", "NIGHT", "POWER",
        "QUICK", "SWEET", "TABLE", "UNDER", "YOUNG"
    ];
    maxTrials = 9;
} else if (DIFF === 'Medium') {
    SWORDS = [
        "BRAVE", "CHAIR", "CLOUD", "CRISP", "DAIRY",
        "DELTA", "FAITH", "FOCUS", "FRUIT", "GLASS",
        "GRACE", "GUIDE", "HONEY", "INDEX", "JOYED",
        "JUMPS", "KNIFE", "LEMON", "MAGIC", "MIGHT",
        "NOBLE", "OCEAN", "PAINT", "PEARL", "PLUMB",
        "PRIDE", "QUEST", "RIVER", "ROAST", "SCALE",
        "SHELF", "SCOPE", "SHORE", "SLICE", "SMILE",
        "SOLAR", "SPEED", "STONE", "SUGAR", "TIGER",
        "TRUTH", "UNITY", "VALUE", "VENUE", "VIDEO",
        "VISIT", "WISER", "ZEBRA", "BLINK", "FROST"
    ];
    maxTrials = 6;
} else {
    SWORDS = [
        "ABYSS", "AMPLY", "AMISS", "AXIOM", "AZURE",
        "BEEPY", "BLUFF", "COCOA", "CRYPT", "DRYLY",
        "EERIE", "ENVOY", "FEIGN", "FUZZY", "GLYPH",
        "GAUNT", "HYENA", "ITCHY", "JOKER", "JUDGE",
        "KAYAK", "KHAKI", "KNEAD", "LYMPH", "MUMMY",
        "NYMPH", "OXIDE", "PHLOX", "PIXIE", "QUART",
        "QUIRK", "QUOTA", "RHYME", "SNAFU", "SPOOL",
        "STIFF", "THYME", "TOPAZ", "UNZIP", "VIVID",
        "VODKA", "WALTZ", "WHISK", "XYLEM", "YACHT"
    ];
    maxTrials = 3;
}

const FWORD = SWORDS[Math.floor(Math.random() * SWORDS.length)];
let trial = 0;

function showInlineAlert(message) {
    console.log("showInlineAlert called:", message);
    const alertEl = document.getElementById("alertMessage");
    if (!alertEl) return;
    alertEl.textContent = message;
    alertEl.style.opacity = "1";
}

function checkGuess() {
    const guessInput = document.getElementById("guess");
    const guess = guessInput.value.toUpperCase();
    const grid = document.getElementById("grid");

    if (guess.length !== 5) {
        showInlineAlert("Please enter a 5-letter word");
        return;
    }

    let tempWordArr = FWORD.split("");
    let result = new Array(5).fill("absent");

    for (let i = 0; i < 5; i++) {
        if (guess[i] === tempWordArr[i]) {
            result[i] = "correct";
            tempWordArr[i] = null;
        }
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] === "correct") continue;
        let index = tempWordArr.indexOf(guess[i]);
        if (index !== -1) {
            result[i] = "present";
            tempWordArr[index] = null;
        }
    }

    for (let i = 0; i < 5; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.textContent = guess[i];
        cell.classList.add(result[i]);
        grid.appendChild(cell);
    }

    trial++;

    const triesText = document.getElementById("triesText");
    if (triesText) {
        triesText.textContent = "Tries left: " + (maxTrials - trial);
    }

    if (guess === FWORD) {
        showInlineAlert("YOU WON! Please refresh the page to play again.");
        return;
    }

    if (trial === maxTrials) {
        showInlineAlert("Game Over! The word was " + FWORD + ". Refresh to play again 😃");
    }

    guessInput.value = "";
}