// Levels Data
const levelsData = [
    {
        level: 1,
        title: "Numbers Basics",
        icon: '<img src="images/input-numbers-svgrepo-com.svg" alt="Numbers" style="width: 100%; height: 100%;">',
        games: [
            { name: "Counting 1-20", id: "counting", score: 0, maxScore: 25 },
            { name: "Number recognition", id: "recognition", score: 0, maxScore: 25 },
            { name: "Shapes basics", id: "shapes", score: 0, maxScore: 25 },
            { name: "Comparing small numbers", id: "comparing", score: 0, maxScore: 25 }
        ],
        maxScore: 100
    },
    {
        level: 2,
        title: "Addition & Subtraction",
        icon: "➕",
        games: [
            { name: "Addition/subtraction (0–10)", id: "addition", score: 0, maxScore: 50 },
            { name: "Number line", id: "numberline", score: 0, maxScore: 25 },
            { name: "Simple word problems", id: "wordproblems", score: 0, maxScore: 25 }
        ],
        maxScore: 100
    },
    {
        level: 3,
        title: "Multiplication & Division",
        icon: "✖️",
        games: [
            { name: "Tables 2–5", id: "multiplication", score: 0, maxScore: 50 },
            { name: "Divide using groups", id: "division", score: 0, maxScore: 25 },
            { name: "Skip counting", id: "groups", score: 0, maxScore: 25 },
        ],
        maxScore: 100
    },
    {
        level: 4,
        title: "Geometry & Measurement",
        icon: "📏",
        games: [
            { name: "Time reading", id: "length", score: 0, maxScore: 25 },
            { name: "Fractions basics", id: "weight", score: 0, maxScore: 25 },
            { name: "Length/weight", id: "compare", score: 0, maxScore: 25 }
        ],
        maxScore: 100
    },
    {
        level: 5,
        title: " Logic & Reasoning",
        icon: "🕐",
        games: [
            { name: "Patterns", id: "clock", score: 0, maxScore: 25 },
            { name: "Symmetry", id: "daynight", score: 0, maxScore: 25 },
            { name: "Brain puzzles", id: "coins", score: 0, maxScore: 25 },
        ],
        maxScore: 100
    },
    {
        level: 6,
        title: "Pre-Algebra",
        icon: "🎯",
        games: [
            { name: "Variables", id: "numgames", score: 0, maxScore: 25 },
            { name: "Equations", id: "puzzles", score: 0, maxScore: 25 },
            { name: "Geometry advanced", id: "teasers", score: 0, maxScore: 25 },
        ],
        maxScore: 100
    }
];

// Initialize game state
let gameState = {
    levels: levelsData.map((level, index) => ({
        ...level,
        games: level.games.map(game => ({ ...game })), // Deep copy games array
        score: 0,
        status: index === 0 ? 'unlocked' : 'locked',
        completed: false,
        requiredScore: 70 // Add required score for level completion
    })),
    totalScore: 0,
    currentLevelIndex: 0
};

// Load saved progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('mathLearningProgress');
    if (saved) {
        const savedState = JSON.parse(saved);

        // Ensure games structure is preserved
        if (savedState.levels) {
            savedState.levels.forEach((level, index) => {
                if (!level.games && levelsData[index]) {
                    level.games = levelsData[index].games.map(game => ({
                        ...game,
                        score: 0
                    }));
                }
            });
        }

        gameState = savedState;
        if (gameState.currentLevelIndex === undefined) {
            gameState.currentLevelIndex = 0;
        }
    }
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('mathLearningProgress', JSON.stringify(gameState));
}

// Create stars background
function createStars() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// Render levels in carousel
function renderLevels() {
    const container = document.getElementById('levelsContainer');
    // const indicatorsContainer = document.getElementById('levelIndicators');
    container.innerHTML = '';
    // indicatorsContainer.innerHTML = '';

    gameState.levels.forEach((level, index) => {
        const levelDiv = document.createElement('div');
        levelDiv.className = 'level-container';

        // Set position based on current index
        if (index === gameState.currentLevelIndex) {
            levelDiv.classList.add('center');
        } else if (index === gameState.currentLevelIndex - 1) {
            levelDiv.classList.add('left');
        } else if (index === gameState.currentLevelIndex + 1) {
            levelDiv.classList.add('right');
        } else {
            levelDiv.classList.add('hidden');
        }

        const statusClass = level.status;
        const isLocked = level.status === 'locked';
        const isCompleted = level.completed;

        // Calculate level score from games
        let levelScore = 0;
        if (level.games) {
            levelScore = level.games.reduce((sum, game) => sum + game.score, 0);
        } else {
            levelScore = level.score || 0;
        }

        // Generate games/topics HTML with scores
        const gamesHTML = level.games ?
            level.games.map(game => `
                <li>${game.name} <span style="float: right; color: #1e1e1e; font-weight: bold;">${game.score}/${game.maxScore}</span></li>
            `).join('') :
            level.topics.map(topic => `<li>${topic}</li>`).join('');

        levelDiv.innerHTML = `
            <div class="level-card ${statusClass}">
                ${isCompleted ? `
                    <div class="level-lights active">
                        <div class="light-bulb"></div>
                        <div class="light-bulb"></div>
                        <div class="light-bulb"></div>
                        <div class="light-bulb"></div>
                    </div>
                ` : ''}
                
                <div class="status-badge ${statusClass}">
    ${isLocked ? '<img src="images/locked-svgrepo-com.svg" alt="Locked" style="width: 20px; height: 20px; vertical-align: middle;"> Locked' :
                isCompleted ? `<img src="images/check-mark-button-svgrepo-com.svg" alt="Completed" style="width: 20px; height: 20px; vertical-align: middle;"> ${Math.round((levelScore / level.maxScore) * 100)}% Complete` :
                    ' In Progress'}
</div>

                ${isLocked ? '<div class="lock-icon"><img src="images/locked-svgrepo-com.svg" alt="Locked" style="width: 100%; height: 100%;"></div>' : ''}

                <div class="level-header">
                    <div class="level-number">
                        <div class="level-icon ${isCompleted ? 'completed-icon' : ''}">
                            ${typeof level.icon === 'string' && level.icon.includes('<img') ? level.icon : level.icon}
                        </div>
                        Level ${level.level}
                    </div>
                    <div class="level-score">
                        ${levelScore} / ${level.maxScore}
                    </div>
                </div>

                <div class="level-title">${level.title}</div>

                <ul class="topics-list">
                    ${gamesHTML}
                </ul>

                <div class="progress-container">
    <div class="progress-bar" style="width: ${(levelScore / level.maxScore) * 100}%"></div>
</div>
${!isCompleted && !isLocked ? `
    <div style="text-align: center; margin: 10px 0; color: #636e72; font-size: 0.9rem;">
        ${Math.round((levelScore / level.maxScore) * 100)}% / ${level.requiredScore}% to unlock next level
    </div>
` : ''}

                <button class="start-button" 
                        onclick="startLevel(${index})" 
                        ${isLocked ? 'disabled' : ''}>
                    ${isCompleted ? '<img src="images/video-game-svgrepo-com.svg" alt="Play Again" style="width: 20px; height: 20px; vertical-align: middle;"> Play Again' :
                isLocked ? '<img src="images/locked-svgrepo-com.svg" alt="Locked" style="width: 20px; height: 20px; vertical-align: middle;"> Locked' :
                    ' Start Learning!'}
                </button>
            </div>
        `;

        container.appendChild(levelDiv);

        // Create indicator dot
        // const dot = document.createElement('div');
        // dot.className = 'indicator-dot';
        // if (index === gameState.currentLevelIndex) {
        //     dot.classList.add('active');
        // }
        // dot.onclick = () => goToLevel(index);
        // indicatorsContainer.appendChild(dot);
    });

    // updateNavigationButtons();
    updateTotalScore();
}

// Navigate to specific level
function goToLevel(index) {
    gameState.currentLevelIndex = index;
    saveProgress();
    renderLevels();
}

// Previous level
function previousLevel() {
    if (gameState.currentLevelIndex > 0) {
        gameState.currentLevelIndex--;
        saveProgress();
        renderLevels();
    }
}

// Next level
function nextLevel() {
    if (gameState.currentLevelIndex < gameState.levels.length - 1) {
        gameState.currentLevelIndex++;
        saveProgress();
        renderLevels();
    }
}

// Update navigation buttons
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = gameState.currentLevelIndex === 0;
    nextBtn.disabled = gameState.currentLevelIndex === gameState.levels.length - 1;
}

// Update total score display
function updateTotalScore() {
    const totalScore = gameState.levels.reduce((sum, level) => {
        if (level.games) {
            return sum + level.games.reduce((gameSum, game) => gameSum + game.score, 0);
        }
        return sum + (level.score || 0);
    }, 0);
    const maxTotalScore = 600; // 6 levels × 100 points each
    gameState.totalScore = totalScore;

    document.getElementById('totalScore').textContent = `${totalScore} / ${maxTotalScore}`;
    document.getElementById('totalProgress').style.width = `${(totalScore / maxTotalScore) * 100}%`;
}

