// ===== NINE: Division Groups Tool =====

function nineLaunchDivisionGroups(levelIndex, gameIndex) {
    // ===== STATE MANAGEMENT =====
    const nineState = {
        currentTab: 'learn',
        totalScore: 0,
        learnScore: 0,
        quizScore: 0,
        dragScore: 0,
        quizQuestions: [],
        currentQuizIndex: 0,
        correctAnswers: 0,
        hintUsed: false
    };

    // Load saved progress
    const nineSavedProgress = JSON.parse(localStorage.getItem('nineDivisionProgress') || '{"learnScore": 0, "quizScore": 0, "dragScore": 0}');
    nineState.learnScore = nineSavedProgress.learnScore || 0;
    nineState.quizScore = nineSavedProgress.quizScore || 0;
    nineState.dragScore = nineSavedProgress.dragScore || 0;
    nineState.totalScore = nineState.learnScore + nineState.quizScore + nineState.dragScore;

    // ===== QUIZ QUESTIONS POOL =====
    const nineQuizPool = [
        { question: "Can you divide 12 into 3 equal groups?", total: 12, divisor: 3, answer: 4 },
        { question: "Can you divide 20 into 4 equal groups?", total: 20, divisor: 4, answer: 5 },
        { question: "Can you divide 15 into 5 equal groups?", total: 15, divisor: 5, answer: 3 },
        { question: "Can you divide 18 into 6 equal groups?", total: 18, divisor: 6, answer: 3 },
        { question: "Can you divide 10 into 2 equal groups?", total: 10, divisor: 2, answer: 5 },
        { question: "Can you divide 24 into 4 equal groups?", total: 24, divisor: 4, answer: 6 },
        { question: "Can you divide 30 into 5 equal groups?", total: 30, divisor: 5, answer: 6 },
        { question: "Can you divide 16 into 4 equal groups?", total: 16, divisor: 4, answer: 4 },
        { question: "Can you divide 21 into 3 equal groups?", total: 21, divisor: 3, answer: 7 },
        { question: "Can you divide 25 into 5 equal groups?", total: 25, divisor: 5, answer: 5 },
        { question: "Can you divide 14 into 2 equal groups?", total: 14, divisor: 2, answer: 7 },
        { question: "Can you divide 27 into 3 equal groups?", total: 27, divisor: 3, answer: 9 },
        { question: "Can you divide 32 into 8 equal groups?", total: 32, divisor: 8, answer: 4 },
        { question: "Can you divide 35 into 7 equal groups?", total: 35, divisor: 7, answer: 5 },
        { question: "Can you divide 40 into 5 equal groups?", total: 40, divisor: 5, answer: 8 },
        { question: "Can you divide 36 into 6 equal groups?", total: 36, divisor: 6, answer: 6 },
        { question: "Can you divide 45 into 9 equal groups?", total: 45, divisor: 9, answer: 5 },
        { question: "Can you divide 28 into 4 equal groups?", total: 28, divisor: 4, answer: 7 },
        { question: "Can you divide 33 into 3 equal groups?", total: 33, divisor: 3, answer: 11 },
        { question: "Can you divide 50 into 10 equal groups?", total: 50, divisor: 10, answer: 5 }
    ];

    // ===== CREATE MODAL =====
    function nineCreateModal() {
        const modal = document.createElement('div');
        modal.className = 'nine-main-modal active';
        modal.id = 'nineMainModal';
        modal.innerHTML = `
            <div class="nine-container">
                <button class="nine-close-btn" id="nineCloseBtn">✕</button>
                
                <div class="nine-header">
                    <h1 class="nine-title">Division Groups</h1>
                    <p class="nine-subtitle">Learn to divide and make equal groups</p>
                </div>

                <div class="nine-nav-tabs" id="nineNavTabs">
                    <button class="nine-tab-btn active" data-tab="learn">Learn Division</button>
                    <button class="nine-tab-btn" data-tab="tool">Interactive Tool</button>
                    <button class="nine-tab-btn" data-tab="quiz">Quiz Challenge</button>
                    <button class="nine-tab-btn" data-tab="drag">Drag & Drop Game</button>
                </div>

                <div id="nineContentArea"></div>
            </div>

            <div class="nine-result-overlay" id="nineResultOverlay"></div>
            <div class="nine-confetti-container" id="nineConfettiContainer"></div>
        `;

        document.body.appendChild(modal);
        nineAttachEvents();
        nineShowContent(nineState.currentTab);
    }

    // ===== ATTACH EVENTS =====
    function nineAttachEvents() {
        document.getElementById('nineCloseBtn').onclick = nineCloseModal;

        document.querySelectorAll('.nine-tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.nine-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                nineState.currentTab = btn.dataset.tab;
                nineShowContent(btn.dataset.tab);
            };
        });
    }

    // ===== SHOW CONTENT =====
    function nineShowContent(tab) {
        const contentArea = document.getElementById('nineContentArea');

        switch (tab) {
            case 'learn':
                contentArea.innerHTML = nineCreateLearnSection();
                nineMarkLearnComplete();
                break;
            case 'tool':
                contentArea.innerHTML = nineCreateToolSection();
                nineAttachToolEvents();
                break;
            case 'quiz':
                contentArea.innerHTML = nineCreateQuizSection();
                nineStartQuiz();
                break;
            case 'drag':
                contentArea.innerHTML = nineCreateDragSection();
                nineAttachDragEvents();
                break;
        }
    }

    // ===== CREATE LEARN SECTION =====
    function nineCreateLearnSection() {
        return `
            <div class="nine-content-section active">
                <div class="nine-learn-card">
                    <!-- What is Division -->
                    <div class="nine-definition-box">
                        <div class="nine-definition-title">What is Division?</div>
                        <div class="nine-definition-text">
                            Division means splitting things into equal groups. It helps us share things fairly among friends!
                        </div>
                    </div>

                    <!-- How to Calculate -->
                    <div class="nine-definition-box">
                        <div class="nine-definition-title">How to Calculate Division?</div>
                        <div class="nine-definition-text">
                            To divide, we split the total number into equal parts. For example: 12 ÷ 3 = 4 means 12 things divided into 3 groups gives us 4 in each group.
                        </div>
                    </div>

                    <!-- Why Division is Required -->
                    <div class="nine-definition-box">
                        <div class="nine-definition-title">Why Do We Need Division?</div>
                        <div class="nine-definition-text">
                            Division helps us share things equally, make groups, and solve everyday problems like sharing candies or organizing toys!
                        </div>
                    </div>

                    <!-- How Division Helps in Groups -->
                    <div class="nine-definition-box">
                        <div class="nine-definition-title">How Division Helps Us Make Groups?</div>
                        <div class="nine-definition-text">
                            When we want to organize things into groups, division tells us how many items go in each group or how many groups we can make!
                        </div>
                    </div>

                    <!-- Example 1: Number of Groups -->
                    <div class="nine-example-box">
                        <div class="nine-example-title">Example 1: Making Groups (Number of Groups)</div>
                        <div class="nine-example-content">
                            <div class="nine-calculation">
                                We have 12 balls and want to make 4 groups
                                <br>
                                12 ÷ 4 = 3
                                <br>
                                Each group will have 3 balls
                            </div>

                            <div class="nine-visual-groups" id="nineExample1Visual"></div>

                            <div class="nine-explanation-box">
                                <div class="nine-explanation-title">Step-by-Step Explanation</div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 1: Start with total balls</div>
                                    <div class="nine-step-text">We have 12 balls in total</div>
                                </div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 2: Decide number of groups</div>
                                    <div class="nine-step-text">We want to make 4 equal groups</div>
                                </div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 3: Divide equally</div>
                                    <div class="nine-step-text">12 ÷ 4 = 3, so each group gets 3 balls</div>
                                </div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 4: Verify</div>
                                    <div class="nine-step-text">4 groups × 3 balls = 12 balls (Correct!)</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Example 2: Group Size -->
                    <div class="nine-example-box">
                        <div class="nine-example-title">Example 2: Making Groups (Group Size)</div>
                        <div class="nine-example-content">
                            <div class="nine-calculation">
                                We have 12 balls and want 3 balls in each group
                                <br>
                                12 ÷ 3 = 4
                                <br>
                                We will need 4 groups
                            </div>

                            <div class="nine-visual-groups" id="nineExample2Visual"></div>

                            <div class="nine-explanation-box">
                                <div class="nine-explanation-title">Step-by-Step Explanation</div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 1: Start with total balls</div>
                                    <div class="nine-step-text">We have 12 balls in total</div>
                                </div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 2: Decide group size</div>
                                    <div class="nine-step-text">We want 3 balls in each group</div>
                                </div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 3: Calculate number of groups</div>
                                    <div class="nine-step-text">12 ÷ 3 = 4, so we need 4 groups</div>
                                </div>
                                <div class="nine-step">
                                    <div class="nine-step-title">Step 4: Verify</div>
                                    <div class="nine-step-text">4 groups × 3 balls = 12 balls (Correct!)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== MARK LEARN COMPLETE =====
    function nineMarkLearnComplete() {
        // Visualize Example 1
        const example1Container = document.getElementById('nineExample1Visual');
        if (example1Container) {
            for (let i = 1; i <= 4; i++) {
                const groupBox = document.createElement('div');
                groupBox.className = 'nine-group-box';
                groupBox.innerHTML = `
                    <div class="nine-group-label">Group ${i}</div>
                    <div class="nine-balls-container">
                        ${Array(3).fill('').map((_, idx) =>
                    `<div class="nine-ball" style="animation-delay: ${idx * 0.1}s"></div>`
                ).join('')}
                    </div>
                `;
                example1Container.appendChild(groupBox);
            }
        }

        // Visualize Example 2
        const example2Container = document.getElementById('nineExample2Visual');
        if (example2Container) {
            for (let i = 1; i <= 4; i++) {
                const groupBox = document.createElement('div');
                groupBox.className = 'nine-group-box';
                groupBox.innerHTML = `
                    <div class="nine-group-label">Group ${i}</div>
                    <div class="nine-balls-container">
                        ${Array(3).fill('').map((_, idx) =>
                    `<div class="nine-ball" style="animation-delay: ${idx * 0.1}s"></div>`
                ).join('')}
                    </div>
                `;
                example2Container.appendChild(groupBox);
            }
        }

        // Award points for visiting learn section (only once)
        if (nineState.learnScore === 0) {
            nineState.learnScore = 5;
            nineUpdateGameScore();
        }
    }

    // ===== CREATE TOOL SECTION =====
    function nineCreateToolSection() {
        return `
            <div class="nine-content-section active">
                <div class="nine-tool-box">
                    <div class="nine-input-group">
                        <label class="nine-input-label">Enter total number of balls:</label>
                        <input type="number" id="nineTotalInput" class="nine-input-field" min="1" max="100" placeholder="Enter number">
                    </div>

                    <div class="nine-input-group">
                        <label class="nine-input-label">Choose:</label>
                        <div class="nine-radio-group">
                            <div class="nine-radio-option">
                                <input type="radio" id="nineOptionGroups" name="nineOption" value="groups" checked>
                                <label for="nineOptionGroups">Number of groups</label>
                            </div>
                            <div class="nine-radio-option">
                                <input type="radio" id="nineOptionSize" name="nineOption" value="size">
                                <label for="nineOptionSize">Group size</label>
                            </div>
                        </div>
                    </div>

                    <div class="nine-input-group">
                        <label class="nine-input-label" id="nineSecondLabel">Enter number of groups:</label>
                        <input type="number" id="nineSecondInput" class="nine-input-field" min="1" placeholder="Enter number">
                    </div>

                    <button class="nine-make-groups-btn" id="nineMakeGroupsBtn">Make Groups</button>

                    <div class="nine-output-area" id="nineOutputArea">
                        <div class="nine-output-title">Visual Output:</div>
                        <div class="nine-visual-groups" id="nineToolVisual"></div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH TOOL EVENTS =====
    function nineAttachToolEvents() {
        const totalInput = document.getElementById('nineTotalInput');
        const secondInput = document.getElementById('nineSecondInput');
        const secondLabel = document.getElementById('nineSecondLabel');
        const makeBtn = document.getElementById('nineMakeGroupsBtn');
        const optionGroups = document.getElementById('nineOptionGroups');
        const optionSize = document.getElementById('nineOptionSize');

        // Update label based on selection
        optionGroups.onchange = optionSize.onchange = () => {
            if (optionGroups.checked) {
                secondLabel.textContent = 'Enter number of groups:';
            } else {
                secondLabel.textContent = 'Enter group size:';
            }
        };

        // Make groups button
        makeBtn.onclick = () => {
            const total = parseInt(totalInput.value);
            const second = parseInt(secondInput.value);

            if (!total || !second || total <= 0 || second <= 0) {
                alert('Please enter valid numbers!');
                return;
            }

            let numGroups, groupSize;

            if (optionGroups.checked) {
                numGroups = second;
                groupSize = Math.floor(total / numGroups);

                if (total % numGroups !== 0) {
                    alert(`Cannot divide ${total} equally into ${numGroups} groups. Try different numbers!`);
                    return;
                }
            } else {
                groupSize = second;
                numGroups = Math.floor(total / groupSize);

                if (total % groupSize !== 0) {
                    alert(`Cannot divide ${total} equally with ${groupSize} in each group. Try different numbers!`);
                    return;
                }
            }

            nineDisplayToolOutput(numGroups, groupSize);
        };
    }

    // ===== DISPLAY TOOL OUTPUT =====
    function nineDisplayToolOutput(numGroups, groupSize) {
        const outputArea = document.getElementById('nineOutputArea');
        const visualContainer = document.getElementById('nineToolVisual');

        visualContainer.innerHTML = '';

        for (let i = 1; i <= numGroups; i++) {
            const groupBox = document.createElement('div');
            groupBox.className = 'nine-group-box';
            groupBox.innerHTML = `
                <div class="nine-group-label">Group ${i}</div>
                <div class="nine-balls-container">
                    ${Array(groupSize).fill('').map((_, idx) =>
                `<div class="nine-ball" style="animation-delay: ${idx * 0.05}s"></div>`
            ).join('')}
                </div>
            `;
            visualContainer.appendChild(groupBox);
        }

        outputArea.classList.add('active');
    }

    // ===== CREATE QUIZ SECTION =====
    function nineCreateQuizSection() {
        return `
            <div class="nine-content-section active">
                <div class="nine-quiz-container" id="nineQuizContainer"></div>
            </div>
        `;
    }

    // ===== START QUIZ =====
    function nineStartQuiz() {
        // Select 10 unique random questions
        const shuffled = [...nineQuizPool].sort(() => Math.random() - 0.5);
        nineState.quizQuestions = shuffled.slice(0, 10);
        nineState.currentQuizIndex = 0;
        nineState.correctAnswers = 0;
        nineState.hintUsed = false;

        nineShowQuizQuestion();
    }

    // ===== GENERATE QUIZ OPTIONS =====
    function nineGenerateOptions(correctAnswer) {
        const options = [correctAnswer];

        while (options.length < 4) {
            const wrong = Math.max(1, correctAnswer + Math.floor(Math.random() * 5) - 2);
            if (!options.includes(wrong)) {
                options.push(wrong);
            }
        }

        return options.sort(() => Math.random() - 0.5);
    }

    // ===== SHOW QUIZ QUESTION =====
    function nineShowQuizQuestion() {
        const container = document.getElementById('nineQuizContainer');
        const question = nineState.quizQuestions[nineState.currentQuizIndex];
        const options = nineGenerateOptions(question.answer);

        const optionsHTML = options.map(opt => `
            <button class="nine-option-btn" data-answer="${opt}">${opt}</button>
        `).join('');

        container.innerHTML = `
            <div class="nine-quiz-header">
                <div class="nine-quiz-progress">
                    <div class="nine-question-counter">Question ${nineState.currentQuizIndex + 1} / 10</div>
                    <div class="nine-score-display">Score: ${nineState.correctAnswers}</div>
                    <button class="nine-hint-btn" id="nineHintBtn" ${nineState.hintUsed ? 'disabled' : ''}>
                        50:50 Hint ${nineState.hintUsed ? '(Used)' : ''}
                    </button>
                </div>
            </div>

            <div class="nine-quiz-question">
                <div class="nine-quiz-question-text">${question.question}</div>
                <div class="nine-quiz-options" id="nineQuizOptions">
                    ${optionsHTML}
                </div>
            </div>

            <div class="nine-explanation-area" id="nineExplanationArea"></div>
        `;

        nineAttachQuizEvents(question, options);
    }

    // ===== ATTACH QUIZ EVENTS =====
    function nineAttachQuizEvents(question, options) {
        const hintBtn = document.getElementById('nineHintBtn');
        if (hintBtn && !nineState.hintUsed) {
            hintBtn.onclick = () => {
                nineUseHint(question, options);
            };
        }

        document.querySelectorAll('.nine-option-btn').forEach(btn => {
            btn.onclick = () => {
                const userAnswer = parseInt(btn.dataset.answer);
                nineCheckQuizAnswer(userAnswer, question, btn);
            };
        });
    }

    // ===== USE HINT =====
    function nineUseHint(question, options) {
        nineState.hintUsed = true;

        const wrongOptions = options.filter(opt => opt !== question.answer);
        const toRemove = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);

        document.querySelectorAll('.nine-option-btn').forEach(btn => {
            const answer = parseInt(btn.dataset.answer);
            if (toRemove.includes(answer)) {
                btn.classList.add('hidden');
            }
        });

        document.getElementById('nineHintBtn').disabled = true;
        document.getElementById('nineHintBtn').textContent = '50:50 Hint (Used)';
    }

    // ===== CHECK QUIZ ANSWER =====
    function nineCheckQuizAnswer(userAnswer, question, selectedBtn) {
        const allBtns = document.querySelectorAll('.nine-option-btn');
        const explanationArea = document.getElementById('nineExplanationArea');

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
            nineState.correctAnswers += 1;
            explanationArea.innerHTML = `
            <div class="nine-explanation-title">Yay! You made perfect groups!</div>
            <button class="nine-next-question-btn" id="nineNextQuestionBtn">Next Question ➡️</button>
        `;
        } else {
            // Show detailed explanation
            const numGroups = question.divisor;
            const groupSize = question.answer;

            let visualHTML = '';
            for (let i = 1; i <= numGroups; i++) {
                visualHTML += `
                <div class="nine-group-box">
                    <div class="nine-group-label">Group ${i}</div>
                    <div class="nine-balls-container">
                        ${Array(groupSize).fill('').map(() => '<div class="nine-ball"></div>').join('')}
                    </div>
                </div>
            `;
            }

            explanationArea.innerHTML = `
            <div class="nine-explanation-title">Let's learn how to solve this!</div>
            <div class="nine-step">
                <div class="nine-step-title">Step 1: Understand the problem</div>
                <div class="nine-step-text">We have ${question.total} balls and need to make ${numGroups} equal groups</div>
            </div>
            <div class="nine-step">
                <div class="nine-step-title">Step 2: Calculate division</div>
                <div class="nine-step-text">${question.total} ÷ ${numGroups} = ${groupSize}</div>
            </div>
            <div class="nine-step">
                <div class="nine-step-title">Step 3: Visualize groups</div>
                <div class="nine-visual-groups">${visualHTML}</div>
            </div>
            <div class="nine-step">
                <div class="nine-step-title">Step 4: Verify answer</div>
                <div class="nine-step-text">${numGroups} groups × ${groupSize} balls = ${question.total} balls</div>
            </div>
            <button class="nine-next-question-btn" id="nineNextQuestionBtn">Next Question ➡️</button>
        `;
        }

        explanationArea.classList.add('active');

        // Attach event to Next button
        document.getElementById('nineNextQuestionBtn').onclick = () => {
            nineState.currentQuizIndex++;
            if (nineState.currentQuizIndex < 10) {
                nineShowQuizQuestion();
            } else {
                nineShowQuizResults();
            }
        };
    }

    // ===== SHOW QUIZ RESULTS =====
    function nineShowQuizResults() {
        const percentage = (nineState.correctAnswers / 10) * 100;
        let stars = 0;
        if (percentage >= 80) stars = 3;
        else if (percentage >= 50) stars = 2;
        else if (percentage >= 30) stars = 1;

        let encouragement = '';
        if (percentage >= 90) encouragement = 'Amazing! You are a division master!';
        else if (percentage >= 70) encouragement = 'Great job! You understand division very well!';
        else if (percentage >= 50) encouragement = 'Good work! Keep practicing!';
        else encouragement = 'Nice try! Practice makes perfect!';

        // Update quiz score (max 10)
        if (nineState.correctAnswers > nineState.quizScore) {
            nineState.quizScore = nineState.correctAnswers;
            nineUpdateGameScore();
        }

        const overlay = document.getElementById('nineResultOverlay');

        if (percentage >= 30) {
            overlay.innerHTML = `
                <div class="nine-result-card">
                    <div class="nine-result-title">Quiz Complete!</div>
                    
                    <div class="nine-stars-container">
                        <div class="nine-star ${stars >= 1 ? 'filled' : ''}">⭐</div>
                        <div class="nine-star ${stars >= 2 ? 'filled' : ''}">⭐</div>
                        <div class="nine-star ${stars >= 3 ? 'filled' : ''}">⭐</div>
                    </div>

                    <div class="nine-result-stats">
                        <div class="nine-stat-item">Correct Answers: ${nineState.correctAnswers} / 10</div>
                        <div class="nine-stat-item">Score: ${nineState.correctAnswers} points</div>
                        <div class="nine-stat-item">Percentage: ${percentage.toFixed(0)}%</div>
                    </div>

                    <div class="nine-encouragement">${encouragement}</div>

                    <button class="nine-play-again-btn" id="ninePlayAgainBtn">Try Again!</button>
                </div>
            `;

            nineShowConfetti();

            setTimeout(() => {
                document.querySelectorAll('.nine-star.filled').forEach((star, index) => {
                    setTimeout(() => {
                        star.style.animation = 'nineStarPop 0.6s ease-out';
                    }, index * 250);
                });
            }, 400);
        } else {
            overlay.innerHTML = `
                <div class="nine-result-card">
                    <div class="nine-result-title">Quiz Complete</div>

                    <div class="nine-result-stats">
                        <div class="nine-stat-item">Correct Answers: ${nineState.correctAnswers} / 10</div>
                        <div class="nine-stat-item">Score: ${nineState.correctAnswers} points</div>
                        <div class="nine-stat-item">Percentage: ${percentage.toFixed(0)}%</div>
                    </div>

                    <div class="nine-encouragement">${encouragement}</div>

                    <button class="nine-play-again-btn" id="ninePlayAgainBtn">Try Again!</button>
                </div>
            `;
        }

        overlay.classList.add('active');

        document.getElementById('ninePlayAgainBtn').onclick = () => {
            overlay.classList.remove('active');
            nineStartQuiz();
        };
    }

    // ===== CREATE DRAG SECTION =====
    function nineCreateDragSection() {
        return `
            <div class="nine-content-section active">
                <div class="nine-drag-container">
                    <div class="nine-drag-setup" id="nineDragSetup">
                        <div class="nine-input-group">
                            <label class="nine-input-label">Number of circles:</label>
                            <input type="number" id="nineDragCircles" class="nine-input-field" min="1" max="50" placeholder="Enter number">
                        </div>

                        <div class="nine-input-group">
                            <label class="nine-input-label">Number of boxes:</label>
                            <input type="number" id="nineDragBoxes" class="nine-input-field" min="1" max="10" placeholder="Enter number">
                        </div>

                        <button class="nine-make-groups-btn" id="nineStartDragBtn">Start Game</button>
                    </div>

                    <div class="nine-drag-play-area" id="nineDragPlayArea">
                        <div class="nine-circles-pool" id="nineCirclesPool">
                            <div class="nine-pool-title">Circles Pool</div>
                            <div class="nine-circles-container" id="nineCirclesContainer"></div>
                        </div>

                        <div class="nine-boxes-area" id="nineBoxesArea"></div>

                        <button class="nine-check-btn" id="nineCheckDragBtn">Check Answer</button>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH DRAG EVENTS =====
    function nineAttachDragEvents() {
        document.getElementById('nineStartDragBtn').onclick = () => {
            const numCircles = parseInt(document.getElementById('nineDragCircles').value);
            const numBoxes = parseInt(document.getElementById('nineDragBoxes').value);

            if (!numCircles || !numBoxes || numCircles <= 0 || numBoxes <= 0) {
                alert('Please enter valid numbers!');
                return;
            }

            if (numCircles % numBoxes !== 0) {
                alert(`${numCircles} circles cannot be divided equally into ${numBoxes} boxes. Try different numbers!`);
                return;
            }

            nineStartDragGame(numCircles, numBoxes);
        };
    }

    // ===== START DRAG GAME =====
    function nineStartDragGame(numCircles, numBoxes) {
        document.getElementById('nineDragSetup').style.display = 'none';
        document.getElementById('nineDragPlayArea').classList.add('active');

        const circlesContainer = document.getElementById('nineCirclesContainer');
        const boxesArea = document.getElementById('nineBoxesArea');

        circlesContainer.innerHTML = '';
        boxesArea.innerHTML = '';

        // Create circles
        for (let i = 0; i < numCircles; i++) {
            const circle = document.createElement('div');
            circle.className = 'nine-draggable-circle';
            circle.draggable = true;
            circle.id = `nineCircle${i}`;
            circlesContainer.appendChild(circle);
        }

        // Create boxes
        for (let i = 0; i < numBoxes; i++) {
            const box = document.createElement('div');
            box.className = 'nine-drop-box';
            box.innerHTML = `
                <div class="nine-box-label">Box ${i + 1}</div>
                <div class="nine-balls-container" data-box="${i}"></div>
            `;
            boxesArea.appendChild(box);
        }

        nineAttachDragDropEvents(numCircles, numBoxes);
    }

    // ===== ATTACH DRAG DROP EVENTS =====
    function nineAttachDragDropEvents(numCircles, numBoxes) {
        let draggedElement = null;

        document.querySelectorAll('.nine-draggable-circle').forEach(circle => {
            circle.addEventListener('dragstart', (e) => {
                draggedElement = e.target;
                e.dataTransfer.effectAllowed = 'move';
            });
        });

        document.querySelectorAll('.nine-drop-box').forEach(box => {
            box.addEventListener('dragover', (e) => {
                e.preventDefault();
                box.classList.add('dragover');
            });

            box.addEventListener('dragleave', () => {
                box.classList.remove('dragover');
            });

            box.addEventListener('drop', (e) => {
                e.preventDefault();
                box.classList.remove('dragover');

                if (draggedElement) {
                    const ballsContainer = box.querySelector('.nine-balls-container');
                    draggedElement.remove();

                    const newBall = document.createElement('div');
                    newBall.className = 'nine-ball';
                    newBall.draggable = true;

                    // Make balls draggable back to pool
                    newBall.addEventListener('dragstart', (e) => {
                        draggedElement = e.target;
                    });

                    ballsContainer.appendChild(newBall);
                }
            });
        });

        // Allow dropping back to pool
        const pool = document.getElementById('nineCirclesContainer');
        pool.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        pool.addEventListener('drop', (e) => {
            e.preventDefault();
            if (draggedElement && draggedElement.classList.contains('nine-ball')) {
                draggedElement.remove();

                const circle = document.createElement('div');
                circle.className = 'nine-draggable-circle';
                circle.draggable = true;

                circle.addEventListener('dragstart', (e) => {
                    draggedElement = e.target;
                });

                pool.appendChild(circle);
            }
        });

        // Check button
        document.getElementById('nineCheckDragBtn').onclick = () => {
            nineCheckDragAnswer(numCircles, numBoxes);
        };
    }

    // ===== CHECK DRAG ANSWER =====
    function nineCheckDragAnswer(numCircles, numBoxes) {
        const expectedPerBox = numCircles / numBoxes;
        let isCorrect = true;

        document.querySelectorAll('.nine-balls-container').forEach(container => {
            const count = container.querySelectorAll('.nine-ball').length;
            if (count !== expectedPerBox) {
                isCorrect = false;
            }
        });

        const overlay = document.getElementById('nineResultOverlay');

        if (isCorrect) {
            // Award points (max 10)
            if (nineState.dragScore < 10) {
                nineState.dragScore = 10;
                nineUpdateGameScore();
            }

            overlay.innerHTML = `
                <div class="nine-result-card">
                    <div class="nine-result-title">Perfect Groups!</div>
                    
                    <div class="nine-stars-container">
                        <div class="nine-star filled">⭐</div>
                        <div class="nine-star filled">⭐</div>
                        <div class="nine-star filled">⭐</div>
                    </div>

                    <div class="nine-result-stats">
                        <div class="nine-stat-item">Points Earned: +10</div>
                    </div>

                    <div class="nine-encouragement">Great job! All boxes have equal circles!</div>

                    <button class="nine-play-again-btn" id="nineDragAgainBtn">Play Again</button>
                </div>
            `;

            nineShowConfetti();

            setTimeout(() => {
                document.querySelectorAll('.nine-star.filled').forEach((star, index) => {
                    setTimeout(() => {
                        star.style.animation = 'nineStarPop 0.6s ease-out';
                    }, index * 250);
                });
            }, 400);
        } else {
            overlay.innerHTML = `
                <div class="nine-result-card">
                    <div class="nine-result-title">Try Again</div>

                    <div class="nine-result-stats">
                        <div class="nine-stat-item">Points Earned: 0</div>
                    </div>

                    <div class="nine-encouragement">Make sure all boxes have equal number of circles. You can do it!</div>

                    <button class="nine-play-again-btn" id="nineDragAgainBtn">Try Again</button>
                </div>
            `;
        }

        overlay.classList.add('active');

        document.getElementById('nineDragAgainBtn').onclick = () => {
            overlay.classList.remove('active');
            document.getElementById('nineDragSetup').style.display = 'block';
            document.getElementById('nineDragPlayArea').classList.remove('active');
        };
    }

    // ===== SHOW CONFETTI =====
    function nineShowConfetti() {
        const container = document.getElementById('nineConfettiContainer');
        container.classList.add('active');

        const colors = ['#ffd700', '#ff6b6b', '#4834d4', '#00d2d3', '#a8e6cf', '#ff6ec7', '#ffa500', '#00b894'];

        for (let i = 0; i < 120; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'nine-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3500);
            }, i * 25);
        }

        setTimeout(() => {
            container.classList.remove('active');
        }, 4000);
    }

    // ===== UPDATE GAME SCORE =====
    function nineUpdateGameScore() {
        nineState.totalScore = nineState.learnScore + nineState.quizScore + nineState.dragScore;
        const currentScore = Math.min(nineState.totalScore, 25);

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
        localStorage.setItem('nineDivisionProgress', JSON.stringify({
            learnScore: nineState.learnScore,
            quizScore: nineState.quizScore,
            dragScore: nineState.dragScore
        }));

        saveProgress();
        renderLevels();
    }

    // ===== CLOSE MODAL =====
    function nineCloseModal() {
        const modal = document.getElementById('nineMainModal');
        if (modal) {
            modal.remove();
        }
    }

    // ===== INITIALIZE =====
    nineCreateModal();
}

// Export function to global scope
window.nineLaunchDivisionGroups = nineLaunchDivisionGroups;