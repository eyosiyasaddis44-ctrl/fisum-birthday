
/* ============================================
   FISUM'S BIRTHDAY EXPERIENCE
   TREASURE HUNT GAME
   CREATED BY EYOSIYAS 🤍
============================================ */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       1. GENERAL ELEMENTS
    ======================================== */

    const $ = (id) => document.getElementById(id);

    const startButton = $("startButton");
    const surpriseButton = $("surpriseButton");
    const surpriseMessage = $("surpriseMessage");
    const backgroundHearts = $("backgroundHearts");
    const gallery = $("gallery");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ========================================
       2. FLOATING HEARTS
    ======================================== */

    function createHeart() {

        if (!backgroundHearts || reducedMotion) return;

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

        heart.setAttribute("aria-hidden", "true");

        heart.style.left = Math.random() * 95 + "%";
        heart.style.fontSize =
            (12 + Math.random() * 18) + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 3) + "s";

        backgroundHearts.appendChild(heart);

        setTimeout(() => heart.remove(), 8500);

    }


    function createHeartBurst(amount) {

        if (reducedMotion) return;

        for (let i = 0; i < amount; i++) {

            setTimeout(createHeart, i * 90);

        }

    }


    if (!reducedMotion && backgroundHearts) {
        setInterval(createHeart, 1300);
    }


    /* ========================================
       3. MAIN WEBSITE BUTTONS
    ======================================== */

    startButton?.addEventListener("click", () => {

        gallery?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth"
        });

        createHeartBurst(12);

    });


    surpriseButton?.addEventListener("click", () => {

        if (!surpriseMessage) return;

        if (surpriseMessage.classList.contains("show")) return;

        surpriseMessage.style.display = "block";

        requestAnimationFrame(() => {

            surpriseMessage.classList.add("show");

            surpriseMessage.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "center"
            });

        });

        surpriseButton.textContent = "Surprise revealed 🤍";
        surpriseButton.disabled = true;

        createHeartBurst(25);

    });


    /* ========================================
       4. PHOTO ERROR HANDLING
    ======================================== */

    document.querySelectorAll(".photo-card img").forEach(photo => {

        photo.addEventListener("error", () => {

            console.warn(
                "Photo could not load:",
                photo.getAttribute("src")
            );

        });

    });


    /* ========================================
       5. TREASURE HUNT ELEMENTS
    ======================================== */

    const board = $("memoryBoard");

    const movesDisplay = $("moves");
    const matchesDisplay = $("matches");
    const hintsDisplay = $("hintsUsed");

    const progressBar = $("progressBar");
    const progressTrack = $("progressTrack");

    const gameStage = $("gameStage");
    const gameStatusChip = $("gameStatusChip");

    const wishReveal = $("wishReveal");
    const wishIcon = $("wishIcon");
    const wishText = $("wishText");

    const gameMessage = $("gameMessage");

    const hintButton = $("hintButton");
    const restartButton = $("restartGame");

    const gameWinning = $("gameWinning");
    const openGiftButton = $("openGiftButton");
    const giftNote = $("giftNote");


    const gameElements = [
        board,
        movesDisplay,
        matchesDisplay,
        hintsDisplay,
        progressBar,
        progressTrack,
        gameStage,
        gameStatusChip,
        wishReveal,
        wishIcon,
        wishText,
        gameMessage,
        hintButton,
        restartButton,
        gameWinning,
        openGiftButton,
        giftNote
    ];

    if (gameElements.some(element => !element)) {

        console.error(
            "Birthday game HTML is incomplete. Check all game element IDs."
        );

        console.log("Fisum's website loaded, but the game needs fixing.");

        return;

    }


    /* ========================================
       6. BIRTHDAY WISHES
    ======================================== */

    const treasures = [

        {
            symbol: "🌷",
            wish: "May your days be filled with beautiful moments and reasons to smile."
        },

        {
            symbol: "🎀",
            wish: "May you always be surrounded by kindness, care and genuine people."
        },

        {
            symbol: "🦋",
            wish: "May you grow, discover yourself and become everything you dream of."
        },

        {
            symbol: "✨",
            wish: "May every new chapter bring wonderful opportunities and happy memories."
        },

        {
            symbol: "💌",
            wish: "Never forget that you deserve love, respect and beautiful things."
        },

        {
            symbol: "🤍",
            wish: "Above everything, may you always find peace and happiness within yourself."
        }

    ];

    const TOTAL_PAIRS = treasures.length;


    /* ========================================
       7. GAME VARIABLES
    ======================================== */

    let moves = 0;
    let matches = 0;
    let hints = 0;

    let firstCard = null;
    let secondCard = null;

    let locked = false;
    let finished = false;

    let mismatchTimer = null;
    let hintTimer = null;


    /* ========================================
       8. SHUFFLE CARDS
    ======================================== */

    function shuffle(array) {

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [result[i], result[j]] =
                [result[j], result[i]];

        }

        return result;

    }


    /* ========================================
       9. CREATE CARD
    ======================================== */

    function createCard(treasure, index) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "memory-card";

        card.dataset.symbol = treasure.symbol;

        card.setAttribute(
            "aria-label",
            `Hidden treasure card ${index + 1}`
        );

        const inner = document.createElement("span");
        inner.className = "card-inner";

        const front = document.createElement("span");
        front.className = "card-front";
        front.textContent = "♡";
        front.setAttribute("aria-hidden", "true");

        const back = document.createElement("span");
        back.className = "card-back";
        back.textContent = treasure.symbol;
        back.setAttribute("aria-hidden", "true");

        inner.append(front, back);
        card.appendChild(inner);

        card.addEventListener("click", () => {
            flipCard(card);
        });

        return card;

    }


    /* ========================================
       10. UPDATE SCORE AND PROGRESS
    ======================================== */

    function updateScore() {

        movesDisplay.textContent = moves;

        matchesDisplay.textContent =
            `${matches} / ${TOTAL_PAIRS}`;

        hintsDisplay.textContent = hints;

        const percentage = (matches / TOTAL_PAIRS) * 100;

        progressBar.style.width = percentage + "%";

        progressTrack.setAttribute(
            "aria-valuenow",
            matches
        );


        if (matches === TOTAL_PAIRS) {

            gameStage.textContent =
                "CHAPTER 03 · THE FINAL GIFT";

            gameStatusChip.textContent = "COMPLETED ✧";

        } else if (matches >= 3) {

            gameStage.textContent =
                "CHAPTER 02 · SWEET WISHES";

            gameStatusChip.textContent = "HALFWAY THERE ♡";

        } else if (moves > 0 || hints > 0) {

            gameStage.textContent =
                "CHAPTER 01 · LITTLE TREASURES";

            gameStatusChip.textContent = "PLAYING ♡";

        } else {

            gameStage.textContent =
                "CHAPTER 01 · LITTLE TREASURES";

            gameStatusChip.textContent = "READY ♡";

        }

    }


    /* ========================================
       11. SHOW UNLOCKED WISH
    ======================================== */

    function revealWish(symbol) {

        const treasure = treasures.find(
            item => item.symbol === symbol
        );

        if (!treasure) return;

        wishIcon.textContent = treasure.symbol;
        wishText.textContent = treasure.wish;

        if (!reducedMotion) {

            wishReveal.animate(
                [
                    {
                        opacity: 0.5,
                        transform: "translateY(8px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 450,
                    easing: "ease-out"
                }
            );

        }

    }


    /* ========================================
       12. FLIP A CARD
    ======================================== */

    function flipCard(card) {

        if (locked || finished) return;

        if (card.classList.contains("matched")) return;

        if (card === firstCard) return;

        if (card.classList.contains("is-flipped")) return;

        card.classList.add("is-flipped");

        card.setAttribute(
            "aria-label",
            `Revealed card: ${card.dataset.symbol}`
        );


        // First card
        if (!firstCard) {

            firstCard = card;

            gameMessage.textContent =
                "Nice choice! Now find its matching pair. 🤍";

            return;

        }


        // Second card
        secondCard = card;

        moves++;

        updateScore();

        checkMatch();

    }


    /* ========================================
       13. CHECK MATCH
    ======================================== */

    function checkMatch() {

        const isMatch =
            firstCard.dataset.symbol === secondCard.dataset.symbol;

        if (isMatch) {

            handleMatch();

        } else {

            handleMismatch();

        }

    }


    /* ========================================
       14. CORRECT MATCH
    ======================================== */

    function handleMatch() {

        const symbol = firstCard.dataset.symbol;

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard.disabled = true;
        secondCard.disabled = true;

        firstCard.setAttribute(
            "aria-label",
            `Matched pair: ${symbol}`
        );

        secondCard.setAttribute(
            "aria-label",
            `Matched pair: ${symbol}`
        );

        firstCard = null;
        secondCard = null;

        matches++;

        updateScore();

        revealWish(symbol);

        gameMessage.textContent =
            "A beautiful match! You found a birthday wish! ✨";

        createHeartBurst(5);

        if (matches === TOTAL_PAIRS) {
            finishGame();
        }

    }


    /* ========================================
       15. INCORRECT MATCH
    ======================================== */

    function handleMismatch() {

        locked = true;

        const cardOne = firstCard;
        const cardTwo = secondCard;

        gameMessage.textContent =
            "Almost! These two are different. Try again. 🌷";

        mismatchTimer = setTimeout(() => {

            cardOne.classList.remove("is-flipped");
            cardTwo.classList.remove("is-flipped");

            cardOne.setAttribute(
                "aria-label",
                "Hidden treasure card"
            );

            cardTwo.setAttribute(
                "aria-label",
                "Hidden treasure card"
            );

            firstCard = null;
            secondCard = null;

            locked = false;

            gameMessage.textContent =
                "Keep searching. Your next treasure is waiting! 🤍";

        }, 850);

    }


    /* ========================================
       16. HINT SYSTEM
    ======================================== */

    function giveHint() {

        if (locked || finished) return;

        if (firstCard) {

            gameMessage.textContent =
                "Finish your current pair before using a hint. 🤍";

            return;

        }

        const hiddenCards = Array.from(
            board.querySelectorAll(".memory-card")
        ).filter(card => {

            return !card.classList.contains("matched");

        });

        if (hiddenCards.length === 0) return;

        const chosenCard = hiddenCards[
            Math.floor(Math.random() * hiddenCards.length)
        ];

        hints++;

        locked = true;

        updateScore();

        chosenCard.classList.add("is-flipped");

        chosenCard.setAttribute(
            "aria-label",
            `Hint: ${chosenCard.dataset.symbol}`
        );

        gameMessage.textContent =
            "Remember this symbol and find its twin! ✨";

        hintButton.disabled = true;

        hintTimer = setTimeout(() => {

            chosenCard.classList.remove("is-flipped");

            chosenCard.setAttribute(
                "aria-label",
                "Hidden treasure card"
            );

            locked = false;

            hintButton.disabled = false;

            gameMessage.textContent =
                "Now find the matching treasure! 🌷";

        }, 1600);

    }


    /* ========================================
       17. COMPLETE THE GAME
    ======================================== */

    function finishGame() {

        finished = true;
        locked = true;

        hintButton.disabled = true;

        gameMessage.textContent =
            "YOU DID IT! All six treasures are yours! 🎉";

        gameStatusChip.textContent = "COMPLETED ♡";

        gameWinning.classList.add("show");

        createHeartBurst(30);

        requestAnimationFrame(() => {

            gameWinning.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "center"
            });

        });

    }


    /* ========================================
       18. OPEN SECRET GIFT
    ======================================== */

    function openGift() {

        if (!finished) return;

        giftNote.classList.add("show");

        createHeartBurst(35);

        requestAnimationFrame(() => {

            giftNote.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "center"
            });

        });

    }


    /* ========================================
       19. RESTART EVERYTHING
    ======================================== */

    function startGame() {

        clearTimeout(mismatchTimer);
        clearTimeout(hintTimer);

        moves = 0;
        matches = 0;
        hints = 0;

        firstCard = null;
        secondCard = null;

        locked = false;
        finished = false;

        gameWinning.classList.remove("show");
        giftNote.classList.remove("show");

        hintButton.disabled = false;

        board.replaceChildren();

        wishIcon.textContent = "✧";

        wishText.textContent =
            "Find your first matching pair to discover a little wish.";

        gameMessage.textContent =
            "Take your time, birthday girl. There's no rush. 🌷";


        // Create 12 cards containing 6 matching pairs
        const deck = shuffle([
            ...treasures,
            ...treasures
        ]);

        deck.forEach((treasure, index) => {

            const card = createCard(treasure, index);

            board.appendChild(card);

        });

        updateScore();

    }


    /* ========================================
       20. CONNECT BUTTONS
    ======================================== */

    hintButton.addEventListener("click", giveHint);

    restartButton.addEventListener("click", () => {

        startGame();

        gameMessage.textContent =
            "A fresh adventure! Good luck, Fisum! 🤍";

    });

    openGiftButton.addEventListener("click", openGift);


    /* ========================================
       21. START GAME
    ======================================== */

    startGame();


    console.log(
        "Fisum's Birthday Treasure Hunt is ready! 🤍"
    );

});