// Start level (simulated gameplay)
function startLevel(levelIndex) {
    const level = gameState.levels[levelIndex];

    if (level.status === 'locked') {
        alert('This level is locked! Complete the previous level first.');
        return;
    }

    // Show game selection modal
    showGameSelectionModal(level, levelIndex);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ffd700', '#ff6b6b', '#1e1e1e', '#00d2d3', '#a8e6cf'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}
function showGameSelectionModal(level, levelIndex) {
    // Add safety check
    if (!level || !level.games) {
        console.error('Level or games data is missing');
        alert('Error loading games. Please refresh the page.');
        return;
    }

    const modal = document.createElement('div');
    modal.className = 'game-modal active';
    modal.id = 'gameModal';

    const gamesHTML = level.games.map((game, index) => `
        <div class="game-option" onclick="playGame(${levelIndex}, ${index})">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="font-size: 1.2rem; font-weight: bold; color: #2d3436;">
                    ${game.name}
                </div>
                <div style="background: ${game.score >= 20 ? '#00b894' : game.score >= 10 ? '#fdcb6e' : '#e17055'}; 
                            color: white; padding: 5px 10px; border-radius: 10px; font-weight: bold;">
                    ${game.score}/${game.maxScore}
                </div>
            </div>
            <div style="margin-top: 10px;">
                <div style="background: rgba(255,255,255,0.5); height: 10px; border-radius: 5px;">
                    <div style="background: linear-gradient(90deg, #00b894 0%, #00cec9 100%); 
                                height: 100%; border-radius: 5px; width: ${(game.score / game.maxScore) * 100}%;">
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    modal.innerHTML = `
        <div class="game-selection-panel">
            <div style="text-align: center; margin-bottom: 25px;">
                <h2 style="font-size: 2rem; color: #1e1e1e;">Choose What to Learn!</h2>
                <p style="color: #636e72; font-size: 1.1rem;">${level.title}</p>
            </div>
            ${gamesHTML}
            <button onclick="closeGameModal()" style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
                    color: white; border: none; padding: 12px 30px; font-size: 1.1rem; border-radius: 20px;
                    cursor: pointer; font-weight: bold; margin-top: 20px; width: 100%;">
                <img src="images/cross-mark-svgrepo-com.svg" alt="Close" style="width: 20px; height: 20px; vertical-align: middle;"> Close
            </button>
        </div>
    `;

    document.body.appendChild(modal);
}
function playGame(levelIndex, gameIndex) {
    const level = gameState.levels[levelIndex];
    const game = level.games[gameIndex];

    if (game.id === 'counting') {
        // Launch Counting 1-20 Game
        oneLaunchCountingGame(levelIndex, gameIndex);
    } else if (game.id === 'recognition') {
        // Launch Number Recognition Game
        twoLaunchRecognitionGame(levelIndex, gameIndex);
    }
    else if (game.id === 'shapes') {
        threeLaunchShapesGame(levelIndex, gameIndex);
    }
    else if (game.id === 'comparing') {
        fourLaunchComparingGame(levelIndex, gameIndex);
    }
    else if (game.id === 'addition') {
        fiveLaunchAdditionSubtraction(levelIndex, gameIndex);
    }
    else if (game.id === 'numberline') {
        sixLaunchNumberLine(levelIndex, gameIndex);
    }
    else if (game.id === 'wordproblems') {
        sevenLaunchWordProblems(levelIndex, gameIndex);
    }
    else if (game.id === 'multiplication') {
        eightLaunchTables(levelIndex, gameIndex);
    }
    else if (game.id === 'division') {
        nineLaunchDivisionGroups(levelIndex, gameIndex);
    }
    else if (game.id === 'groups') {
        tenLaunchSkipCounting(levelIndex, gameIndex);
    }
    else {
        // Existing game logic for other games
        const earnedScore = Math.floor(Math.random() * 15) + 10;

        const confirmPlay = confirm(`Ready to play "${game.name}"?\n\nClick OK to begin!`);

        if (confirmPlay) {
            setTimeout(() => {
                const newScore = Math.min(game.score + earnedScore, game.maxScore);
                const pointsEarned = newScore - game.score;
                game.score = newScore;

                const levelScore = level.games.reduce((sum, g) => sum + g.score, 0);
                level.score = levelScore;

                const completionPercentage = (levelScore / level.maxScore) * 100;

                // Check if this level meets the threshold and isn't already marked as completed
                if (completionPercentage >= level.requiredScore) {
                    if (!level.completed) {
                        level.completed = true;
                        level.status = 'completed';

                        // Unlock next level if it exists
                        if (levelIndex < gameState.levels.length - 1) {
                            const nextLevel = gameState.levels[levelIndex + 1];
                            if (nextLevel.status === 'locked') {
                                nextLevel.status = 'unlocked';
                                createConfetti();
                                alert(`🎉 Congratulations! \n\nLevel ${level.level} achieved ${Math.round(completionPercentage)}% score!\n\nLevel ${nextLevel.level}: "${nextLevel.title}" is now UNLOCKED!`);
                            }
                        }
                    } else if (completionPercentage >= 100) {
                        alert(`🌟 Perfect Score! You've mastered Level ${level.level}!`);
                    }
                }

                createConfetti();
                alert(`Great job! You earned ${pointsEarned} points!\n\n${game.name}: ${game.score}/${game.maxScore}\nLevel Progress: ${levelScore}/${level.maxScore} (${Math.round(completionPercentage)}%)\n\n${completionPercentage < level.requiredScore ? `Need ${level.requiredScore}% to unlock next level` : ''}`);

                saveProgress();
                closeGameModal();
                renderLevels();
            }, 1000);
        }
    }
}
function updateLevelStatuses() {
    gameState.levels.forEach((level, index) => {
        // Calculate current score
        const levelScore = level.games ?
            level.games.reduce((sum, game) => sum + game.score, 0) :
            level.score || 0;

        const completionPercentage = (levelScore / level.maxScore) * 100;

        // Update completion status
        if (completionPercentage >= level.requiredScore) {
            level.completed = true;
            level.status = 'completed';

            // Unlock next level if exists
            if (index < gameState.levels.length - 1) {
                const nextLevel = gameState.levels[index + 1];
                if (nextLevel.status === 'locked') {
                    nextLevel.status = 'unlocked';
                }
            }
        }
    });

    // First level should always be unlocked
    if (gameState.levels[0].status === 'locked') {
        gameState.levels[0].status = 'unlocked';
    }

    saveProgress();
}
// level 1 - 1 
function oneLaunchCountingGame(levelIndex, gameIndex) {
    // ===== DATA STRUCTURES =====
    const oneNumberData = {
        1: { name: 'One', emoji: 'images/apple-apples-fruit-svgrepo-com.svg', countable: 'Apple' },
        2: { name: 'Two', emoji: 'images/cat-face-svgrepo-com.svg', countable: 'Cat' },
        3: { name: 'Three', emoji: 'images/star-rate-svgrepo-com.svg', countable: 'Star' },
        4: { name: 'Four', emoji: 'images/cherry-blossom-svgrepo-com.svg', countable: 'Cherry Blossom' },
        5: { name: 'Five', emoji: 'images/balloon-svgrepo-com.svg', countable: 'Balloon' },
        6: { name: 'Six', emoji: 'images/butterfly-svgrepo-com.svg', countable: 'Butterfly' },
        7: { name: 'Seven', emoji: 'images/rainbow-svgrepo-com.svg', countable: 'Rainbow' },
        8: { name: 'Eight', emoji: 'images/octopus-svgrepo-com.svg', countable: 'Octopus' },
        9: { name: 'Nine', emoji: 'images/sunflower-svgrepo-com.svg', countable: 'Sunflower' },
        10: { name: 'Ten', emoji: 'images/star-rate-svgrepo-com.svg', countable: 'Star' },
        11: { name: 'Eleven', emoji: 'images/bullseye-svgrepo-com.svg', countable: 'Target' },
        12: { name: 'Twelve', emoji: 'images/artist-palette-svgrepo-com.svg', countable: 'Palette' },
        13: { name: 'Thirteen', emoji: 'images/circus-tent-svgrepo-com.svg', countable: 'Tent' },
        14: { name: 'Fourteen', emoji: 'images/performing-arts-svgrepo-com.svg', countable: 'Mask' },
        15: { name: 'Fifteen', emoji: 'images/guitar-svgrepo-com.svg', countable: 'Guitar' },
        16: { name: 'Sixteen', emoji: 'images/trumpet-svgrepo-com.svg', countable: 'Trumpet' },
        17: { name: 'Seventeen', emoji: 'images/violin-svgrepo-com.svg', countable: 'Violin' },
        18: { name: 'Eighteen', emoji: 'images/piano-svgrepo-com.svg', countable: 'Piano' },
        19: { name: 'Nineteen', emoji: 'images/game-die-svgrepo-com.svg', countable: 'Dice' },
        20: { name: 'Twenty', emoji: 'images/bowling-svgrepo-com.svg', countable: 'Bowling Pin' }
    };

    const oneInstructions = {
        1: "Draw a straight line down like a tall tree!",
        2: "Draw a curve, then a line across the bottom!",
        3: "Draw two curves stacked on top of each other!",
        4: "Draw two lines down, then connect them across!",
        5: "Draw a line across, down, curve, and across!",
        6: "Draw a curve that makes a circle at the bottom! ",
        7: "Draw a line across, then a line down!",
        8: "Draw two circles stacked on top of each other!",
        9: "Draw a circle at the top with a line down!",
        10: "Draw a line, then a circle next to it!",
        11: "Draw two straight lines side by side! ",
        12: "Draw a line, then a curve with a line!",
        13: "Draw a line, then two curves!",
        14: "Draw a line, then two lines with a cross! ",
        15: "Draw a line, then a line with curves!",
        16: "Draw a line, then a curve with a circle!",
        17: "Draw a line, then a line across and down!",
        18: "Draw a line, then two circles!",
        19: "Draw a line, then a circle with a line!",
        20: "Draw two circles side by side!"
    };

    // Load completed numbers from localStorage
    let oneCompletedNumbers = JSON.parse(localStorage.getItem('oneCountingProgress') || '[]');

    // ===== SHOW NUMBER SELECTION MENU =====
    function oneShowNumberMenu() {
        closeGameModal(); // Close game selection modal first

        const menuModal = document.createElement('div');
        menuModal.className = 'one-number-menu active';
        menuModal.id = 'oneNumberMenu';

        // Generate number tiles
        let tilesHTML = '';
        for (let i = 1; i <= 20; i++) {
            const isCompleted = oneCompletedNumbers.includes(i);
            const data = oneNumberData[i];
            tilesHTML += `
                <div class="one-number-tile ${isCompleted ? 'completed' : ''}" onclick="oneOpenNumber(${i})">
                    <div class="one-number-tile-number">${i}</div>
                    <div class="one-number-tile-icon">
                        <img src="${data.emoji}" alt="${data.countable}">
                    </div>
                </div>
            `;
        }

        const completedCount = oneCompletedNumbers.length;
        const progressPercent = (completedCount / 20) * 100;

        menuModal.innerHTML = `
            <div class="one-menu-container">
                <button class="one-menu-close" onclick="oneCloseNumberMenu()">❌</button>
                
                <div class="one-menu-header">
                    <h2 class="one-menu-title"><img src="images/input-numbers-svgrepo-com.svg" alt="Numbers" style="width: 30px; height: 30px; vertical-align: middle;"> Choose a Number to Learn!</h2>
                    <p class="one-menu-subtitle">Click any number from 1 to 20</p>
                </div>

                <div class="one-numbers-grid">
                    ${tilesHTML}
                </div>

                <div class="one-menu-progress">
                    <div class="one-menu-progress-text">
                        Progress: ${completedCount} / 20 Numbers Completed <img src="images/party-popper-svgrepo-com.svg" alt="Celebration" style="width: 20px; height: 20px; vertical-align: middle;">
                    </div>
                    <div class="one-menu-progress-bar">
                        <div class="one-menu-progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(menuModal);
    }

    // ===== CLOSE NUMBER MENU =====
    window.oneCloseNumberMenu = function () {
        // Cancel any ongoing speech
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
        }
        const menu = document.getElementById('oneNumberMenu');
        if (menu) {
            menu.remove();
        }
    };

    // ===== OPEN SPECIFIC NUMBER GAME =====
    window.oneOpenNumber = function (selectedNumber) {
        // Cancel any ongoing speech
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
        }
        oneCloseNumberMenu();
        oneShowCountingGame(selectedNumber);
    };

    // ===== SHOW COUNTING GAME FOR SELECTED NUMBER =====
    function oneShowCountingGame(startNumber) {
        let oneCurrentNumber = startNumber;
        let oneSoundEnabled = true;
        let oneCanvas, oneCtx, oneMaskCanvas, oneMaskCtx, onePainted, oneIsDrawing = false;

        // Create counting game modal
        const oneModal = document.createElement('div');
        oneModal.className = 'one-counting-modal active';
        oneModal.id = 'oneCountingModal';
        oneModal.innerHTML = `
            <div class="one-modal-content">
                <button class="one-close-btn" id="oneCloseBtn"><img src="images/cross-mark-svgrepo-com.svg" alt="Close" style="width: 25px; height: 25px;"></button>
<button class="one-sound-toggle" id="oneSoundBtn"><img src="images/speaker-svgrepo-com.svg" alt="Sound" style="width: 20px; height: 20px; vertical-align: middle;"> Sound ON</button>
                
                <div class="one-number-header">
                    <div class="one-number-display" id="oneNumberDisplay">${startNumber}</div>
                    <div class="one-number-name" id="oneNumberName">Number ${oneNumberData[startNumber].name}</div>
                </div>

                <div class="one-counting-objects" id="oneCountingObjects"></div>

                <button class="one-speak-btn" id="oneSpeakBtn"><img src="images/speaking-head-svgrepo-com.svg" alt="Speak" style="width: 20px; height: 20px; vertical-align: middle;"> Count It!</button>

                <div class="one-progress-tracker">
                    <div class="one-progress-label" id="oneProgressLabel">Drawing Progress: 0%</div>
                    <div class="one-progress-bar-container">
                        <div class="one-progress-bar-fill" id="oneProgressFill" style="width: 0%"></div>
                    </div>
                </div>

                <div class="one-tracing-section">
                    <div class="one-tracing-title">Trace the Number</div>
                    <div class="one-canvas-container">
                        <canvas class="one-tracing-canvas" id="oneCanvas" width="400" height="300"></canvas>
                        <div class="one-instruction-text" id="oneInstruction"></div>
                    </div>
                    <button class="one-clear-btn" id="oneClearBtn">Clear & Try Again</button>
                </div>

                <div class="one-navigation-btns">
                    <button class="one-nav-btn" id="onePrevBtn">⬅️ Previous</button>
                    <button class="one-nav-btn" id="oneNextBtn">Next ➡️</button>
                </div>
            </div>
        `;
        document.body.appendChild(oneModal);

        // Initialize canvas
        oneCanvas = document.getElementById('oneCanvas');
        oneCtx = oneCanvas.getContext('2d');
        oneMaskCanvas = document.createElement('canvas');
        oneMaskCanvas.width = oneCanvas.width;
        oneMaskCanvas.height = oneCanvas.height;
        oneMaskCtx = oneMaskCanvas.getContext('2d');
        onePainted = new Uint8Array(oneCanvas.width * oneCanvas.height);

        // Helper functions
        function oneCreateMask(number) {
            oneMaskCtx.fillStyle = 'black';
            oneMaskCtx.fillRect(0, 0, oneMaskCanvas.width, oneMaskCanvas.height);
            oneMaskCtx.fillStyle = 'white';
            oneMaskCtx.textAlign = 'center';
            oneMaskCtx.textBaseline = 'middle';
            oneMaskCtx.font = 'bold 180px Arial';
            oneMaskCtx.fillText(number.toString(), oneMaskCanvas.width / 2, oneMaskCanvas.height / 2);
        }

        function oneClearCanvas() {
            oneCtx.clearRect(0, 0, oneCanvas.width, oneCanvas.height);
            onePainted.fill(0);
            oneCtx.globalAlpha = 0.15;
            oneCtx.drawImage(oneMaskCanvas, 0, 0);
            oneCtx.globalAlpha = 1;
            document.getElementById('oneProgressFill').style.width = '0%';
            document.getElementById('oneProgressLabel').textContent = 'Drawing Progress: 0%';
        }

        function oneUpdateDisplay(num, shouldSpeak = true) { // Add shouldSpeak parameter
            oneCurrentNumber = num;
            const data = oneNumberData[num];

            document.getElementById('oneNumberDisplay').textContent = num;
            document.getElementById('oneNumberName').textContent = `Number ${data.name}`;
            document.getElementById('oneInstruction').textContent = oneInstructions[num];

            const objectsContainer = document.getElementById('oneCountingObjects');
            objectsContainer.innerHTML = '';
            for (let i = 0; i < num; i++) {
                const item = document.createElement('div');
                item.className = 'one-object-item';
                item.style.animationDelay = `${i * 0.05}s`;
                item.innerHTML = `<img src="${data.emoji}" alt="${data.countable}">`;
                objectsContainer.appendChild(item);
            }

            document.getElementById('onePrevBtn').disabled = (num === 1);
            document.getElementById('oneNextBtn').disabled = (num === 20);

            oneCreateMask(num);
            oneClearCanvas();

            // Automatically speak the new number after updating display
            if (shouldSpeak && oneSoundEnabled) {
                setTimeout(() => oneSpeakNumber(), 300); // Small delay for smooth transition
            }
        }
        let currentSpeechUtterance = null;
        function oneSpeakNumber() {
            if (!oneSoundEnabled) return;
            const data = oneNumberData[oneCurrentNumber];
            const text = `Number ${data.name}! That's ${oneCurrentNumber} ${data.countable}${oneCurrentNumber > 1 ? 's' : ''}!`;

            if ('speechSynthesis' in window) {
                // Cancel any ongoing speech first
                speechSynthesis.cancel();

                const utterance = new SpeechSynthesisUtterance(text);
                utterance.rate = 0.7;
                utterance.pitch = 1.3;
                currentSpeechUtterance = utterance;
                speechSynthesis.speak(utterance);
            }
        }

        function oneDraw(e) {
            if (!oneIsDrawing) return;

            const rect = oneCanvas.getBoundingClientRect();
            const scaleX = oneCanvas.width / rect.width;
            const scaleY = oneCanvas.height / rect.height;
            const x = Math.floor((e.clientX - rect.left) * scaleX);
            const y = Math.floor((e.clientY - rect.top) * scaleY);

            const maskData = oneMaskCtx.getImageData(0, 0, oneCanvas.width, oneCanvas.height).data;
            const brushRadius = 10;

            for (let dx = -brushRadius; dx <= brushRadius; dx++) {
                for (let dy = -brushRadius; dy <= brushRadius; dy++) {
                    const px = x + dx;
                    const py = y + dy;
                    if (px < 0 || py < 0 || px >= oneCanvas.width || py >= oneCanvas.height) continue;

                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance > brushRadius) continue;

                    const index = (py * oneCanvas.width + px) * 4;

                    if (maskData[index] === 255) {
                        const alpha = Math.max(0.7, 1 - (distance / brushRadius));
                        oneCtx.globalAlpha = alpha;
                        oneCtx.fillStyle = '#ff6b6b';
                        oneCtx.fillRect(px - 1, py - 1, 3, 3);
                        onePainted[py * oneCanvas.width + px] = 1;
                    }
                }
            }
            oneCtx.globalAlpha = 1;
        }

        function oneCheckCompletion() {
            const maskData = oneMaskCtx.getImageData(0, 0, oneCanvas.width, oneCanvas.height).data;
            let maskPixels = 0, paintedPixels = 0;

            for (let i = 0; i < onePainted.length; i++) {
                if (maskData[i * 4] === 255) {
                    maskPixels++;
                    if (onePainted[i]) paintedPixels++;
                }
            }

            const ratio = paintedPixels / maskPixels;
            const percentage = Math.floor(ratio * 100);

            document.getElementById('oneProgressFill').style.width = `${percentage}%`;
            document.getElementById('oneProgressLabel').textContent = `Drawing Progress: ${percentage}%`;

            if (ratio >= 0.95 && !oneCompletedNumbers.includes(oneCurrentNumber)) {
                oneCompletedNumbers.push(oneCurrentNumber);
                localStorage.setItem('oneCountingProgress', JSON.stringify(oneCompletedNumbers));

                const pointsPerNumber = 25 / 20;
                const currentScore = gameState.levels[levelIndex].games[gameIndex].score;
                const newScore = Math.min(currentScore + Math.ceil(pointsPerNumber), 25);
                gameState.levels[levelIndex].games[gameIndex].score = newScore;

                const levelScore = gameState.levels[levelIndex].games.reduce((sum, g) => sum + g.score, 0);
                gameState.levels[levelIndex].score = levelScore;

                saveProgress();
                renderLevels();

                oneCreateConfetti();
                document.getElementById('oneInstruction').innerHTML = 'Perfect! Well done! <img src="images/party-popper-svgrepo-com.svg" alt="Celebration" style="width: 20px; height: 20px; vertical-align: middle;">';
                document.getElementById('oneInstruction').style.background = '#00b894';

                if (oneSoundEnabled) {
                    const successSound = new AudioContext();
                    const oscillator = successSound.createOscillator();
                    const gainNode = successSound.createGain();
                    oscillator.connect(gainNode);
                    gainNode.connect(successSound.destination);
                    oscillator.frequency.setValueAtTime(880, successSound.currentTime);
                    gainNode.gain.setValueAtTime(0.1, successSound.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, successSound.currentTime + 0.5);
                    oscillator.start(successSound.currentTime);
                    oscillator.stop(successSound.currentTime + 0.5);
                }
            }
        }

        function oneCreateConfetti() {
            const colors = ['#ffd700', '#ff6b6b', '#1e1e1e', '#00d2d3', '#a8e6cf'];
            for (let i = 0; i < 30; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'one-confetti-piece';
                    confetti.style.left = Math.random() * 100 + '%';
                    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.animationDelay = Math.random() * 0.5 + 's';
                    document.body.appendChild(confetti);
                    setTimeout(() => confetti.remove(), 3000);
                }, i * 30);
            }
        }

        // Event listeners
        document.getElementById('oneCloseBtn').onclick = () => {
            // Cancel speech when closing
            if ('speechSynthesis' in window) {
                speechSynthesis.cancel();
            }
            oneModal.remove();
            oneShowNumberMenu();
        };

        document.getElementById('oneSoundBtn').onclick = () => {
            oneSoundEnabled = !oneSoundEnabled;
            document.getElementById('oneSoundBtn').innerHTML = oneSoundEnabled ? '<img src="images/speaker-svgrepo-com.svg" alt="Sound" style="width: 20px; height: 20px; vertical-align: middle;"> Sound ON' : '<img src="images/muted-speaker-svgrepo-com.svg" alt="Muted" style="width: 20px; height: 20px; vertical-align: middle;"> Sound OFF';
        };

        document.getElementById('oneSpeakBtn').onclick = () => oneSpeakNumber();

        document.getElementById('oneClearBtn').onclick = () => {
            oneClearCanvas();
            document.getElementById('oneInstruction').textContent = oneInstructions[oneCurrentNumber];
            document.getElementById('oneInstruction').style.background = '#4ecdc4';
        };

        document.getElementById('onePrevBtn').onclick = () => {
            // Cancel current speech
            if ('speechSynthesis' in window) {
                speechSynthesis.cancel();
            }
            if (oneCurrentNumber > 1) {
                oneUpdateDisplay(oneCurrentNumber - 1, true); // Pass true to speak
            }
        };

        document.getElementById('oneNextBtn').onclick = () => {
            // Cancel current speech
            if ('speechSynthesis' in window) {
                speechSynthesis.cancel();
            }
            if (oneCurrentNumber < 20) {
                oneUpdateDisplay(oneCurrentNumber + 1, true); // Pass true to speak
            }
        };

        // Canvas events
        oneCanvas.addEventListener('mousedown', (e) => {
            oneIsDrawing = true;
            oneDraw(e);
        });

        oneCanvas.addEventListener('mousemove', oneDraw);

        oneCanvas.addEventListener('mouseup', () => {
            if (oneIsDrawing) {
                oneIsDrawing = false;
                oneCheckCompletion();
            }
        });

        oneCanvas.addEventListener('mouseleave', () => {
            oneIsDrawing = false;
        });

        // Touch events
        oneCanvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            oneIsDrawing = true;
            const touch = e.touches[0];
            const touchEvent = {
                clientX: touch.clientX,
                clientY: touch.clientY
            };
            oneDraw(touchEvent);
        });

        oneCanvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (oneIsDrawing) {
                const touch = e.touches[0];
                const touchEvent = {
                    clientX: touch.clientX,
                    clientY: touch.clientY
                };
                oneDraw(touchEvent);
            }
        });

        oneCanvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            if (oneIsDrawing) {
                oneIsDrawing = false;
                oneCheckCompletion();
            }
        });

        // Initialize
        oneUpdateDisplay(oneCurrentNumber, false);
        setTimeout(() => oneSpeakNumber(), 500);
    }
    // Example for oneLaunchCountingGame completion:
    function updateGameScore(levelIndex, gameIndex, earnedScore) {
        const level = gameState.levels[levelIndex];
        const game = level.games[gameIndex];

        // Update game score
        const newScore = Math.min(game.score + earnedScore, game.maxScore);
        const pointsEarned = newScore - game.score;
        game.score = newScore;

        // Calculate level score
        const levelScore = level.games.reduce((sum, g) => sum + g.score, 0);
        level.score = levelScore;

        const completionPercentage = (levelScore / level.maxScore) * 100;

        // Check for 70% completion
        if (completionPercentage >= level.requiredScore && !level.completed) {
            level.completed = true;
            level.status = 'completed';

            // Unlock next level
            if (levelIndex < gameState.levels.length - 1) {
                const nextLevel = gameState.levels[levelIndex + 1];
                if (nextLevel.status === 'locked') {
                    nextLevel.status = 'unlocked';
                    createConfetti();
                    setTimeout(() => {
                        alert(`🎉 Amazing Achievement! \n\nYou've scored ${Math.round(completionPercentage)}% in Level ${level.level}!\n\n🔓 Level ${nextLevel.level}: "${nextLevel.title}" is now UNLOCKED!`);
                    }, 500);
                }
            }
        }

        saveProgress();
        renderLevels();

        return { pointsEarned, levelScore, completionPercentage };
    }
    // ===== START: Show Number Menu First =====
    oneShowNumberMenu();
}
// level 1 - 2
function twoLaunchRecognitionGame(levelIndex, gameIndex) {
    // Number words mapping
    const twoNumberWords = {
        1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five',
        6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten',
        11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen', 15: 'fifteen',
        16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen', 20: 'twenty'
    };

    // Game state
    let twoGameState = {
        score: 0,
        lives: 3,
        currentNumber: null,
        startTime: null,
        timerInterval: null,
        numbersPlayed: [],
        correctAnswers: 0,
        isGameActive: false
    };

    // Initialize Speech Synthesis
    const twoSynth = window.speechSynthesis;

    // Create modal HTML
    const twoModal = document.createElement('div');
    twoModal.className = 'two-recognition-modal active';
    twoModal.id = 'twoRecognitionModal';
    twoModal.innerHTML = `
        <div class="two-modal-container">
            <button class="two-close-button" onclick="twoCloseGame()"><img src="images/cross-mark-svgrepo-com.svg" alt="Close" style="width: 25px; height: 25px;"></button>
            
            <div class="two-game-header">
                <h2 class="two-game-title"><img src="images/sparkles-svgrepo-com.svg" alt="Stars" style="width: 30px; height: 30px; vertical-align: middle;"> Number Recognition <img src="images/sparkles-svgrepo-com.svg" alt="Stars" style="width: 30px; height: 30px; vertical-align: middle;"></h2>
                <p class="two-game-subtitle">Listen and choose the correct number!</p>
            </div>

            <div class="two-score-display">
                <div class="two-score-text">Score: <span id="twoScore">0</span>/20</div>
                <div class="two-lives-container" id="twoLivesContainer">
                    <span class="two-heart">❤️</span>
                    <span class="two-heart">❤️</span>
                    <span class="two-heart">❤️</span>
                </div>
            </div>

            <div class="two-game-area">
                <button class="two-sound-button" onclick="twoPlayCurrentSound()">
                    <img src="images/speaker-svgrepo-com.svg" alt="Sound" style="width: 40px; height: 40px;">
                </button>

                <div class="two-options-grid" id="twoOptionsGrid"></div>

                <div class="two-control-buttons">
                    <button class="two-control-btn" onclick="twoQuitGame()">Quit Game</button>
                </div>
            </div>
        </div>

        <div class="two-overlay" id="twoOverlay"></div>
        <div class="two-result-card" id="twoResultCard">
            <h2 class="two-result-title" id="twoResultTitle">Great Job!</h2>
            <div class="two-stars-container" id="twoStarsContainer">
                <span class="two-star">☆</span>
                <span class="two-star">☆</span>
                <span class="two-star">☆</span>
            </div>
            <div class="two-result-stats">
                <div>Score: <span id="twoFinalScore">0</span>/20</div>
                <div>Correct Answers: <span id="twoCorrectAnswers">0</span></div>
            </div>
            <button class="two-play-again-btn" onclick="twoResetGame()">Play Again</button>
        </div>

        <div class="two-confetti-container" id="twoConfettiContainer"></div>
    `;

    document.body.appendChild(twoModal);

    // Speak number function
    function twoSpeakNumber(number) {
        if (twoSynth.speaking) {
            twoSynth.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(twoNumberWords[number]);
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        utterance.volume = 0.9;

        const voices = twoSynth.getVoices();
        const preferredVoice = voices.find(voice =>
            voice.name.includes('Female') || voice.name.includes('Google UK English Female')
        );

        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        twoSynth.speak(utterance);
    }

    // Start game
    function twoStartGame() {
        twoGameState.isGameActive = true;
        twoGameState.startTime = Date.now();
        twoGameState.numbersPlayed = [];
        twoGameState.score = 0;
        twoGameState.lives = 3;
        twoGameState.correctAnswers = 0;

        twoUpdateDisplay();
        twoNextRound();
    }

    // Update display
    function twoUpdateDisplay() {
        document.getElementById('twoScore').textContent = twoGameState.score;

        const livesContainer = document.getElementById('twoLivesContainer');
        livesContainer.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const heart = document.createElement('span');
            heart.className = 'two-heart';
            heart.textContent = i < twoGameState.lives ? '❤️' : '💔';
            livesContainer.appendChild(heart);
        }
    }

    // Next round
    function twoNextRound() {
        if (twoGameState.numbersPlayed.length >= 20 || twoGameState.lives <= 0) {
            twoEndGame();
            return;
        }

        const availableNumbers = [];
        for (let i = 1; i <= 20; i++) {
            if (!twoGameState.numbersPlayed.includes(i)) {
                availableNumbers.push(i);
            }
        }

        if (availableNumbers.length === 0) {
            twoEndGame();
            return;
        }

        twoGameState.currentNumber = availableNumbers[Math.floor(Math.random() * availableNumbers.length)];
        twoGenerateOptions();

        setTimeout(() => {
            twoSpeakNumber(twoGameState.currentNumber);
        }, 500);
    }

    // Generate options
    function twoGenerateOptions() {
        const optionsGrid = document.getElementById('twoOptionsGrid');
        optionsGrid.innerHTML = '';

        const options = [twoGameState.currentNumber];
        const availableForOptions = [];

        for (let i = 1; i <= 20; i++) {
            if (i !== twoGameState.currentNumber && !twoGameState.numbersPlayed.includes(i)) {
                availableForOptions.push(i);
            }
        }

        if (availableForOptions.length < 3) {
            for (let i = 1; i <= 20; i++) {
                if (i !== twoGameState.currentNumber) {
                    availableForOptions.push(i);
                }
            }
        }

        availableForOptions.sort(() => Math.random() - 0.5);
        for (let i = 0; i < 3 && i < availableForOptions.length; i++) {
            if (!options.includes(availableForOptions[i])) {
                options.push(availableForOptions[i]);
            }
        }

        options.sort(() => Math.random() - 0.5);

        options.forEach(num => {
            const button = document.createElement('button');
            button.className = 'two-option-button';
            button.textContent = twoNumberWords[num].toUpperCase();
            button.onclick = () => twoCheckAnswer(num, button);
            optionsGrid.appendChild(button);
        });
    }

    // Check answer
    function twoCheckAnswer(selectedNumber, buttonElement) {
        if (!twoGameState.isGameActive) return;

        const buttons = document.querySelectorAll('.two-option-button');
        buttons.forEach(btn => btn.disabled = true);

        if (selectedNumber === twoGameState.currentNumber) {
            buttonElement.classList.add('correct');
            twoGameState.score++;
            twoGameState.correctAnswers++;
            twoGameState.numbersPlayed.push(twoGameState.currentNumber);
            twoUpdateDisplay();

            setTimeout(() => {
                twoNextRound();
            }, 1500);
        } else {
            buttonElement.classList.add('wrong');
            twoGameState.lives--;
            twoGameState.numbersPlayed.push(twoGameState.currentNumber);
            twoUpdateDisplay();

            setTimeout(() => {
                if (twoGameState.lives <= 0) {
                    twoEndGame();
                } else {
                    twoNextRound();
                }
            }, 1500);
        }
    }

    // End game
    function twoEndGame() {
        twoGameState.isGameActive = false;

        // Update score in main game
        const currentScore = gameState.levels[levelIndex].games[gameIndex].score;
        const earnedScore = twoGameState.score * 1.25; // 20 questions = 25 points max
        const newScore = Math.max(currentScore, Math.round(earnedScore));

        gameState.levels[levelIndex].games[gameIndex].score = newScore;

        const levelScore = gameState.levels[levelIndex].games.reduce((sum, g) => sum + g.score, 0);
        gameState.levels[levelIndex].score = levelScore;

        saveProgress();
        renderLevels();

        // Show result
        const percentage = (twoGameState.score / 20) * 100;
        let stars = 0;
        let title = '';

        if (percentage >= 80) {
            stars = 3;
            title = 'WONDERFUL!';
        } else if (percentage >= 50) {
            stars = 2;
            title = 'GOOD JOB!';
        } else if (percentage >= 30) {
            stars = 1;
            title = 'NICE TRY!';
        } else {
            stars = 0;
            title = 'KEEP TRYING!';
        }

        twoShowResultCard(stars, title);
    }

    // Show result card
    function twoShowResultCard(stars, title) {
        document.getElementById('twoResultTitle').textContent = title;
        document.getElementById('twoFinalScore').textContent = twoGameState.score;
        document.getElementById('twoCorrectAnswers').textContent = twoGameState.correctAnswers;

        const starsElements = document.querySelectorAll('.two-star');
        starsElements.forEach((star, index) => {
            setTimeout(() => {
                if (index < stars) {
                    star.textContent = '★';
                    star.classList.add('filled');
                } else {
                    star.textContent = '☆';
                    star.classList.remove('filled');
                }
            }, index * 300);
        });

        document.getElementById('twoOverlay').style.display = 'block';
        document.getElementById('twoResultCard').style.display = 'block';

        if (stars >= 2) {
            twoShowConfetti();
        }
    }

    // Show confetti
    function twoShowConfetti() {
        const confettiContainer = document.getElementById('twoConfettiContainer');
        confettiContainer.style.display = 'block';

        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#6bcf7f', '#ff6ec7'];

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'two-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confettiContainer.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }, i * 50);
        }

        setTimeout(() => {
            confettiContainer.style.display = 'none';
        }, 5000);
    }

    // Play current sound
    window.twoPlayCurrentSound = function () {
        if (twoGameState.currentNumber) {
            twoSpeakNumber(twoGameState.currentNumber);
        }
    };

    // Quit game
    window.twoQuitGame = function () {
        if (confirm('Are you sure you want to quit?')) {
            twoCloseGame();
        }
    };

    // Close game
    window.twoCloseGame = function () {
        if (twoSynth.speaking) {
            twoSynth.cancel();
        }
        const modal = document.getElementById('twoRecognitionModal');
        if (modal) {
            modal.remove();
        }
        closeGameModal();
        showGameSelectionModal(gameState.levels[levelIndex], levelIndex);
    };

    // Reset game
    window.twoResetGame = function () {
        document.getElementById('twoOverlay').style.display = 'none';
        document.getElementById('twoResultCard').style.display = 'none';

        document.querySelectorAll('.two-star').forEach(star => {
            star.classList.remove('filled');
            star.textContent = '☆';
        });

        twoGameState = {
            score: 0,
            lives: 3,
            currentNumber: null,
            startTime: null,
            timerInterval: null,
            numbersPlayed: [],
            correctAnswers: 0,
            isGameActive: false
        };

        twoUpdateDisplay();
        twoStartGame();
    };

    // Load voices
    if (twoSynth.onvoiceschanged !== undefined) {
        twoSynth.onvoiceschanged = () => {
            twoSynth.getVoices();
        };
    }
    // Example for oneLaunchCountingGame completion:
    function updateGameScore(levelIndex, gameIndex, earnedScore) {
        const level = gameState.levels[levelIndex];
        const game = level.games[gameIndex];

        // Update game score
        const newScore = Math.min(game.score + earnedScore, game.maxScore);
        const pointsEarned = newScore - game.score;
        game.score = newScore;

        // Calculate level score
        const levelScore = level.games.reduce((sum, g) => sum + g.score, 0);
        level.score = levelScore;

        const completionPercentage = (levelScore / level.maxScore) * 100;

        // Check for 70% completion
        if (completionPercentage >= level.requiredScore && !level.completed) {
            level.completed = true;
            level.status = 'completed';

            // Unlock next level
            if (levelIndex < gameState.levels.length - 1) {
                const nextLevel = gameState.levels[levelIndex + 1];
                if (nextLevel.status === 'locked') {
                    nextLevel.status = 'unlocked';
                    createConfetti();
                    setTimeout(() => {
                        alert(`🎉 Amazing Achievement! \n\nYou've scored ${Math.round(completionPercentage)}% in Level ${level.level}!\n\n🔓 Level ${nextLevel.level}: "${nextLevel.title}" is now UNLOCKED!`);
                    }, 500);
                }
            }
        }

        saveProgress();
        renderLevels();

        return { pointsEarned, levelScore, completionPercentage };
    }
    // Start the game
    twoStartGame();
}
// level 1 - 3
// level 1 - 3 - Shapes Basics Game
function threeLaunchShapesGame(levelIndex, gameIndex) {
    // ===== SHAPES DATA =====
    const threeShapes2D = [
        {
            id: 1,
            name: "Square",
            description: "A shape with four equal sides and four right angles",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <rect x="10" y="10" width="80" height="80" fill="#ff6b6b" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 2,
            name: "Circle",
            description: "A round shape with all points at the same distance from the center",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <circle cx="50" cy="50" r="40" fill="#4ecdc4" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 3,
            name: "Triangle",
            description: "A shape with three sides and three angles",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <polygon points="50,10 90,90 10,90" fill="#ffd166" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 4,
            name: "Rectangle",
            description: "A shape with four sides and four right angles",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <rect x="15" y="25" width="70" height="50" fill="#ff9e6d" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 5,
            name: "Pentagon",
            description: "A shape with five sides and five angles",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <polygon points="50,10 90,35 75,85 25,85 10,35" fill="#06d6a0" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 6,
            name: "Hexagon",
            description: "A shape with six sides and six angles",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <polygon points="50,10 85,25 85,75 50,90 15,75 15,25" fill="#6a11cb" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 7,
            name: "Octagon",
            description: "A shape with eight sides and eight angles",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <polygon points="30,10 70,10 90,30 90,70 70,90 30,90 10,70 10,30" fill="#ff6b6b" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 8,
            name: "Oval",
            description: "An elongated circle shape",
            svg: `<svg viewBox="0 0 100 100" width="60" height="60">
                <ellipse cx="50" cy="50" rx="40" ry="25" fill="#4ecdc4" stroke="#333" stroke-width="2"/>
            </svg>`,
        },
    ];

    const threeShapes3D = [
        {
            id: 1,
            name: "Cube",
            description: "A solid shape with six equal square faces",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <polygon points="40,40 80,40 80,80 40,80" fill="#7b2ff7" stroke="#222" stroke-width="2"/>
                <polygon points="40,40 60,20 100,20 80,40" fill="#9359ff" stroke="#222" stroke-width="2"/>
                <polygon points="80,40 100,20 100,60 80,80" fill="#5b1ee8" stroke="#222" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 2,
            name: "Sphere",
            description: "A perfectly round 3D shape like a ball",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <defs>
                    <radialGradient id="three-sphereLight" cx="35%" cy="35%" r="60%">
                        <stop offset="0%" stop-color="#fff"/>
                        <stop offset="70%" stop-color="#ffad66"/>
                        <stop offset="100%" stop-color="#ff7b47"/>
                    </radialGradient>
                </defs>
                <circle cx="60" cy="60" r="40" fill="url(#three-sphereLight)" stroke="#222" stroke-width="1.5"/>
                <ellipse cx="60" cy="60" rx="40" ry="15" fill="none" stroke="#444" stroke-width="1" opacity="0.6"/>
            </svg>`,
        },
        {
            id: 3,
            name: "Cylinder",
            description: "A shape with two parallel circular bases and a curved surface",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <ellipse cx="60" cy="30" rx="35" ry="10" fill="#06d6a0" stroke="#222" stroke-width="2"/>
                <rect x="25" y="30" width="70" height="50" fill="#04b486" stroke="#222" stroke-width="2"/>
                <ellipse cx="60" cy="80" rx="35" ry="10" fill="#039e73" stroke="#222" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 4,
            name: "Cone",
            description: "A shape with a circular base and a pointed top",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <ellipse cx="60" cy="85" rx="35" ry="10" fill="#ffd166" stroke="#222" stroke-width="2"/>
                <polygon points="60,20 95,85 25,85" fill="#ffb703" stroke="#222" stroke-width="2"/>
                <ellipse cx="60" cy="85" rx="35" ry="10" fill="none" stroke="#222" stroke-width="1" opacity="0.5"/>
            </svg>`,
        },
        {
            id: 5,
            name: "Pyramid",
            description: "A solid with a polygon base and triangular sides meeting at a vertex",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <polygon points="30,90 90,90 70,105 50,105" fill="#e63946" stroke="#222" stroke-width="2"/>
                <polygon points="30,90 60,30 50,105" fill="#ff6b6b" stroke="#222" stroke-width="2"/>
                <polygon points="90,90 60,30 70,105" fill="#c72c41" stroke="#222" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 6,
            name: "Cuboid",
            description: "A box-shaped solid with rectangular faces",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <polygon points="35,45 85,45 85,85 35,85" fill="#48cae4" stroke="#222" stroke-width="2"/>
                <polygon points="35,45 55,25 105,25 85,45" fill="#00b4d8" stroke="#222" stroke-width="2"/>
                <polygon points="85,45 105,25 105,65 85,85" fill="#0077b6" stroke="#222" stroke-width="2"/>
            </svg>`,
        },
        {
            id: 7,
            name: "Prism",
            description: "A solid with two identical polygon ends and flat sides",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <polygon points="35,40 85,60 35,80" fill="#8338ec" stroke="#222" stroke-width="2"/>
                <polygon points="55,30 105,50 55,70" fill="#7a2cf1" stroke="#222" stroke-width="2"/>
                <polygon points="35,40 55,30 105,50 85,60" fill="#5a1db8" stroke="#222" stroke-width="2" opacity="0.9"/>
            </svg>`,
        },
        {
            id: 8,
            name: "Torus",
            description: "A doughnut-shaped 3D solid",
            svg: `<svg viewBox="0 0 120 120" width="60" height="60">
                <defs>
                    <radialGradient id="three-donutGrad" cx="50%" cy="50%" r="45%">
                        <stop offset="0%" stop-color="#fff"/>
                        <stop offset="70%" stop-color="#ffad66"/>
                        <stop offset="100%" stop-color="#ff7b47"/>
                    </radialGradient>
                </defs>
                <circle cx="60" cy="60" r="35" fill="url(#three-donutGrad)" stroke="#222" stroke-width="2"/>
                <circle cx="60" cy="60" r="18" fill="#fafafa" stroke="#222" stroke-width="1.5"/>
            </svg>`,
        },
    ];

    // ===== GAME STATE =====
    let threeGameState = {
        currentView: 'menu',
        selectedShape: null,
        selectedName: null,
        matchedPairs: 0,
        totalPairs: 0,
        currentRound: 0,
        matchingRounds: [],
        infoScore: 0,
        gamesScore: 0,
        totalScore: 0,
        maxScore: 25
    };

    // ===== LOAD SAVED SCORE =====
    const threeStorageKey = `three-shapes-score-L${levelIndex}-G${gameIndex}`;
    threeGameState.infoScore = parseInt(localStorage.getItem(`${threeStorageKey}-info`) || '0');
    threeGameState.gamesScore = parseInt(localStorage.getItem(`${threeStorageKey}-games`) || '0');
    threeGameState.totalScore = threeGameState.infoScore + threeGameState.gamesScore;

    // ===== CREATE MAIN MODAL =====
    const threeModal = document.createElement('div');
    threeModal.className = 'three-shapes-modal active';
    threeModal.id = 'threeShapesModal';
    threeModal.innerHTML = `
        <div class="three-modal-container">
            <button class="three-close-btn" id="threeCloseBtn"><img src="images/cross-mark-svgrepo-com.svg" alt="Close" style="width: 25px; height: 25px;"></button>
            
            <!-- Main Menu -->
            <div class="three-menu-view" id="threeMenuView">
                <div class="three-menu-header">
                    <h2 class="three-menu-title"><img src="images/large-blue-diamond-svgrepo-com.svg" alt="Diamond" style="width: 30px; height: 30px; vertical-align: middle;"> Shapes Learning Adventure <img src="images/large-blue-diamond-svgrepo-com.svg" alt="Diamond" style="width: 30px; height: 30px; vertical-align: middle;"></h2>
                    <p class="three-menu-subtitle">Explore 2D and 3D shapes with fun games!</p>
                    <div class="three-score-display">
                        <span class="three-score-label">Your Score:</span>
                        <span class="three-score-value" id="threeScoreValue">${threeGameState.totalScore} / ${threeGameState.maxScore}</span>
                    </div>
                </div>

                <div class="three-cards-container">
                    <div class="three-card" id="threeCardInfo">
                        <div class="three-card-icon"><img src="images/books-svgrepo-com.svg" alt="Books" style="width: 60px; height: 60px;"></div>
                        <h3 class="three-card-title">Shapes Info</h3>
                        <p class="three-card-desc">Learn about 2D and 3D shapes</p>
                        <div class="three-shape-preview">
                            ${threeShapes2D[0].svg}
                            ${threeShapes2D[1].svg}
                            ${threeShapes3D[0].svg}
                        </div>
                    </div>

                    <div class="three-card" id="threeCardGames">
                        <div class="three-card-icon"><img src="images/video-game-svgrepo-com.svg" alt="Games" style="width: 60px; height: 60px;"></div>
                        <h3 class="three-card-title">Games</h3>
                        <p class="three-card-desc">Play matching games and puzzles</p>
                        <div class="three-shape-preview">
                            <div><img src="images/bullseye-svgrepo-com.svg" alt="Target" style="width: 40px; height: 40px;"></div>
<div><img src="images/puzzle-piece-svgrepo-com.svg" alt="Puzzle" style="width: 40px; height: 40px;"></div>
<div><img src="images/star-gold-orange-svgrepo-com.svg" alt="Star" style="width: 40px; height: 40px;"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Info Page -->
            <div class="three-info-view hidden" id="threeInfoView">
                <button class="three-back-btn" id="threeBackFromInfo">← Back</button>
                <h2 class="three-page-title">All About Shapes</h2>

                <div class="three-section">
                    <h3 class="three-section-title">What are 2D Shapes?</h3>
                    <p class="three-section-text">2D shapes are flat shapes that have only two dimensions - length and width. They have no thickness or depth. You can draw them on paper!</p>
                    
                    <div class="three-shapes-grid" id="three2DGrid"></div>
                </div>

                <div class="three-section">
                    <h3 class="three-section-title">What are 3D Shapes? 🧊</h3>
                    <p class="three-section-text">3D shapes are solid shapes that have three dimensions - length, width, and height. They have thickness and can be held in your hand!</p>
                    
                    <div class="three-shapes-grid" id="three3DGrid"></div>
                </div>

                <div class="three-quick-exercise">
                    <h3>Quick Exercise <img src="images/man-running-light-skin-tone-svgrepo-com.svg" alt="Running" style="width: 25px; height: 25px; vertical-align: middle;"></h3>
                    <button class="three-exercise-btn" id="threeQuickMatch">Start Matching Game</button>
                    <button class="three-finish-btn" id="threeFinishInfoBtn"><img src="images/check-mark-button-svgrepo-com.svg" alt="Check" style="width: 20px; height: 20px; vertical-align: middle;"> Finish</button>
                </div>
            </div>

            <!-- Games Page -->
            <div class="three-games-view hidden" id="threeGamesView">
                <button class="three-back-btn" id="threeBackFromGames">← Back</button>
                <h2 class="three-page-title">Shapes Games</h2>

                <div class="three-game-option" id="threeStartMatching">
                    <div class="three-game-icon"><img src="images/puzzle-piece-svgrepo-com.svg" alt="Puzzle" style="width: 50px; height: 50px;"></div>
                    <div>
                        <h3>Matching Game</h3>
                        <p>Match shapes with their correct names</p>
                    </div>
                </div>
            </div>

            <!-- Matching Game -->
            <div class="three-matching-view hidden" id="threeMatchingView">
                <button class="three-back-btn" id="threeBackFromMatching">← Back</button>
                <h2 class="three-page-title" id="threeMatchingTitle">Shapes Matching - Round 1</h2>

                <div class="three-matching-instructions">
                    <p>Click on a shape on the left and its name on the right to make a match!</p>
                </div>

                <div class="three-progress-container">
                    <div class="three-progress-label">
                        <span>Progress</span>
                        <span id="threeProgressText">0/0</span>
                    </div>
                    <div class="three-progress-bar">
                        <div class="three-progress-fill" id="threeProgressFill"></div>
                    </div>
                </div>

                <div class="three-matching-area">
                    <div class="three-matching-column">
                        <h3>Shapes</h3>
                        <div id="threeMatchingShapes"></div>
                    </div>
                    <div class="three-matching-column">
                        <h3>Names</h3>
                        <div id="threeMatchingNames"></div>
                    </div>
                </div>

                <div class="three-feedback" id="threeFeedback"></div>
                <button class="three-next-btn" id="threeNextRound">Next Round</button>
            </div>

            <!-- Success Celebration -->
            <div class="three-celebration hidden" id="threeCelebration">
                <div class="three-celebration-content">
                    <h2 id="threeCelebrationTitle"><img src="images/party-popper-svgrepo-com.svg" alt="Party" style="width: 30px; height: 30px; vertical-align: middle;"> Congratulations! <img src="images/party-popper-svgrepo-com.svg" alt="Party" style="width: 30px; height: 30px; vertical-align: middle;"></h2>
                    <p id="threeCelebrationMessage">You've completed the game!</p>
                    <button class="three-celebration-btn" id="threeCelebrationClose">Continue</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(threeModal);

    // ===== HELPER FUNCTIONS =====
    function threeShowView(viewName) {
        document.getElementById('threeMenuView').classList.add('hidden');
        document.getElementById('threeInfoView').classList.add('hidden');
        document.getElementById('threeGamesView').classList.add('hidden');
        document.getElementById('threeMatchingView').classList.add('hidden');

        if (viewName === 'menu') {
            document.getElementById('threeMenuView').classList.remove('hidden');
        } else if (viewName === 'info') {
            document.getElementById('threeInfoView').classList.remove('hidden');
            threePopulateShapesGrid();
        } else if (viewName === 'games') {
            document.getElementById('threeGamesView').classList.remove('hidden');
        } else if (viewName === 'matching') {
            document.getElementById('threeMatchingView').classList.remove('hidden');
        }
    }

    function threePopulateShapesGrid() {
        const grid2D = document.getElementById('three2DGrid');
        const grid3D = document.getElementById('three3DGrid');

        grid2D.innerHTML = threeShapes2D.map(shape => `
            <div class="three-shape-item">
                <div class="three-shape-svg">${shape.svg}</div>
                <h4>${shape.name}</h4>
                <p>${shape.description}</p>
            </div>
        `).join('');

        grid3D.innerHTML = threeShapes3D.map(shape => `
            <div class="three-shape-item">
                <div class="three-shape-svg">${shape.svg}</div>
                <h4>${shape.name}</h4>
                <p>${shape.description}</p>
            </div>
        `).join('');
    }

    function threePrepareRounds() {
        const allShapes = [...threeShapes2D, ...threeShapes3D];
        threeGameState.matchingRounds = [
            { name: 'Round 1: Basic Shapes', shapes: allShapes.sort(() => 0.5 - Math.random()).slice(0, 4) },
            { name: 'Round 2: More Shapes', shapes: allShapes.sort(() => 0.5 - Math.random()).slice(0, 4) },
            { name: 'Round 3: Advanced Shapes', shapes: allShapes.sort(() => 0.5 - Math.random()).slice(0, 4) }
        ];
    }

    function threeStartMatching() {
        threeGameState.currentRound = 0;
        threePrepareRounds();
        threeShowView('matching');
        threeCreateMatchingRound();
    }

    function threeCreateMatchingRound() {
        const round = threeGameState.matchingRounds[threeGameState.currentRound];
        document.getElementById('threeMatchingTitle').textContent = `Shapes Matching - ${round.name}`;

        const shapesContainer = document.getElementById('threeMatchingShapes');
        const namesContainer = document.getElementById('threeMatchingNames');

        shapesContainer.innerHTML = '';
        namesContainer.innerHTML = '';
        document.getElementById('threeFeedback').textContent = '';
        document.getElementById('threeFeedback').className = 'three-feedback';

        threeGameState.selectedShape = null;
        threeGameState.selectedName = null;
        threeGameState.matchedPairs = 0;
        threeGameState.totalPairs = round.shapes.length;

        // Remove existing lines
        document.querySelectorAll('.three-matching-line-container').forEach(el => el.remove());

        round.shapes.forEach(shape => {
            const shapeEl = document.createElement('div');
            shapeEl.className = 'three-matching-item';
            shapeEl.innerHTML = `<div class="three-matching-shape">${shape.svg}</div>`;
            shapeEl.dataset.name = shape.name;
            shapeEl.onclick = () => threeSelectShape(shapeEl);
            shapesContainer.appendChild(shapeEl);
        });

        const shuffledNames = [...round.shapes].sort(() => 0.5 - Math.random());
        shuffledNames.forEach(shape => {
            const nameEl = document.createElement('div');
            nameEl.className = 'three-matching-item';
            nameEl.innerHTML = `<div class="three-matching-name">${shape.name}</div>`;
            nameEl.dataset.name = shape.name;
            nameEl.onclick = () => threeSelectName(nameEl);
            namesContainer.appendChild(nameEl);
        });

        threeUpdateProgress();
    }

    function threeSelectShape(element) {
        if (element.classList.contains('matched')) return;

        document.querySelectorAll('.three-matching-item.selected').forEach(el => {
            el.classList.remove('selected');
        });

        element.classList.add('selected');
        threeGameState.selectedShape = element;

        if (threeGameState.selectedShape && threeGameState.selectedName) {
            threeCheckMatch();
        }
    }

    function threeSelectName(element) {
        if (element.classList.contains('matched')) return;

        document.querySelectorAll('.three-matching-item.selected').forEach(el => {
            el.classList.remove('selected');
        });

        element.classList.add('selected');
        threeGameState.selectedName = element;

        if (threeGameState.selectedShape && threeGameState.selectedName) {
            threeCheckMatch();
        }
    }

    function threeCheckMatch() {
        const shapeName = threeGameState.selectedShape.dataset.name;
        const nameName = threeGameState.selectedName.dataset.name;
        const feedback = document.getElementById('threeFeedback');

        if (shapeName === nameName) {
            threeGameState.selectedShape.classList.add('matched');
            threeGameState.selectedName.classList.add('matched');
            feedback.textContent = 'Great match!';
            feedback.className = 'three-feedback success';
            threeGameState.matchedPairs++;

            threeDrawLine(threeGameState.selectedShape, threeGameState.selectedName);
            threeUpdateProgress();

            const pointsPerMatch = 15 / 12; // 3 rounds × 4 matches = 15 points max
            threeGameState.gamesScore = Math.min(
                threeGameState.gamesScore + Math.ceil(pointsPerMatch),
                15
            );
            threeGameState.totalScore = threeGameState.infoScore + threeGameState.gamesScore;
            threeUpdateScoreDisplay();

        } else {
            feedback.textContent = 'Try again!';
            feedback.className = 'three-feedback error';

            setTimeout(() => {
                threeGameState.selectedShape.classList.remove('selected');
                threeGameState.selectedName.classList.remove('selected');
                threeGameState.selectedShape = null;
                threeGameState.selectedName = null;
            }, 1000);
        }

        threeGameState.selectedShape = null;
        threeGameState.selectedName = null;
    }
    function threeFinishInfo() {
        // Award 10 points for reading info (one-time only)
        if (threeGameState.infoScore === 0) {
            threeGameState.infoScore = 10;
            threeGameState.totalScore = threeGameState.infoScore + threeGameState.gamesScore;
            threeUpdateScoreDisplay();

            alert('Great Job!\n\n+10 points for learning about shapes!\n\nNow try the matching game to earn more points!');
        } else {
            alert('📚 You already completed the Shapes Info section!\n\nYour Info Score: 10/10\n\nPlay games to earn more points! 🎯');
        }

        threeShowView('menu');
    }
    function threeDrawLine(shapeEl, nameEl) {
        const matchingArea = document.querySelector('.three-matching-area');
        const shapeRect = shapeEl.getBoundingClientRect();
        const nameRect = nameEl.getBoundingClientRect();
        const areaRect = matchingArea.getBoundingClientRect();

        const startX = shapeRect.right - areaRect.left;
        const startY = shapeRect.top + shapeRect.height / 2 - areaRect.top;
        const endX = nameRect.left - areaRect.left;
        const endY = nameRect.top + nameRect.height / 2 - areaRect.top;

        const controlX1 = startX + (endX - startX) * 0.3;
        const controlY1 = startY;
        const controlX2 = endX - (endX - startX) * 0.3;
        const controlY2 = endY;

        const pathData = `M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`;

        const lineContainer = document.createElement('div');
        lineContainer.className = 'three-matching-line-container';

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.style.position = 'absolute';
        svg.style.left = '0';
        svg.style.top = '0';

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('class', 'three-matching-line-path');
        path.setAttribute('stroke-dasharray', '500');
        path.setAttribute('stroke-dashoffset', '500');

        svg.appendChild(path);
        lineContainer.appendChild(svg);
        matchingArea.appendChild(lineContainer);

        setTimeout(() => {
            path.style.transition = 'stroke-dashoffset 1s ease-in-out';
            path.style.strokeDashoffset = '0';
        }, 100);
    }

    function threeUpdateProgress() {
        document.getElementById('threeProgressText').textContent =
            `${threeGameState.matchedPairs}/${threeGameState.totalPairs}`;
        document.getElementById('threeProgressFill').style.width =
            `${(threeGameState.matchedPairs / threeGameState.totalPairs) * 100}%`;

        if (threeGameState.matchedPairs === threeGameState.totalPairs) {
            if (threeGameState.currentRound < threeGameState.matchingRounds.length - 1) {
                document.getElementById('threeFeedback').textContent = 'Round completed! 🎉';
                document.getElementById('threeFeedback').className = 'three-feedback success';
            } else {
                threeShowCelebration('Amazing! You completed all rounds!');
            }
        }
    }

    function threeUpdateScoreDisplay() {
        document.getElementById('threeScoreValue').textContent =
            `${threeGameState.totalScore} / ${threeGameState.maxScore}`;
    }

    function threeShowCelebration(message) {
        document.getElementById('threeCelebrationMessage').textContent = message;
        document.getElementById('threeCelebration').classList.remove('hidden');
        threeCreateConfetti();
    }

    function threeCreateConfetti() {
        const colors = ['#ffd700', '#ff6b6b', '#1e1e1e', '#00d2d3', '#a8e6cf'];
        const container = document.querySelector('.three-modal-container');

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'three-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }, i * 30);
        }
    }

    function threeSaveScore() {
        // Save to localStorage
        localStorage.setItem(threeStorageKey, threeGameState.totalScore);
        localStorage.setItem(`${threeStorageKey}-info`, threeGameState.infoScore);
        localStorage.setItem(`${threeStorageKey}-games`, threeGameState.gamesScore);

        // Update main game state
        const previousScore = gameState.levels[levelIndex].games[gameIndex].score;
        const newScore = Math.max(previousScore, threeGameState.totalScore);

        gameState.levels[levelIndex].games[gameIndex].score = newScore;

        const levelScore = gameState.levels[levelIndex].games.reduce((sum, g) => sum + g.score, 0);
        gameState.levels[levelIndex].score = levelScore;

        const completionPercentage = (levelScore / gameState.levels[levelIndex].maxScore) * 100;
        if (completionPercentage >= 80) {
            gameState.levels[levelIndex].completed = true;
            gameState.levels[levelIndex].status = 'completed';

            if (levelIndex < gameState.levels.length - 1 &&
                gameState.levels[levelIndex + 1].status === 'locked') {
                gameState.levels[levelIndex + 1].status = 'unlocked';
            }
        }

        saveProgress();
        renderLevels();
    }

    function threeCloseGame() {
        const modal = document.getElementById('threeShapesModal');
        if (modal) {
            modal.remove();
        }
        closeGameModal();
        showGameSelectionModal(gameState.levels[levelIndex], levelIndex);
    }

    // ===== EVENT LISTENERS =====
    document.getElementById('threeCloseBtn').onclick = threeCloseGame;
    document.getElementById('threeCloseBtn').onclick = () => {
        threeSaveScore();
        threeCloseGame();
    };
    document.getElementById('threeCardInfo').onclick = () => threeShowView('info');
    document.getElementById('threeCardGames').onclick = () => threeShowView('games');

    document.getElementById('threeBackFromInfo').onclick = () => threeShowView('menu');
    document.getElementById('threeBackFromGames').onclick = () => threeShowView('menu');
    document.getElementById('threeBackFromMatching').onclick = () => threeShowView('games');

    document.getElementById('threeQuickMatch').onclick = threeStartMatching;
    document.getElementById('threeStartMatching').onclick = threeStartMatching;

    document.getElementById('threeNextRound').onclick = () => {
        if (threeGameState.matchedPairs === threeGameState.totalPairs) {
            if (threeGameState.currentRound < threeGameState.matchingRounds.length - 1) {
                threeGameState.currentRound++;
                threeCreateMatchingRound();
            } else {
                threeShowView('games');
            }
        } else {
            document.getElementById('threeFeedback').textContent = 'Complete this round first!';
            document.getElementById('threeFeedback').className = 'three-feedback error';
        }
    };

    document.getElementById('threeFinishInfoBtn').onclick = () => {
        threeFinishInfo();
    };

    document.getElementById('threeCelebrationClose').onclick = () => {
        document.getElementById('threeCelebration').classList.add('hidden');
    };

    // ===== INLINE STYLES (All in one place) =====
    if (!document.getElementById('three-shapes-styles')) {
        const style = document.createElement('style');
        style.id = 'three-shapes-styles';
        style.textContent = `
            .three-shapes-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                display: none;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                overflow-y: auto;
            }

            .three-shapes-modal.active {
                display: flex;
            }

            .three-modal-container {
                background: linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%);
                border-radius: 30px;
                padding: 40px;
                max-width: 1000px;
                width: 95%;
                max-height: 95vh;
                overflow-y: auto;
                box-shadow: 0 25px 70px rgba(0, 0, 0, 0.5);
                position: relative;
                animation: threeSlideUp 0.5s ease-out;
            }

            @keyframes threeSlideUp {
                from {
                    transform: translateY(50px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }

            .three-close-btn {
                position: absolute;
                top: 15px;
                right: 15px;
                background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
                color: white;
                border: none;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                font-size: 1.8rem;
                cursor: pointer;
                z-index: 10;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
                transition: all 0.3s ease;
            }

            .three-close-btn:hover {
                transform: scale(1.1) rotate(90deg);
            }

            .hidden {
                display: none !important;
            }

            /* Menu View */
            .three-menu-header {
                text-align: center;
                margin-bottom: 30px;
            }

            .three-menu-title {
                font-size: clamp(2rem, 5vw, 3rem);
                color: #1e1e1e;
                margin-bottom: 10px;
            }

            .three-menu-subtitle {
                font-size: 1.2rem;
                color: #636e72;
                margin-bottom: 20px;
            }

            .three-score-display {
                background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
                padding: 15px 30px;
                border-radius: 20px;
                display: inline-block;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            }

            .three-score-label {
                font-size: 1.1rem;
                color: #2d3436;
                margin-right: 10px;
            }

            .three-score-value {
                font-size: 1.5rem;
                font-weight: bold;
                color: #1e1e1e;
            }

            .three-cards-container {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 25px;
                margin: 30px 0;
            }

            .three-card {
                background: linear-gradient(135deg, #a8e6cf 0%, #dcedc1 100%);
                border-radius: 20px;
                padding: 30px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
            }

            .three-card:hover {
                transform: translateY(-10px);
                box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
            }

            .three-card-icon {
                font-size: 4rem;
                margin-bottom: 15px;
            }

            .three-card-title {
                font-size: 1.8rem;
                color: #2d3436;
                margin-bottom: 10px;
            }

            .three-card-desc {
                color: #636e72;
                margin-bottom: 15px;
            }

            .three-shape-preview {
                display: flex;
                justify-content: center;
                gap: 15px;
                margin-top: 15px;
            }

            .three-finish-btn {
                background: linear-gradient(45deg, #dfab46 40%, #dfb86d 40%, #dfab46 61%);
                color: white;
                border: none;
                padding: 18px 40px;
                font-size: 1.3rem;
                border-radius: 30px;
                cursor: pointer;
                font-weight: bold;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
                transition: all 0.3s ease;
                display: block;
                margin: 30px auto 0;
            }

            .three-finish-btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
            }

            /* Info & Games Views */
            .three-back-btn {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 12px 25px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
                margin-bottom: 20px;
                transition: all 0.3s ease;
            }

            .three-back-btn:hover {
                transform: translateX(-5px);
            }

            .three-page-title {
                font-size: 2.5rem;
                color: #1e1e1e;
                text-align: center;
                margin-bottom: 30px;
            }

            .three-section {
                background: rgba(255, 255, 255, 0.8);
                padding: 25px;
                border-radius: 20px;
                margin-bottom: 25px;
            }

            .three-section-title {
                font-size: 1.8rem;
                color: #2d3436;
                margin-bottom: 15px;
            }

            .three-section-text {
                color: #636e72;
                line-height: 1.6;
                margin-bottom: 20px;
            }

            .three-shapes-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                gap: 20px;
                margin-top: 20px;
            }

            .three-shape-item {
                background: white;
                padding: 20px;
                border-radius: 15px;
                text-align: center;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                transition: all 0.3s ease;
            }

            .three-shape-item:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            }

            .three-shape-svg {
                margin-bottom: 15px;
            }

            .three-shape-item h4 {
                color: #2d3436;
                margin-bottom: 10px;
            }

            .three-shape-item p {
                color: #636e72;
                font-size: 0.9rem;
            }

            .three-quick-exercise {
                text-align: center;
                margin-top: 30px;
            }

            .three-exercise-btn {
                background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
                color: white;
                border: none;
                padding: 15px 35px;
                font-size: 1.2rem;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
            }

            .three-exercise-btn:hover {
                transform: scale(1.05);
            }

            .three-game-option {
                background: linear-gradient(135deg, #a8e6cf 0%, #dcedc1 100%);
                padding: 25px;
                border-radius: 20px;
                display: flex;
                align-items: center;
                gap: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                margin: 20px 0;
            }

            .three-game-option:hover {
                transform: translateX(10px);
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            }

            .three-game-icon {
                font-size: 3rem;
            }

            /* Matching Game */
            .three-matching-instructions {
                text-align: center;
                background: rgba(255, 255, 255, 0.8);
                padding: 15px;
                border-radius: 15px;
                margin-bottom: 20px;
            }

            .three-progress-container {
                margin: 20px 0;
            }

            .three-progress-label {
                display: flex;
                justify-content: space-between;
                margin-bottom: 10px;
                font-weight: bold;
                color: #2d3436;
            }

            .three-progress-bar {
                background: rgba(0, 0, 0, 0.1);
                border-radius: 15px;
                height: 20px;
                overflow: hidden;
            }

            .three-progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #00b894 0%, #00cec9 100%);
                border-radius: 15px;
                transition: width 0.5s ease;
            }

            .three-matching-area {
                display: flex;
                justify-content: space-between;
                gap: 40px;
                margin: 30px 0;
                position: relative;
            }

            .three-matching-column {
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .three-matching-column h3 {
                text-align: center;
                color: #1e1e1e;
            }

            .three-matching-item {
                background: rgba(255, 255, 255, 0.9);
                border-radius: 15px;
                padding: 20px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s ease;
                border: 3px solid transparent;
                min-height: 100px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .three-matching-item:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
            }

            .three-matching-item.selected {
                border-color: #1e1e1e;
                background: #e8f4fd;
            }

            .three-matching-item.matched {
                background: #c8f7c5;
                border-color: #00b894;
                transform: scale(0.95);
            }

            .three-matching-shape {
                width: 60px;
                height: 60px;
            }

            .three-matching-name {
                font-size: 1.2rem;
                font-weight: bold;
                color: #2d3436;
            }

            .three-matching-line-container {
                position: absolute;
                pointer-events: none;
                z-index: 8;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
            }

            .three-matching-line-path {
                stroke: #f3c315;
                stroke-width: 3;
                fill: none;
                stroke-linecap: round;
                filter: drop-shadow(0 2px 4px rgba(243, 195, 21, 0.3));
            }

            .three-feedback {
                padding: 15px;
                border-radius: 15px;
                text-align: center;
                margin: 20px 0;
                font-weight: bold;
                font-size: 1.1rem;
                min-height: 50px;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .three-feedback.success {
                background: #c8f7c5;
                color: #00b894;
            }

            .three-feedback.error {
                background: #ffd1d1;
                color: #ff6b6b;
            }

            .three-next-btn {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 15px 35px;
                font-size: 1.2rem;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
                display: block;
                margin: 0 auto;
                transition: all 0.3s ease;
            }

            .three-next-btn:hover {
                transform: scale(1.05);
            }

            /* Celebration */
            .three-celebration {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: white;
                border-radius: 25px;
                padding: 40px;
                text-align: center;
                z-index: 10001;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
                max-width: 90%;
            }

            .three-celebration-content h2 {
                color: #1e1e1e;
                margin-bottom: 20px;
            }

            .three-celebration-btn {
                background: linear-gradient(45deg, #dfab46 40%, #dfb86d 40%, #dfab46 61%);
                color: white;
                border: none;
                padding: 15px 35px;
                font-size: 1.2rem;
                border-radius: 25px;
                cursor: pointer;
                font-weight: bold;
                margin-top: 20px;
            }

            .three-confetti {
                position: fixed;
                width: 10px;
                height: 10px;
                animation: threeConfettiFall 3s linear;
                z-index: 10002;
            }

            @keyframes threeConfettiFall {
                to {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }

            /* Responsive */
            @media (max-width: 768px) {
                .three-modal-container {
                    padding: 25px;
                }

                .three-matching-area {
                    flex-direction: column;
                    gap: 20px;
                }

                .three-shapes-grid {
                    grid-template-columns: 1fr;
                }
            }
        `;
        document.head.appendChild(style);
    }
    // Example for oneLaunchCountingGame completion:
    function updateGameScore(levelIndex, gameIndex, earnedScore) {
        const level = gameState.levels[levelIndex];
        const game = level.games[gameIndex];

        // Update game score
        const newScore = Math.min(game.score + earnedScore, game.maxScore);
        const pointsEarned = newScore - game.score;
        game.score = newScore;

        // Calculate level score
        const levelScore = level.games.reduce((sum, g) => sum + g.score, 0);
        level.score = levelScore;

        const completionPercentage = (levelScore / level.maxScore) * 100;

        // Check for 70% completion
        if (completionPercentage >= level.requiredScore && !level.completed) {
            level.completed = true;
            level.status = 'completed';

            // Unlock next level
            if (levelIndex < gameState.levels.length - 1) {
                const nextLevel = gameState.levels[levelIndex + 1];
                if (nextLevel.status === 'locked') {
                    nextLevel.status = 'unlocked';
                    createConfetti();
                    setTimeout(() => {
                        alert(`🎉 Amazing Achievement! \n\nYou've scored ${Math.round(completionPercentage)}% in Level ${level.level}!\n\n🔓 Level ${nextLevel.level}: "${nextLevel.title}" is now UNLOCKED!`);
                    }, 500);
                }
            }
        }

        saveProgress();
        renderLevels();

        return { pointsEarned, levelScore, completionPercentage };
    }
}
// level 1 - 4
// ==================== LEVEL 1 - GAME 4: COMPARING SMALL NUMBERS ====================
function fourLaunchComparingGame(levelIndex, gameIndex) {
    // ===== GAME STATE =====
    let fourGameState = {
        learningProgress: 0,
        gameProgress: 0,
        currentLessonIndex: 0,
        currentQuestionIndex: 0,
        correctAnswers: 0,
        totalQuestions: 15,
        maxLearningScore: 10,
        maxGameScore: 15,
        maxTotalScore: 25
    };

    // ===== LOAD SAVED SCORE =====
    const fourStorageKey = `four-comparing-L${levelIndex}-G${gameIndex}`;
    fourGameState.learningProgress = parseInt(localStorage.getItem(`${fourStorageKey}-learning`) || '0');
    fourGameState.gameProgress = parseInt(localStorage.getItem(`${fourStorageKey}-game`) || '0');
    fourGameState.currentLessonIndex = parseInt(localStorage.getItem(`${fourStorageKey}-lesson`) || '0');

    // ===== EMOJIS/OBJECTS =====
    const fourEmojis = ['🍎'];
    const fourAnimals = ['🐘'];

    // ===== LEARNING CONTENT =====
    const fourLearningContent = [
        {
            type: 'comparison-intro',
            title: 'Comparing Numbers',
            content: `
                <div class="four-intro-box">
                    <div class="four-intro-title">How do we Compare?</div>
                    <div class="four-intro-content">
                        When we compare, we check which number has MORE, which has LESS, or if they're the SAME!<br><br>
                        Think of it like comparing:<br>
                        Who has more pizza slices?<br>
                        Who has fewer balloons?<br>
                        Do we have the same cookies?
                    </div>
                </div>
                <div class="four-example-card">
                    <div class="four-example-title">Real Life Examples:</div>
                    <div class="four-example-content">
                        <span>3 🐶</span> vs <span>2 🐱</span> = More dogs!<br>
                        <span>1 🚗</span> vs <span>4 🚗</span> = Fewer cars on left!<br>
                        <span>2 ⭐</span> vs <span>2 ⭐</span> = Same stars!
                    </div>
                </div>
            `
        },
        {
            type: 'symbol-lesson',
            title: 'Less Than Symbol (<)',
            num1: 2,
            num2: 4,
            symbol: '<',
            explanation: '2 is LESS THAN 4',
            content: `
                <div class="four-memory-trick">
                    <div class="four-memory-title">🐊 Remember the Hungry Alligator!</div>
                    <div class="four-memory-content">
                        The alligator ALWAYS wants to eat the BIGGER number!<br>
                        The mouth "<" opens toward the bigger number (4)!<br><br>
                        Think: Small point points to smaller number<br>
                        Big opening faces bigger number!
                    </div>
                </div>
                <div class="four-example-card">
                    <div class="four-example-title">More Examples:</div>
                    <div class="four-example-content">
                        1 < 3 (One is less than three)<br>
                        2 < 5 (Two is less than five)<br>
                        3 < 4 (Three is less than four)
                    </div>
                </div>
            `
        },
        {
            type: 'symbol-lesson',
            title: 'Greater Than Symbol (>)',
            num1: 5,
            num2: 2,
            symbol: '>',
            explanation: '5 is GREATER THAN 2',
            content: `
                <div class="four-memory-trick">
                    <div class="four-memory-title">🐊 The Alligator Strikes Again!</div>
                    <div class="four-memory-content">
                        Remember: The hungry alligator wants the BIGGER meal!<br>
                        The mouth ">" opens toward the bigger number (5)!<br><br>
                        Think: Big opening faces bigger number<br>
                        Small point points to smaller number!
                    </div>
                </div>
                <div class="four-example-card">
                    <div class="four-example-title">Practice Examples:</div>
                    <div class="four-example-content">
                        4 > 1 (Four is greater than one)<br>
                        5 > 3 (Five is greater than three)<br>
                        3 > 2 (Three is greater than two)
                    </div>
                </div>
            `
        },
        {
            type: 'symbol-lesson',
            title: 'Equal Sign (=)',
            num1: 3,
            num2: 3,
            symbol: '=',
            explanation: '3 is EQUAL TO 3',
            content: `
                <div class="four-memory-trick">
                    <div class="four-memory-title">⚖️ The Balance Scale!</div>
                    <div class="four-memory-content">
                        The equal sign looks like two balanced lines!<br>
                        When both sides are the SAME, they balance perfectly!<br><br>
                        Think: Two parallel lines = Two same amounts<br>
                        Like a seesaw that's perfectly balanced!
                    </div>
                </div>
                <div class="four-example-card">
                    <div class="four-example-title">Equal Examples:</div>
                    <div class="four-example-content">
                        2 = 2 (Two equals two)<br>
                        4 = 4 (Four equals four)<br>
                        5 = 5 (Five equals five)
                    </div>
                </div>
            `
        },
        {
            type: 'practice',
            title: 'Practice Time!',
            num1: 1,
            num2: 3,
            symbol: '<',
            explanation: '1 is less than 3! Can you see why?'
        },
        {
            type: 'practice',
            title: 'Practice Time!',
            num1: 4,
            num2: 2,
            symbol: '>',
            explanation: '4 is greater than 2! Count and check!'
        },
        {
            type: 'practice',
            title: 'Practice Time!',
            num1: 5,
            num2: 5,
            symbol: '=',
            explanation: '5 equals 5! They are the same!'
        },
        {
            type: 'practice',
            title: 'Practice Time!',
            num1: 2,
            num2: 5,
            symbol: '<',
            explanation: '2 is less than 5! Great job!'
        },
        {
            type: 'review',
            title: 'Amazing Job! Let\'s Review!',
            content: `
                <div class="four-intro-box">
                    <div class="four-intro-title">What We Learned Today!</div>
                    <div class="four-intro-content">
                        Numbers tell us "how many"<br>
                        < means "less than" (alligator eats bigger number)<br>
                        > means "greater than" (alligator eats bigger number)<br>
                        = means "equal to" (both sides the same)<br><br>
                        You're now a Number Comparison Expert!
                    </div>
                </div>
            `
        }
    ];

    // ===== GAME QUESTIONS =====
    let fourGameQuestions = [];

    function fourGenerateQuestions() {
        fourGameQuestions = [];
        for (let i = 0; i < 15; i++) {
            const num1 = Math.floor(Math.random() * 10) + 1;
            const num2 = Math.floor(Math.random() * 10) + 1;
            let correctSymbol;
            if (num1 < num2) correctSymbol = '<';
            else if (num1 > num2) correctSymbol = '>';
            else correctSymbol = '=';
            fourGameQuestions.push({ num1, num2, correct: correctSymbol });
        }
    }

    // ===== CREATE MODAL =====
    const fourModal = document.createElement('div');
    fourModal.className = 'four-comparing-modal active';
    fourModal.id = 'fourComparingModal';
    fourModal.innerHTML = `
        <div class="four-modal-container">
            <button class="four-close-btn" id="fourCloseBtn"><img src="images/cross-mark-svgrepo-com.svg" alt="Close" style="width: 25px; height: 25px;"></button>
            
            <!-- Mode Selection -->
            <div class="four-mode-selection" id="fourModeSelection">
                <div class="four-header">
                    <h1><img src="images/sparkles-svgrepo-com.svg" alt="Stars" style="width: 40px; height: 40px; vertical-align: middle;"> Comparing Numbers <img src="images/sparkles-svgrepo-com.svg" alt="Stars" style="width: 40px; height: 40px; vertical-align: middle;"></h1>
                    <p style="color: white; font-size: clamp(1rem, 2vw, 1.5rem); text-shadow: 2px 2px 4px rgba(0,0,0,0.3); margin-top: 10px;">
                        Learn, Play & Have Fun!
                    </p>
                </div>

                <div class="four-score-card">
                    <h3><img src="images/trophy-svgrepo-com.svg" alt="Trophy" style="width: 25px; height: 25px; vertical-align: middle;"> Your Score</h3>
                    <div class="four-total-score" id="fourTotalScore">0 / 25</div>
                    <div class="four-progress-bar-bg">
                        <div class="four-progress-bar-fill" id="fourProgressBar" style="width: 0%">0%</div>
                    </div>
                </div>

                <div class="four-mode-cards">
                    <div class="four-mode-card" id="fourLearningBtn">
                        <div class="four-mode-icon"><img src="images/books-svgrepo-com.svg" alt="Books" style="width: 80px; height: 80px;"></div>
                        <div class="four-mode-title">Learning Mode</div>
                        <div class="four-mode-desc">Learn about comparing numbers</div>
                    </div>
                    <div class="four-mode-card" id="fourGameBtn">
                        <div class="four-mode-icon"><img src="images/bullseye-svgrepo-com.svg" alt="Game" style="width: 80px; height: 80px;"></div>
                        <div class="four-mode-title">Game Mode</div>
                        <div class="four-mode-desc">Drag & drop challenge</div>
                    </div>
                </div>
            </div>

            <!-- Learning Section -->
            <div class="four-learning-section hidden" id="fourLearningSection">
                <button class="four-back-btn" id="fourBackFromLearning">← Back</button>
                <div id="fourLearningContent"></div>
                <div class="four-navigation">
                    <button class="four-nav-btn" id="fourPrevBtn">⬅️ Previous</button>
                    <button class="four-nav-btn" id="fourNextBtn">Next ➡️</button>
                </div>
            </div>

            <!-- Game Section -->
            <div class="four-game-section hidden" id="fourGameSection">
                <button class="four-back-btn" id="fourBackFromGame">← Back</button>
                
                <div class="four-game-content" id="fourGameContent">
                    <h2 class="four-page-title">Drag & Drop Challenge</h2>
                    <div class="four-game-instruction">Place the correct symbol to make the statement true</div>

                    <div class="four-fill-blank-area">
                        <span class="four-number-display" id="fourFirstNumber">5</span>
                        <div class="four-blank-space" id="fourBlankSpace" ondrop="fourDrop(event)" ondragover="fourAllowDrop(event)" ondragleave="fourDragLeave(event)">_</div>
                        <span class="four-number-display" id="fourSecondNumber">6</span>
                    </div>

                    <div class="four-symbol-container">
                        <div class="four-draggable-symbol" draggable="true" ondragstart="fourDrag(event)" data-symbol="<">&lt;</div>
                        <div class="four-draggable-symbol" draggable="true" ondragstart="fourDrag(event)" data-symbol="=">=</div>
                        <div class="four-draggable-symbol" draggable="true" ondragstart="fourDrag(event)" data-symbol=">">></div>
                    </div>

                    <div class="four-game-feedback" id="fourGameFeedback"></div>
                    <button class="four-next-question-btn" id="fourNextQuestionBtn" style="display: none;">Next Question ➡️</button>
                </div>

                <!-- Completion Screen -->
                <div class="four-completion-screen hidden" id="fourCompletionScreen">
                    <div class="four-trophy"><img src="images/trophy-svgrepo-com.svg" alt="Trophy" style="width: 120px; height: 120px;"></div>
                    <div class="four-completion-message">Amazing Job!</div>
                    <div class="four-final-score" id="fourFinalScore"></div>
                    <button class="four-restart-btn" id="fourRestartBtn">Play Again</button>
                </div>
            </div>
        </div>

        <div class="four-celebration" id="fourCelebration"></div>
    `;

    document.body.appendChild(fourModal);

    // ===== HELPER FUNCTIONS =====
    function fourUpdateScores() {
        const total = fourGameState.learningProgress + fourGameState.gameProgress;
        document.getElementById('fourTotalScore').textContent = `${total} / ${fourGameState.maxTotalScore}`;
        const percentage = (total / fourGameState.maxTotalScore) * 100;
        const progressBar = document.getElementById('fourProgressBar');
        progressBar.style.width = percentage + '%';
        progressBar.textContent = Math.round(percentage) + '%';
        fourSaveProgress();
    }

    function fourSaveProgress() {
        localStorage.setItem(`${fourStorageKey}-learning`, fourGameState.learningProgress);
        localStorage.setItem(`${fourStorageKey}-game`, fourGameState.gameProgress);
        localStorage.setItem(`${fourStorageKey}-lesson`, fourGameState.currentLessonIndex);

        // Update main game
        const currentScore = gameState.levels[levelIndex].games[gameIndex].score;
        const newScore = Math.max(currentScore, fourGameState.learningProgress + fourGameState.gameProgress);
        gameState.levels[levelIndex].games[gameIndex].score = newScore;

        const levelScore = gameState.levels[levelIndex].games.reduce((sum, g) => sum + g.score, 0);
        gameState.levels[levelIndex].score = levelScore;

        const completionPercentage = (levelScore / gameState.levels[levelIndex].maxScore) * 100;
        if (completionPercentage >= 80) {
            gameState.levels[levelIndex].completed = true;
            gameState.levels[levelIndex].status = 'completed';
            if (levelIndex < gameState.levels.length - 1 && gameState.levels[levelIndex + 1].status === 'locked') {
                gameState.levels[levelIndex + 1].status = 'unlocked';
            }
        }

        saveProgress();
        renderLevels();
    }

    function fourShowView(view) {
        document.getElementById('fourModeSelection').classList.add('hidden');
        document.getElementById('fourLearningSection').classList.add('hidden');
        document.getElementById('fourGameSection').classList.add('hidden');

        if (view === 'menu') document.getElementById('fourModeSelection').classList.remove('hidden');
        else if (view === 'learning') document.getElementById('fourLearningSection').classList.remove('hidden');
        else if (view === 'game') document.getElementById('fourGameSection').classList.remove('hidden');
    }

    function fourGenerateObjects(count, emoji) {
        if (!emoji) emoji = fourEmojis[Math.floor(Math.random() * fourEmojis.length)];
        let html = '';
        for (let i = 0; i < count; i++) {
            html += `<span class="four-object-item" style="animation-delay: ${i * 0.1}s">${emoji}</span>`;
        }
        return html;
    }

    function fourDisplayLesson() {
        const lesson = fourLearningContent[fourGameState.currentLessonIndex];
        const contentDiv = document.getElementById('fourLearningContent');
        let html = '';

        if (lesson.type === 'comparison-intro' || lesson.type === 'review') {
            html = `<h3 style="text-align: center; color: #667eea; font-size: 32px; margin-bottom: 20px;">${lesson.title}</h3>${lesson.content}`;
        } else if (lesson.type === 'symbol-lesson' || lesson.type === 'practice') {
            const emoji = lesson.type === 'practice' ? fourAnimals[0] : fourEmojis[0];
            html = `
                <h3 style="text-align: center; color: #667eea; font-size: 32px; margin-bottom: 20px;">${lesson.title}</h3>
                <div class="four-comparison-display">
                    <div class="four-number-box">
                        <div class="four-number-value">${lesson.num1}</div>
                        <div class="four-objects-container">${fourGenerateObjects(lesson.num1, emoji)}</div>
                    </div>
                    <div class="four-comparison-symbol">${lesson.symbol}</div>
                    <div class="four-number-box">
                        <div class="four-number-value">${lesson.num2}</div>
                        <div class="four-objects-container">${fourGenerateObjects(lesson.num2, emoji)}</div>
                    </div>
                </div>
                <div class="four-explanation">${lesson.explanation}</div>
                ${lesson.content || ''}
            `;
        }

        contentDiv.innerHTML = html;

        document.getElementById('fourPrevBtn').disabled = fourGameState.currentLessonIndex === 0;
        document.getElementById('fourNextBtn').textContent = fourGameState.currentLessonIndex === fourLearningContent.length - 1 ? 'Finish ✅' : 'Next ➡️';

        if (fourGameState.currentLessonIndex + 1 > fourGameState.learningProgress && fourGameState.learningProgress < 10) {
            fourGameState.learningProgress = Math.min(fourGameState.currentLessonIndex + 1, 10);
            fourUpdateScores();
            if (lesson.type === 'practice' || lesson.type === 'symbol-lesson') fourCreateCelebration();
        }
    }

    function fourStartLearning() {
        fourShowView('learning');
        fourDisplayLesson();
    }

    function fourPrevLesson() {
        if (fourGameState.currentLessonIndex > 0) {
            fourGameState.currentLessonIndex--;
            fourDisplayLesson();
        }
    }

    function fourNextLesson() {
        if (fourGameState.currentLessonIndex < fourLearningContent.length - 1) {
            fourGameState.currentLessonIndex++;
            fourDisplayLesson();
        } else {
            if (fourGameState.learningProgress < 10) {
                fourGameState.learningProgress = 10;
                fourUpdateScores();
                fourCreateMegaCelebration();
            }
            setTimeout(() => fourShowView('menu'), 2000);
        }
    }

    // ===== GAME FUNCTIONS =====
    let fourDraggedSymbol = null;
    let fourIsAnswered = false;

    function fourStartGame() {
        fourShowView('game');
        document.getElementById('fourGameContent').classList.remove('hidden');
        document.getElementById('fourCompletionScreen').classList.add('hidden');
        fourGameState.currentQuestionIndex = 0;
        fourGameState.correctAnswers = 0;
        fourGenerateQuestions();
        fourLoadQuestion();
    }

    function fourLoadQuestion() {
        if (fourGameState.currentQuestionIndex >= fourGameQuestions.length) {
            fourShowCompletion();
            return;
        }

        const question = fourGameQuestions[fourGameState.currentQuestionIndex];
        document.getElementById('fourFirstNumber').textContent = question.num1;
        document.getElementById('fourSecondNumber').textContent = question.num2;

        const blankSpace = document.getElementById('fourBlankSpace');
        blankSpace.textContent = '_';
        blankSpace.classList.remove('four-filled', 'four-correct', 'four-incorrect', 'four-drag-over');

        document.getElementById('fourGameFeedback').classList.remove('four-show');
        document.getElementById('fourNextQuestionBtn').style.display = 'none';

        document.querySelectorAll('.four-draggable-symbol').forEach(symbol => {
            symbol.classList.remove('four-disabled');
            symbol.draggable = true;
        });

        fourIsAnswered = false;
        fourDraggedSymbol = null;
    }

    window.fourDrag = function (event) {
        if (fourIsAnswered) return;
        fourDraggedSymbol = event.target.dataset.symbol;
        event.target.classList.add('four-dragging');
    };

    window.fourAllowDrop = function (event) {
        if (fourIsAnswered) return;
        event.preventDefault();
        event.target.classList.add('four-drag-over');
    };

    window.fourDragLeave = function (event) {
        event.target.classList.remove('four-drag-over');
    };

    window.fourDrop = function (event) {
        if (fourIsAnswered) return;
        event.preventDefault();
        event.target.classList.remove('four-drag-over');

        const blankSpace = document.getElementById('fourBlankSpace');
        blankSpace.textContent = fourDraggedSymbol === '<' ? '<' : fourDraggedSymbol === '>' ? '>' : '=';
        blankSpace.classList.add('four-filled');

        document.querySelectorAll('.four-draggable-symbol').forEach(symbol => {
            symbol.classList.remove('four-dragging');
        });

        setTimeout(() => fourCheckAnswer(), 500);
    };

    function fourCheckAnswer() {
        if (fourIsAnswered) return;
        fourIsAnswered = true;

        const question = fourGameQuestions[fourGameState.currentQuestionIndex];
        const blankSpace = document.getElementById('fourBlankSpace');
        const feedback = document.getElementById('fourGameFeedback');

        document.querySelectorAll('.four-draggable-symbol').forEach(symbol => {
            symbol.classList.add('four-disabled');
            symbol.draggable = false;
        });

        if (fourDraggedSymbol === question.correct) {
            blankSpace.classList.add('four-correct');
            fourGameState.correctAnswers++;
            feedback.innerHTML = `✅ Excellent! ${question.num1} ${question.correct} ${question.num2} is correct!`;
            feedback.classList.remove('four-incorrect');
            fourCreateCelebration();
        } else {
            blankSpace.classList.add('four-incorrect');
            feedback.innerHTML = `❌ Oops! The correct answer is: ${question.num1} ${question.correct} ${question.num2}`;
            feedback.classList.add('four-incorrect');
            setTimeout(() => {
                blankSpace.textContent = question.correct;
                blankSpace.classList.remove('four-incorrect');
                blankSpace.classList.add('four-correct');
            }, 1000);
        }

        feedback.classList.add('four-show');
        document.getElementById('fourNextQuestionBtn').style.display = 'inline-block';
    }

    function fourNextQuestion() {
        fourGameState.currentQuestionIndex++;
        fourLoadQuestion();
    }

    function fourShowCompletion() {
        document.getElementById('fourGameContent').classList.add('hidden');
        document.getElementById('fourCompletionScreen').classList.remove('hidden');

        const earnedScore = Math.round((fourGameState.correctAnswers / 15) * 15);
        fourGameState.gameProgress = Math.max(fourGameState.gameProgress, earnedScore);
        fourUpdateScores();

        const percentage = (fourGameState.correctAnswers / 15) * 100;
        let message = '';
        if (percentage === 100) message = 'Perfect Score! You\'re a Math Champion! 🌟';
        else if (percentage >= 80) message = 'Excellent Work! Keep it up! 🎉';
        else if (percentage >= 60) message = 'Good Job! Practice makes perfect! 💪';
        else message = 'Nice Try! Keep practicing! 📚';

        document.getElementById('fourFinalScore').innerHTML = `You got ${fourGameState.correctAnswers} out of 15 correct!<br>${message}`;
        fourCreateMegaCelebration();
    }

    function fourRestartGame() {
        fourStartGame();
    }

    // ===== CELEBRATIONS =====
    function fourCreateCelebration() {
        const celebration = document.getElementById('fourCelebration');
        const emojis = ['⭐', '🎈', '🎉', '✨', '🌟', '🎊'];
        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: ${Math.random() * 20 + 20}px;
                animation: fourFall ${Math.random() * 2 + 2}s ease-out forwards;
            `;
            celebration.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    function fourCreateMegaCelebration() {
        const celebration = document.getElementById('fourCelebration');
        const emojis = ['🎉', '🎊', '🌟', '⭐', '✨', '🎈', '🏆', '👏', '🎯', '💯'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: -50px;
                font-size: ${Math.random() * 30 + 20}px;
                animation: fourFall ${Math.random() * 3 + 2}s ease-out forwards;
                animation-delay: ${Math.random()}s;
            `;
            celebration.appendChild(confetti);
            setTimeout(() => confetti.remove(), 5000);
        }
    }

    function fourCloseGame() {
        const modal = document.getElementById('fourComparingModal');
        if (modal) modal.remove();
        closeGameModal();
        showGameSelectionModal(gameState.levels[levelIndex], levelIndex);
    }

    // ===== EVENT LISTENERS =====
    document.getElementById('fourCloseBtn').onclick = fourCloseGame;
    document.getElementById('fourLearningBtn').onclick = fourStartLearning;
    document.getElementById('fourGameBtn').onclick = fourStartGame;
    document.getElementById('fourBackFromLearning').onclick = () => fourShowView('menu');
    document.getElementById('fourBackFromGame').onclick = () => fourShowView('menu');
    document.getElementById('fourPrevBtn').onclick = fourPrevLesson;
    document.getElementById('fourNextBtn').onclick = fourNextLesson;
    document.getElementById('fourNextQuestionBtn').onclick = fourNextQuestion;
    document.getElementById('fourRestartBtn').onclick = fourRestartGame;

    // ===== INLINE STYLES =====
    if (!document.getElementById('four-comparing-styles')) {
        const style = document.createElement('style');
        style.id = 'four-comparing-styles';
        style.textContent = `
            .four-comparing-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                display: none;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                overflow-y: auto;
            }
            .four-comparing-modal.active { display: flex; }
            .four-modal-container {
                background: linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%);
                border-radius: 30px;
                padding: 40px;
                max-width: 1200px;
                width: 95%;
                max-height: 95vh;
                overflow-y: auto;
                box-shadow: 0 25px 70px rgba(0, 0, 0, 0.5);
                position: relative;
                animation: fourSlideUp 0.5s ease-out;
            }
            @keyframes fourSlideUp {
                from { transform: translateY(50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            .four-close-btn {
                position: absolute;
                top: 15px;
                right: 15px;
                background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
                color: white;
                border: none;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                font-size: 1.8rem;
                cursor: pointer;
                z-index: 10;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .four-close-btn:hover { transform: scale(1.1) rotate(90deg); }
            .hidden { display: none !important; }
            
            /* Header */
            .four-header {
                background: linear-gradient(135deg, #FF6B9D, #C06C84, #FFD93D, #4CAF50, #667eea);
                background-size: 200% 200%;
                animation: fourRainbow 5s ease infinite;
                border-radius: 30px;
                padding: 25px;
                text-align: center;
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
                margin-bottom: 30px;
            }
            @keyframes fourRainbow {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            .four-header h1 {
                color: white;
                font-size: clamp(28px, 5vw, 52px);
                text-shadow: 3px 3px 10px rgba(0, 0, 0, 0.4);
                margin-bottom: 15px;
                animation: fourTitleBounce 2s ease-in-out infinite;
            }
            @keyframes fourTitleBounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            
            /* Score Card */
            .four-score-card {
                background: rgba(255, 255, 255, 0.95);
                border-radius: 25px;
                padding: 20px;
                text-align: center;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
                margin-bottom: 30px;
            }
            .four-score-card h3 {
                font-size: 1.5rem;
                color: #667eea;
                margin-bottom: 15px;
            }
            .four-total-score {
                font-size: 2.5rem;
                font-weight: bold;
                background: linear-gradient(45deg, #FF6B9D, #667eea);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 15px;
            }
            .four-progress-bar-bg {
                background: #e0e0e0;
                border-radius: 50px;
                height: 35px;
                overflow: hidden;
                box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.1);
            }
            .four-progress-bar-fill {
                background: linear-gradient(90deg, #4CAF50, #8BC34A, #FFD93D);
                height: 100%;
                transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 16px;
                border-radius: 50px;
            }
            
            /* Mode Cards */
            .four-mode-cards {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 25px;
            }
            .four-mode-card {
                background: white;
                border: 4px solid transparent;
                background-image: linear-gradient(white, white), linear-gradient(135deg, #FF6B9D, #667eea);
                background-origin: border-box;
                background-clip: content-box, border-box;
                border-radius: 25px;
                padding: 35px;
                cursor: pointer;
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                text-align: center;
            }
            .four-mode-card:hover {
                transform: translateY(-10px) scale(1.05);
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            }
            .four-mode-icon {
                font-size: 80px;
                margin-bottom: 20px;
                animation: fourIconWiggle 2s ease-in-out infinite;
            }
            @keyframes fourIconWiggle {
                0%, 100% { transform: rotate(0deg); }
                25% { transform: rotate(-10deg); }
                75% { transform: rotate(10deg); }
            }
            .four-mode-title {
                font-size: 28px;
                color: #667eea;
                font-weight: bold;
                margin-bottom: 10px;
            }
            .four-mode-desc {
                color: #636e72;
                font-size: 1.1rem;
            }
            
            /* Back Button */
            .four-back-btn {
                background: linear-gradient(135deg, #FF6B9D, #C06C84);
                color: white;
                border: none;
                border-radius: 50px;
                padding: 15px 30px;
                font-size: 18px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.4s ease;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
                display: inline-flex;
                align-items: center;
                gap: 10px;
                margin-bottom: 20px;
            }
            .four-back-btn:hover {
                transform: scale(1.1) rotate(-5deg);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            /* Learning Content */
            .four-intro-box, .four-memory-trick, .four-example-card {
                background: linear-gradient(135deg, #FFE5E5, #E5F3FF);
                border-radius: 20px;
                padding: 25px;
                margin-bottom: 20px;
                border: 3px dashed #FF6B9D;
            }
            .four-intro-title, .four-memory-title, .four-example-title {
                font-size: 24px;
                color: #667eea;
                margin-bottom: 15px;
                font-weight: bold;
            }
            .four-intro-content, .four-memory-content, .four-example-content {
                font-size: 18px;
                color: #555;
                line-height: 1.8;
            }
            .four-comparison-display {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 30px;
                margin: 35px 0;
                flex-wrap: wrap;
            }
            .four-number-box {
                background: linear-gradient(135deg, #FFD93D, #FFA726);
                border-radius: 25px;
                padding: 30px;
                min-width: 160px;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                transition: all 0.4s ease;
            }
            .four-number-box:hover {
                transform: translateY(-5px) scale(1.05);
            }
            .four-number-value {
                font-size: 72px;
                font-weight: bold;
                color: white;
                text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
                animation: fourNumberPop 0.6s ease;
            }
            @keyframes fourNumberPop {
                0% { transform: scale(0); }
                50% { transform: scale(1.2); }
                100% { transform: scale(1); }
            }
            .four-objects-container {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 8px;
                margin-top: 15px;
                min-height: 50px;
            }
            .four-object-item {
                font-size: 35px;
                animation: fourObjectBounce 0.6s ease backwards;
            }
            @keyframes fourObjectBounce {
                0% { transform: scale(0) rotate(180deg); }
                50% { transform: scale(1.2) rotate(90deg); }
                100% { transform: scale(1) rotate(0deg); }
            }
            .four-comparison-symbol {
                font-size: 80px;
                font-weight: bold;
                color: #FF6B9D;
                text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.2);
                animation: fourSymbolFloat 2s ease-in-out infinite;
            }
            @keyframes fourSymbolFloat {
                0%, 100% { transform: translateY(0) scale(1); }
                50% { transform: translateY(-10px) scale(1.1); }
            }
            .four-explanation {
                background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
                border-radius: 20px;
                padding: 25px;
                margin: 25px 0;
                text-align: center;
                font-size: 22px;
                color: #2E7D32;
                font-weight: bold;
                box-shadow: 0 5px 20px rgba(46, 125, 50, 0.2);
            }
            
            /* Navigation */
            .four-navigation {
                display: flex;
                justify-content: center;
                gap: 25px;
                margin-top: 35px;
                flex-wrap: wrap;
            }
            .four-nav-btn {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border: none;
                border-radius: 50px;
                padding: 18px 40px;
                font-size: 20px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
            }
            .four-nav-btn:hover:not(:disabled) {
                transform: translateY(-5px) scale(1.05);
                box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4);
            }
            .four-nav-btn:disabled {
                background: linear-gradient(135deg, #ccc, #999);
                cursor: not-allowed;
                opacity: 0.6;
            }
            
            /* Game Section */
            .four-page-title {
                font-size: 2.5rem;
                color: #1e1e1e;
                text-align: center;
                margin-bottom: 20px;
            }
            .four-game-instruction {
                text-align: center;
                font-size: 1.3rem;
                color: #636e72;
                margin-bottom: 30px;
            }
            .four-fill-blank-area {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 30px;
                margin: 40px 0;
                flex-wrap: wrap;
            }
            .four-number-display {
                font-size: 72px;
                font-weight: bold;
                color: #667eea;
                text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
            }
            .four-blank-space {
                width: 120px;
                height: 120px;
                border: 4px dashed #FF6B9D;
                border-radius: 20px;
                background: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 60px;
                font-weight: bold;
                color: #4CAF50;
                transition: all 0.3s ease;
            }
            .four-blank-space.four-drag-over {
                background: rgba(76, 175, 80, 0.1);
                border-color: #4CAF50;
                transform: scale(1.1);
            }
            .four-blank-space.four-filled {
                background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
                border-style: solid;
            }
            .four-blank-space.four-correct {
                animation: fourCorrectPulse 0.6s ease;
                background: linear-gradient(135deg, #4CAF50, #8BC34A);
                color: white;
                border-color: #4CAF50;
            }
            .four-blank-space.four-incorrect {
                animation: fourIncorrectShake 0.6s ease;
                background: linear-gradient(135deg, #f44336, #e91e63);
                color: white;
                border-color: #f44336;
            }
            @keyframes fourCorrectPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.2); }
            }
            @keyframes fourIncorrectShake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
            }
            .four-symbol-container {
                display: flex;
                justify-content: center;
                gap: 30px;
                margin: 40px 0;
                flex-wrap: wrap;
            }
            .four-draggable-symbol {
                width: 100px;
                height: 100px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border-radius: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 48px;
                font-weight: bold;
                cursor: grab;
                transition: all 0.3s ease;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
                user-select: none;
            }
            .four-draggable-symbol:hover {
                transform: translateY(-5px) scale(1.1);
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
            }
            .four-draggable-symbol.four-dragging {
                opacity: 0.5;
                cursor: grabbing;
                transform: scale(1.2);
            }
            .four-draggable-symbol.four-disabled {
                opacity: 0.3;
                cursor: not-allowed;
                pointer-events: none;
            }
            .four-game-feedback {
                background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
                border-radius: 20px;
                padding: 25px;
                margin: 25px 0;
                text-align: center;
                font-size: 20px;
                color: #2E7D32;
                font-weight: bold;
                display: none;
            }
            .four-game-feedback.four-show {
                display: block;
                animation: fourSlideIn 0.5s ease;
            }
            .four-game-feedback.four-incorrect {
                background: linear-gradient(135deg, #FFEBEE, #FFCDD2);
                color: #C62828;
            }
            @keyframes fourSlideIn {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            .four-next-question-btn {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border: none;
                border-radius: 50px;
                padding: 18px 40px;
                font-size: 20px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.4s ease;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                display: block;
                margin: 20px auto;
            }
            .four-next-question-btn:hover {
                transform: translateY(-5px) scale(1.05);
                box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4);
            }
            
            /* Completion Screen */
            .four-completion-screen {
                text-align: center;
                padding: 40px;
                animation: fourCompletionZoom 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
            @keyframes fourCompletionZoom {
                from { transform: scale(0) rotate(180deg); opacity: 0; }
                to { transform: scale(1) rotate(0deg); opacity: 1; }
            }
            .four-trophy {
                font-size: 120px;
                animation: fourTrophySpin 3s ease-in-out infinite;
                display: inline-block;
            }
            @keyframes fourTrophySpin {
                0%, 100% { transform: rotate(-10deg) scale(1); }
                25% { transform: rotate(10deg) scale(1.1); }
                50% { transform: rotate(-10deg) scale(1.2); }
                75% { transform: rotate(10deg) scale(1.1); }
            }
            .four-completion-message {
                font-size: 42px;
                color: #667eea;
                font-weight: bold;
                margin: 25px 0;
            }
            .four-final-score {
                font-size: 32px;
                color: #FF6B9D;
                margin: 20px 0;
                font-weight: bold;
            }
            .four-restart-btn {
                background: linear-gradient(135deg, #4CAF50, #8BC34A);
                color: white;
                border: none;
                border-radius: 50px;
                padding: 20px 50px;
                font-size: 24px;
                font-weight: bold;
                cursor: pointer;
                margin-top: 25px;
                transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            .four-restart-btn:hover {
                transform: scale(1.1) rotate(5deg);
                box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
            }
            
            /* Celebration */
            .four-celebration {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 10001;
            }
            @keyframes fourFall {
                to {
                    transform: translateY(120vh) rotate(360deg);
                    opacity: 0;
                }
            }
            
            /* Responsive */
            @media (max-width: 768px) {
                .four-modal-container { padding: 25px; }
                .four-fill-blank-area { flex-direction: column; }
                .four-number-display { font-size: 48px; }
                .four-blank-space { width: 90px; height: 90px; font-size: 40px; }
                .four-draggable-symbol { width: 80px; height: 80px; font-size: 36px; }
                .four-mode-cards { grid-template-columns: 1fr; }
            }
            @media (max-width: 480px) {
                .four-number-display { font-size: 36px; }
                .four-blank-space { width: 70px; height: 70px; font-size: 30px; }
                .four-draggable-symbol { width: 70px; height: 70px; font-size: 30px; }
            }
        `;
        document.head.appendChild(style);
    }

    // Initialize
    fourUpdateScores();
}
function closeGameModal() {
    const modal = document.getElementById('gameModal');
    if (modal) {
        modal.remove();
    }
}
// Reset progress (for testing)
function resetProgress() {
    if (confirm('Are you sure you want to reset all progress?')) {
        localStorage.removeItem('mathLearningProgress');
        location.reload();
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        previousLevel();
    } else if (e.key === 'ArrowRight') {
        nextLevel();
    }
});

