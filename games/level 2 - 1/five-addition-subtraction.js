// ===== FIVE: Addition & Subtraction (0-10) Tool =====

function fiveLaunchAdditionSubtraction(levelIndex, gameIndex) {
    // ===== STATE MANAGEMENT =====
    const fiveState = {
        currentTab: 'learn-addition',
        currentPracticeIndex: 0,
        practiceAnswered: [],
        quizType: null,
        quizQuestions: [],
        currentQuizIndex: 0,
        quizScore: 0,
        correctAnswers: 0,
        hintUsed: false,
        totalScore: 0
    };

    // Load saved progress
    const fiveSavedProgress = JSON.parse(localStorage.getItem('fiveAddSubProgress') || '{"score": 0}');

    // ===== FRUIT DATA =====
    const fiveFruits = [
        { name: 'Apple', image: 'images/apple-apples-fruit-svgrepo-com.svg' },
        { name: 'Mango', image: 'images/mango-svgrepo-com.svg' },
        { name: 'Banana', image: 'images/banana-svgrepo-com.svg' },
        { name: 'Orange', image: 'images/orange-svgrepo-com.svg' },
        { name: 'Strawberry', image: 'images/strawberry-svgrepo-com.svg' },
        { name: 'Grapes', image: 'images/grapes-fruit-svgrepo-com.svg' },
        { name: 'Cherry', image: 'images/cherry-svgrepo-com.svg' },
        { name: 'Watermelon', image: 'images/watermelon-svgrepo-com.svg' }
    ];

    // ===== GENERATE PRACTICE QUESTIONS =====
    function fiveGeneratePracticeQuestions() {
        const additionQuestions = [];
        const subtractionQuestions = [];

        // Addition: Generate all unique combinations
        for (let a = 0; a <= 10; a++) {
            for (let b = 0; b <= 10; b++) {
                if (a + b <= 10) {
                    const fruit = fiveFruits[Math.floor(Math.random() * fiveFruits.length)];
                    additionQuestions.push({
                        type: 'addition',
                        num1: a,
                        num2: b,
                        answer: a + b,
                        fruit: fruit
                    });
                }
            }
        }

        // Subtraction: Generate all unique combinations
        for (let a = 0; a <= 10; a++) {
            for (let b = 0; b <= a; b++) {
                const result = a - b;
                if (result >= 0 && result <= 10) {
                    const fruit = fiveFruits[Math.floor(Math.random() * fiveFruits.length)];
                    subtractionQuestions.push({
                        type: 'subtraction',
                        num1: a,
                        num2: b,
                        answer: result,
                        fruit: fruit
                    });
                }
            }
        }

        // Shuffle and take 20 from each
        const shuffledAddition = additionQuestions.sort(() => Math.random() - 0.5).slice(0, 20);
        const shuffledSubtraction = subtractionQuestions.sort(() => Math.random() - 0.5).slice(0, 20);

        return { addition: shuffledAddition, subtraction: shuffledSubtraction };
    }

    const fivePracticeData = fiveGeneratePracticeQuestions();

    // ===== CREATE MODAL =====
    function fiveCreateModal() {
        const modal = document.createElement('div');
        modal.className = 'five-main-modal active';
        modal.id = 'fiveMainModal';
        modal.innerHTML = `
            <div class="five-container">
                <button class="five-close-btn" id="fiveCloseBtn">✕</button>
                
                <div class="five-header">
                    <h1 class="five-title">Addition & Subtraction!</h1>
                    <p class="five-subtitle">Learn to add and subtract numbers from 0 to 10</p>
                </div>

                <div class="five-nav-tabs" id="fiveNavTabs">
                    <button class="five-tab-btn active" data-tab="learn-addition">Learn Addition</button>
                    <button class="five-tab-btn" data-tab="practice-addition">Practice Addition</button>
                    <button class="five-tab-btn" data-tab="learn-subtraction">Learn Subtraction</button>
                    <button class="five-tab-btn" data-tab="practice-subtraction">Practice Subtraction</button>
                    <button class="five-tab-btn" data-tab="quiz">Quiz Time!</button>
                </div>

                <div id="fiveContentArea"></div>
            </div>

            <div class="five-result-overlay" id="fiveResultOverlay"></div>
            <div class="five-confetti-container" id="fiveConfettiContainer"></div>
        `;

        document.body.appendChild(modal);
        fiveAttachEvents();
        fiveShowContent(fiveState.currentTab);
    }

    // ===== ATTACH EVENTS =====
    function fiveAttachEvents() {
        document.getElementById('fiveCloseBtn').onclick = fiveCloseModal;

        document.querySelectorAll('.five-tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.five-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                fiveState.currentTab = btn.dataset.tab;
                fiveShowContent(btn.dataset.tab);
            };
        });
    }

    // ===== SHOW CONTENT =====
    function fiveShowContent(tab) {
        const contentArea = document.getElementById('fiveContentArea');

        switch (tab) {
            case 'learn-addition':
                contentArea.innerHTML = fiveCreateLearnSection('addition');
                break;
            case 'practice-addition':
                contentArea.innerHTML = fiveCreatePracticeSection('addition');
                fiveAttachPracticeEvents('addition');
                break;
            case 'learn-subtraction':
                contentArea.innerHTML = fiveCreateLearnSection('subtraction');
                break;
            case 'practice-subtraction':
                contentArea.innerHTML = fiveCreatePracticeSection('subtraction');
                fiveAttachPracticeEvents('subtraction');
                break;
            case 'quiz':
                contentArea.innerHTML = fiveCreateQuizSelection();
                fiveAttachQuizSelectionEvents();
                break;
        }
    }

    // ===== CREATE LEARN SECTION =====
    function fiveCreateLearnSection(type) {
        const isAddition = type === 'addition';
        const definition = isAddition
            ? "Addition means putting things together to find the total!"
            : "Subtraction means taking away to find what's left!";

        const num1 = isAddition ? 2 : 5;
        const num2 = isAddition ? 3 : 2;
        const answer = isAddition ? 5 : 3;
        const operator = isAddition ? '+' : '−';
        const fruit = fiveFruits[0];

        let itemsHTML = '';
        if (isAddition) {
            // Show two groups
            for (let i = 0; i < num1; i++) {
                itemsHTML += `<div class="five-item" style="animation-delay: ${i * 0.1}s"><img src="${fruit.image}" alt="${fruit.name}"></div>`;
            }
            itemsHTML += `<div class="five-operator">${operator}</div>`;
            for (let i = 0; i < num2; i++) {
                itemsHTML += `<div class="five-item" style="animation-delay: ${(num1 + i) * 0.1}s"><img src="${fruit.image}" alt="${fruit.name}"></div>`;
            }
            itemsHTML += `<div class="five-operator">=</div>`;
            for (let i = 0; i < answer; i++) {
                itemsHTML += `<div class="five-item" style="animation-delay: ${(num1 + num2 + i) * 0.1}s"><img src="${fruit.image}" alt="${fruit.name}"></div>`;
            }
        } else {
            // Show subtraction
            for (let i = 0; i < num1; i++) {
                itemsHTML += `<div class="five-item" style="animation-delay: ${i * 0.1}s"><img src="${fruit.image}" alt="${fruit.name}"></div>`;
            }
            itemsHTML += `<div class="five-operator">${operator}</div>`;
            for (let i = 0; i < num2; i++) {
                itemsHTML += `<div class="five-item" style="animation-delay: ${(num1 + i) * 0.1}s; opacity: 0.3;"><img src="${fruit.image}" alt="${fruit.name}"></div>`;
            }
            itemsHTML += `<div class="five-operator">=</div>`;
            for (let i = 0; i < answer; i++) {
                itemsHTML += `<div class="five-item" style="animation-delay: ${(num1 + num2 + i) * 0.1}s"><img src="${fruit.image}" alt="${fruit.name}"></div>`;
            }
        }

        return `
            <div class="five-content-section active">
                <div class="five-learn-card">
                    <div class="five-definition">${definition}</div>
                    <div class="five-example-title">Let's see an example with ${fruit.name}s:</div>
                    <div class="five-visual-example">
                        ${itemsHTML}
                    </div>
                    <div class="five-equation">${num1} ${operator} ${num2} = ${answer}</div>
                </div>
            </div>
        `;
    }

    // ===== CREATE PRACTICE SECTION =====
    function fiveCreatePracticeSection(type) {
        const questions = type === 'addition' ? fivePracticeData.addition : fivePracticeData.subtraction;
        const title = type === 'addition' ? 'Addition Practice' : 'Subtraction Practice';

        let questionsHTML = questions.map((q, index) => {
            const operator = q.type === 'addition' ? '+' : '−';
            let itemsHTML = '';

            if (q.type === 'addition') {
                for (let i = 0; i < q.num1; i++) {
                    itemsHTML += `<div class="five-item"><img src="${q.fruit.image}" alt="${q.fruit.name}"></div>`;
                }
                itemsHTML += `<div class="five-operator">${operator}</div>`;
                for (let i = 0; i < q.num2; i++) {
                    itemsHTML += `<div class="five-item"><img src="${q.fruit.image}" alt="${q.fruit.name}"></div>`;
                }
            } else {
                for (let i = 0; i < q.num1; i++) {
                    itemsHTML += `<div class="five-item"><img src="${q.fruit.image}" alt="${q.fruit.name}"></div>`;
                }
                itemsHTML += `<div class="five-operator">${operator}</div>`;
                for (let i = 0; i < q.num2; i++) {
                    itemsHTML += `<div class="five-item" style="opacity: 0.3;"><img src="${q.fruit.image}" alt="${q.fruit.name}"></div>`;
                }
            }

            return `
                <div class="five-practice-question" data-index="${index}">
                    <div class="five-question-number">Question ${index + 1} of ${questions.length}</div>
                    <div class="five-visual-example">
                        ${itemsHTML}
                    </div>
                    <div class="five-equation">
                        ${q.num1} ${operator} ${q.num2} = 
                        <input type="number" class="five-answer-input" data-answer="${q.answer}" min="0" max="10" />
                    </div>
                    <button class="five-check-btn" data-index="${index}">Check Answer</button>
                    <div class="five-feedback"></div>
                    <button class="five-next-btn" data-index="${index}">Next Question</button>
                </div>
            `;
        }).join('');

        return `
            <div class="five-content-section active">
                <div class="five-learn-card">
                    <div class="five-example-title">${title}</div>
                    ${questionsHTML}
                </div>
            </div>
        `;
    }

    // ===== ATTACH PRACTICE EVENTS =====
    function fiveAttachPracticeEvents(type) {
        document.querySelectorAll('.five-check-btn').forEach(btn => {
            btn.onclick = () => {
                const index = parseInt(btn.dataset.index);
                const questionDiv = btn.closest('.five-practice-question');
                const input = questionDiv.querySelector('.five-answer-input');
                const feedback = questionDiv.querySelector('.five-feedback');
                const nextBtn = questionDiv.querySelector('.five-next-btn');
                const correctAnswer = parseInt(input.dataset.answer);
                const userAnswer = parseInt(input.value);

                if (isNaN(userAnswer)) {
                    alert('Please enter an answer!');
                    return;
                }

                btn.disabled = true;
                input.disabled = true;

                if (userAnswer === correctAnswer) {
                    feedback.className = 'five-feedback correct';
                    feedback.textContent = 'Well Done! That\'s Correct!';
                    fiveState.totalScore += 1;
                    nextBtn.classList.add('show');
                } else {
                    feedback.className = 'five-feedback wrong';
                    feedback.textContent = `Not quite! The correct answer is ${correctAnswer}`;
                    nextBtn.classList.add('show');
                }

                fiveUpdateGameScore();
            };
        });

        document.querySelectorAll('.five-next-btn').forEach(btn => {
            btn.onclick = () => {
                const index = parseInt(btn.dataset.index);
                const questions = type === 'addition' ? fivePracticeData.addition : fivePracticeData.subtraction;

                if (index < questions.length - 1) {
                    const nextQuestion = document.querySelector(`[data-index="${index + 1}"]`).closest('.five-practice-question');
                    nextQuestion.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    alert('You have completed all practice questions! Great job!');
                }
            };
        });
    }

    // ===== CREATE QUIZ SELECTION =====
    function fiveCreateQuizSelection() {
        return `
            <div class="five-content-section active">
                <div class="five-learn-card">
                    <div class="five-example-title">Choose Your Quiz Type</div>
                    <div class="five-quiz-options">
                        <button class="five-quiz-option-btn" data-type="addition">Addition Only</button>
                        <button class="five-quiz-option-btn" data-type="subtraction">Subtraction Only</button>
                        <button class="five-quiz-option-btn" data-type="mixed">Mixed (Both)</button>
                    </div>
                </div>
                <div class="five-quiz-container" id="fiveQuizContainer"></div>
            </div>
        `;
    }

    // ===== ATTACH QUIZ SELECTION EVENTS =====
    function fiveAttachQuizSelectionEvents() {
        document.querySelectorAll('.five-quiz-option-btn').forEach(btn => {
            btn.onclick = () => {
                fiveState.quizType = btn.dataset.type;
                fiveStartQuiz();
            };
        });
    }

    // ===== START QUIZ =====
    function fiveStartQuiz() {
        fiveState.quizQuestions = fiveGenerateQuizQuestions();
        fiveState.currentQuizIndex = 0;
        fiveState.quizScore = 0;
        fiveState.correctAnswers = 0;
        fiveState.hintUsed = false;

        const container = document.getElementById('fiveQuizContainer');
        container.classList.add('active');
        fiveShowQuizQuestion();
    }

    // ===== GENERATE QUIZ QUESTIONS =====
    function fiveGenerateQuizQuestions() {
        const questions = [];

        for (let i = 0; i < 10; i++) {
            let type;
            if (fiveState.quizType === 'mixed') {
                type = Math.random() > 0.5 ? 'addition' : 'subtraction';
            } else {
                type = fiveState.quizType;
            }

            let num1, num2, answer;

            if (type === 'addition') {
                num1 = Math.floor(Math.random() * 11);
                num2 = Math.floor(Math.random() * (11 - num1));
                answer = num1 + num2;
            } else {
                num1 = Math.floor(Math.random() * 11);
                num2 = Math.floor(Math.random() * (num1 + 1));
                answer = num1 - num2;
            }

            const options = fiveGenerateOptions(answer);

            questions.push({
                type,
                num1,
                num2,
                answer,
                options
            });
        }

        return questions;
    }

    // ===== GENERATE OPTIONS =====
    function fiveGenerateOptions(correctAnswer) {
        const options = [correctAnswer];

        while (options.length < 4) {
            const wrongAnswer = Math.floor(Math.random() * 11);
            if (!options.includes(wrongAnswer)) {
                options.push(wrongAnswer);
            }
        }

        return options.sort(() => Math.random() - 0.5);
    }

    // ===== SHOW QUIZ QUESTION =====
    function fiveShowQuizQuestion() {
        const container = document.getElementById('fiveQuizContainer');
        const question = fiveState.quizQuestions[fiveState.currentQuizIndex];
        const operator = question.type === 'addition' ? '+' : '−';

        const optionsHTML = question.options.map(opt => `
            <button class="five-answer-btn" data-answer="${opt}">${opt}</button>
        `).join('');

        container.innerHTML = `
            <div class="five-quiz-header">
                <div class="five-quiz-progress">
                    <div class="five-question-counter">Question ${fiveState.currentQuizIndex + 1} / 10</div>
                    <div class="five-score-display">Score: ${fiveState.quizScore}</div>
                    <button class="five-hint-btn" id="fiveHintBtn" ${fiveState.hintUsed ? 'disabled' : ''}>
                        50:50 Hint ${fiveState.hintUsed ? '(Used)' : ''}
                    </button>
                </div>
            </div>

            <div class="five-quiz-question">
                <div class="five-quiz-question-text">${question.num1} ${operator} ${question.num2} = ?</div>
                <div class="five-quiz-answers" id="fiveQuizAnswers">
                    ${optionsHTML}
                </div>
            </div>
        `;

        fiveAttachQuizAnswerEvents(question);
    }

    // ===== ATTACH QUIZ ANSWER EVENTS =====
    function fiveAttachQuizAnswerEvents(question) {
        const hintBtn = document.getElementById('fiveHintBtn');
        if (hintBtn) {
            hintBtn.onclick = () => {
                fiveUseHint(question);
            };
        }

        document.querySelectorAll('.five-answer-btn').forEach(btn => {
            btn.onclick = () => {
                const userAnswer = parseInt(btn.dataset.answer);
                fiveCheckQuizAnswer(userAnswer, question, btn);
            };
        });
    }

    // ===== USE HINT =====
    function fiveUseHint(question) {
        fiveState.hintUsed = true;

        const wrongOptions = question.options.filter(opt => opt !== question.answer);
        const toRemove = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);

        document.querySelectorAll('.five-answer-btn').forEach(btn => {
            const answer = parseInt(btn.dataset.answer);
            if (toRemove.includes(answer)) {
                btn.classList.add('hidden');
            }
        });

        document.getElementById('fiveHintBtn').disabled = true;
        document.getElementById('fiveHintBtn').textContent = '50:50 Hint (Used)';
    }

    // ===== CHECK QUIZ ANSWER =====
    function fiveCheckQuizAnswer(userAnswer, question, selectedBtn) {
        const allBtns = document.querySelectorAll('.five-answer-btn');

        allBtns.forEach(btn => {
            btn.disabled = true;
            const answer = parseInt(btn.dataset.answer);

            if (answer === question.answer) {
                btn.classList.add('correct');
            }

            if (userAnswer !== question.answer && parseInt(btn.dataset.answer) === userAnswer) {
                btn.classList.add('wrong');
            }
        });

        if (userAnswer === question.answer) {
            fiveState.quizScore += 1;
            fiveState.correctAnswers += 1;
            fiveState.totalScore += 2; // Quiz questions worth more
        }

        setTimeout(() => {
            fiveState.currentQuizIndex++;
            if (fiveState.currentQuizIndex < 10) {
                fiveShowQuizQuestion();
            } else {
                fiveShowQuizResults();
            }
        }, 1500);
    }

    // ===== SHOW QUIZ RESULTS =====
    function fiveShowQuizResults() {
        const percentage = (fiveState.correctAnswers / 10) * 100;
        let stars = 0;
        if (percentage >= 80) stars = 3;
        else if (percentage >= 50) stars = 2;
        else if (percentage >= 30) stars = 1;

        let encouragement = '';
        if (percentage >= 90) encouragement = 'Outstanding! You are a math superstar!';
        else if (percentage >= 70) encouragement = 'Excellent work! Keep it up!';
        else if (percentage >= 50) encouragement = 'Good job! You\'re learning well!';
        else encouragement = 'Great effort! Practice makes perfect!';

        const overlay = document.getElementById('fiveResultOverlay');
        overlay.innerHTML = `
            <div class="five-result-card">
                <div class="five-result-title">Quiz Complete!</div>
                
                <div class="five-stars-container">
                    <div class="five-star ${stars >= 1 ? 'filled' : ''}">⭐</div>
                    <div class="five-star ${stars >= 2 ? 'filled' : ''}">⭐</div>
                    <div class="five-star ${stars >= 3 ? 'filled' : ''}">⭐</div>
                </div>

                <div class="five-result-stats">
                    <div class="five-stat-item">Correct Answers: ${fiveState.correctAnswers} / 10</div>
                    <div class="five-stat-item">Score: ${fiveState.quizScore} points</div>
                    <div class="five-stat-item">Percentage: ${percentage.toFixed(0)}%</div>
                </div>

                <div class="five-encouragement">${encouragement}</div>

                <button class="five-play-again-btn" id="fivePlayAgainBtn">Try Another Quiz!</button>
            </div>
        `;

        overlay.classList.add('active');
        fiveShowConfetti();
        fiveUpdateGameScore();

        document.getElementById('fivePlayAgainBtn').onclick = () => {
            overlay.classList.remove('active');
            fiveShowContent('quiz');
        };

        setTimeout(() => {
            document.querySelectorAll('.five-star.filled').forEach((star, index) => {
                setTimeout(() => {
                    star.style.animation = 'fiveStarPop 0.5s ease-out';
                }, index * 200);
            });
        }, 300);
    }

    // ===== SHOW CONFETTI =====
    function fiveShowConfetti() {
        const container = document.getElementById('fiveConfettiContainer');
        container.classList.add('active');

        const colors = ['#ffd700', '#ff6b6b', '#4834d4', '#00d2d3', '#a8e6cf', '#ff6ec7', '#ffa500'];

        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'five-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }, i * 20);
        }

        setTimeout(() => {
            container.classList.remove('active');
        }, 3500);
    }

    // ===== UPDATE GAME SCORE =====
    function fiveUpdateGameScore() {
        const maxScore = 50;
        const currentScore = Math.min(fiveState.totalScore, maxScore);

        // Update in gameState
        gameState.levels[levelIndex].games[gameIndex].score = currentScore;

        // Calculate level score
        const levelScore = gameState.levels[levelIndex].games.reduce((sum, g) => sum + g.score, 0);
        gameState.levels[levelIndex].score = levelScore;

        const completionPercentage = (levelScore / gameState.levels[levelIndex].maxScore) * 100;

        // Check for level completion
        if (completionPercentage >= gameState.levels[levelIndex].requiredScore && !gameState.levels[levelIndex].completed) {
            gameState.levels[levelIndex].completed = true;
            gameState.levels[levelIndex].status = 'completed';

            // Unlock next level
            if (levelIndex < gameState.levels.length - 1) {
                const nextLevel = gameState.levels[levelIndex + 1];
                if (nextLevel.status === 'locked') {
                    nextLevel.status = 'unlocked';
                    createConfetti();
                }
            }
        }

        // Save to localStorage
        localStorage.setItem('fiveAddSubProgress', JSON.stringify({ score: currentScore }));
        saveProgress();
        renderLevels();
    }

    // ===== CLOSE MODAL =====
    function fiveCloseModal() {
        const modal = document.getElementById('fiveMainModal');
        if (modal) {
            modal.remove();
        }
    }

    // ===== INITIALIZE =====
    fiveCreateModal();
}

// Export function to global scope
window.fiveLaunchAdditionSubtraction = fiveLaunchAdditionSubtraction;