// Touch swipe support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
        nextLevel();
    }
    if (touchEndX > touchStartX + swipeThreshold) {
        previousLevel();
    }
}

// Initialize app
function init() {
    createStars();
    loadProgress();
    updateLevelStatuses();
    renderLevels();
    // one line to unlock all levels for demo purpose
    gameState.levels.forEach(level => { level.status = 'unlocked'; level.completed = false; }); saveProgress(); renderLevels();
}

// Start the app
init();
// level 2 - 1
const fiveGameScript = document.createElement('script');
fiveGameScript.src = 'games/level 2 - 1/five-addition-subtraction.js';
document.head.appendChild(fiveGameScript);

const fiveGameStyle = document.createElement('link');
fiveGameStyle.rel = 'stylesheet';
fiveGameStyle.href = 'games/level 2 - 1/five-addition-subtraction.css';
document.head.appendChild(fiveGameStyle);

// level 2 - 2
const sixGameScript = document.createElement('script');
sixGameScript.src = 'games/level 2 - 1/six-number-line.js';
document.head.appendChild(sixGameScript);

const sixGameStyle = document.createElement('link');
sixGameStyle.rel = 'stylesheet';
sixGameStyle.href = 'games/level 2 - 1/six-number-line.css';
document.head.appendChild(sixGameStyle);

// level 2 - 3
const sevenGameScript = document.createElement('script');
sevenGameScript.src = 'games/level 2 - 1/seven-word-problems.js';
document.head.appendChild(sevenGameScript);

const sevenGameStyle = document.createElement('link');
sevenGameStyle.rel = 'stylesheet';
sevenGameStyle.href = 'games/level 2 - 1/seven-word-problems.css';
document.head.appendChild(sevenGameStyle);

//level 3 - 1
const eightGameScript = document.createElement('script');
eightGameScript.src = 'games/level 3/eight-tables.js';
document.head.appendChild(eightGameScript);

const eightGameStyle = document.createElement('link');
eightGameStyle.rel = 'stylesheet';
eightGameStyle.href = 'games/level 3/eight-tables.css';
document.head.appendChild(eightGameStyle);

//level 3 - 2
const nineGameScript = document.createElement('script');
nineGameScript.src = 'games/level 3/nine-division-groups.js';
document.head.appendChild(nineGameScript);

const nineGameStyle = document.createElement('link');
nineGameStyle.rel = 'stylesheet';
nineGameStyle.href = 'games/level 3/nine-division-groups.css';
document.head.appendChild(nineGameStyle);

// Level 3 - 3: Skip Counting
const tenGameScript = document.createElement('script');
tenGameScript.src = 'games/level 3/ten-skip-counting.js';
document.head.appendChild(tenGameScript);

const tenGameStyle = document.createElement('link');
tenGameStyle.rel = 'stylesheet';
tenGameStyle.href = 'games/level 3/ten-skip-counting.css';
document.head.appendChild(tenGameStyle);