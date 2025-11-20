// ===== SIX: Number Line Learning Tool ===== (CORRECTED VERSION)

function sixLaunchNumberLine(levelIndex, gameIndex) {
    // ===== STATE MANAGEMENT =====
    const sixState = {
        currentSection: 'learn',
        markedNumbers: new Set(),
        zoomLevel: 1,
        zoomOffset: 0,
        quizQuestions: [],
        currentQuizIndex: 0,
        quizScore: 0,
        correctAnswers: 0,
        hintUsed: false,
        totalScore: 0
    };

    // Load saved progress
    const sixSavedProgress = JSON.parse(localStorage.getItem('sixNumberLineProgress') || '{"score": 0}');
    sixState.totalScore = sixSavedProgress.score || 0;

    // ===== QUIZ QUESTIONS DATA =====
    const sixQuizQuestionsBank = [
        {
            question: "Charles has $5 in his pocket, but Brad owes $2 and Alec owes $6. Which one of the following correctly shows this information on the number line?",
            correctData: { Charles: 5, Brad: -2, Alec: -6 }
        },
        {
            question: "Emma saved $8, Tom owes $3, and Lisa has $2. Which number line shows this correctly?",
            correctData: { Emma: 8, Tom: -3, Lisa: 2 }
        },
        {
            question: "Mike has $4, Sam owes $7, and Kate owes $1. Which is the correct representation?",
            correctData: { Mike: 4, Sam: -7, Kate: -1 }
        },
        {
            question: "Anna saved $6, Ben owes $4, and Chris has $1. Where should they be placed?",
            correctData: { Anna: 6, Ben: -4, Chris: 1 }
        },
        {
            question: "David has $9, Eve owes $5, and Frank owes $2. Which number line is correct?",
            correctData: { David: 9, Eve: -5, Frank: -2 }
        },
        {
            question: "Grace saved $3, Henry owes $8, and Ivy has $7. What's the correct placement?",
            correctData: { Grace: 3, Henry: -8, Ivy: 7 }
        },
        {
            question: "Jack has $10, Kelly owes $6, and Leo owes $3. Which is right?",
            correctData: { Jack: 10, Kelly: -6, Leo: -3 }
        },
        {
            question: "Mia saved $2, Noah owes $9, and Olivia has $5. Where do they go?",
            correctData: { Mia: 2, Noah: -9, Olivia: 5 }
        },
        {
            question: "Paul has $7, Quinn owes $4, and Rose has $3. Which number line matches?",
            correctData: { Paul: 7, Quinn: -4, Rose: 3 }
        },
        {
            question: "Steve saved $4, Tina owes $10, and Uma has $6. What's correct?",
            correctData: { Steve: 4, Tina: -10, Uma: 6 }
        }
    ];

    // ===== GENERATE WRONG OPTIONS =====
    function sixGenerateWrongOptions(correctData) {
        const wrongOptions = [];
        const names = Object.keys(correctData);

        // Option 2: All opposite signs
        const option2 = {};
        names.forEach(name => {
            option2[name] = -correctData[name];
        });
        wrongOptions.push(option2);

        // Option 3: Mixed signs (some correct, some wrong)
        const option3 = {};
        names.forEach((name, idx) => {
            option3[name] = idx === 0 ? correctData[name] : -correctData[name];
        });
        wrongOptions.push(option3);

        // Option 4: All positive values
        const option4 = {};
        names.forEach(name => {
            option4[name] = Math.abs(correctData[name]);
        });
        wrongOptions.push(option4);

        return wrongOptions;
    }

    // [REST OF THE CODE REMAINS SAME UNTIL sixShowQuizQuestion]

    // ... (previous code for modal creation, sections, etc.)

    // ===== CREATE MAIN MODAL =====
    function sixCreateModal() {
        const modal = document.createElement('div');
        modal.className = 'six-main-modal active';
        modal.id = 'sixMainModal';
        modal.innerHTML = `
            <div class="six-container">
                <button class="six-close-btn" id="sixCloseBtn">✕</button>
                
                <div class="six-header">
                    <h1 class="six-title">Number Line!</h1>
                    <p class="six-subtitle">Learn about numbers on a line - from negative to positive!</p>
                </div>

                <div class="six-nav-tabs" id="sixNavTabs">
                    <button class="six-tab-btn active" data-tab="learn">Learn</button>
                    <button class="six-tab-btn" data-tab="interactive">Interactive</button>
                    <button class="six-tab-btn" data-tab="examples">Examples</button>
                    <button class="six-tab-btn" data-tab="operations">Operations</button>
                    <button class="six-tab-btn" data-tab="quiz">Quiz</button>
                </div>

                <div id="sixContentArea"></div>
            </div>

            <div class="six-result-overlay" id="sixResultOverlay"></div>
            <div class="six-confetti-container" id="sixConfettiContainer"></div>
        `;

        document.body.appendChild(modal);
        sixAttachEvents();
        sixShowContent('learn');
    }

    // ===== ATTACH EVENTS =====
    function sixAttachEvents() {
        document.getElementById('sixCloseBtn').onclick = sixCloseModal;

        document.querySelectorAll('.six-tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.six-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                sixState.currentSection = btn.dataset.tab;
                sixShowContent(btn.dataset.tab);
            };
        });
    }

    // ===== SHOW CONTENT =====
    function sixShowContent(section) {
        const contentArea = document.getElementById('sixContentArea');

        switch (section) {
            case 'learn':
                contentArea.innerHTML = sixCreateLearnSection();
                break;
            case 'interactive':
                contentArea.innerHTML = sixCreateInteractiveSection();
                sixAttachInteractiveEvents();
                break;
            case 'examples':
                contentArea.innerHTML = sixCreateExamplesSection();
                break;
            case 'operations':
                contentArea.innerHTML = sixCreateOperationsSection();
                break;
            case 'quiz':
                contentArea.innerHTML = sixCreateQuizSection();
                sixStartQuiz();
                break;
        }
    }

    // ===== CREATE LEARN SECTION =====
    function sixCreateLearnSection() {
        return `
            <div class="six-content-section active">
                <div class="six-learn-card">
                    <div class="six-info-box">
                        <p class="six-info-text">
                            Writing numbers on a Number Line makes it easy to tell which numbers are greater or lesser
                        </p>
                    </div>

                    <div class="six-number-line-container">
                        <div class="six-number-line">
                            <div class="six-arrow-left">
                                <span class="six-arrow-label">LESS</span>
                                <div class="six-arrow-line"></div>
                            </div>
                            
                            ${sixGenerateNumberLine(-10, 10, 'static')}
                            
                            <div class="six-arrow-right">
                                <div class="six-arrow-line"></div>
                                <span class="six-arrow-label">GREATER</span>
                            </div>
                        </div>
                        
                        <div class="six-number-labels">
                            <div class="six-label-negative">Negative Numbers (−)</div>
                            <div class="six-label-continues">The line continues left and right forever.</div>
                            <div class="six-label-positive">Positive Numbers (+)</div>
                        </div>
                    </div>

                    <div class="six-comparison-rules">
                        <div class="six-rule-section">
                            <h3>A number on the left is LESS than a number on the right</h3>
                            <div class="six-examples">
                                <div class="six-example-item">5 is less than 8</div>
                                <div class="six-example-item">−1 is less than 1</div>
                                <div class="six-example-item">−8 is less than −5</div>
                            </div>
                        </div>

                        <div class="six-rule-section">
                            <h3>A number on the right is GREATER than a number on the left</h3>
                            <div class="six-examples">
                                <div class="six-example-item">8 is greater than 5</div>
                                <div class="six-example-item">1 is greater than −1</div>
                                <div class="six-example-item">−5 is greater than −8</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== CREATE INTERACTIVE SECTION =====
    function sixCreateInteractiveSection() {
        return `
            <div class="six-content-section active">
                <div class="six-learn-card">
                    <h2 class="six-section-title">Try this interactive number line (click to mark):</h2>
                    
                    <div class="six-interactive-controls">
                        <button class="six-control-btn" id="sixClearBtn">Clear All</button>
                        <button class="six-control-btn" id="sixZoomInBtn">Zoom In</button>
                        <button class="six-control-btn" id="sixZoomOutBtn">Zoom Out</button>
                    </div>

                    <div class="six-zoom-info" id="sixZoomInfo">Zoom Level: 1x</div>

                    <div class="six-number-line-container">
                        <div class="six-number-line interactive" id="sixInteractiveLine">
                            ${sixGenerateInteractiveNumberLine()}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== CREATE EXAMPLES SECTION =====
    function sixCreateExamplesSection() {
        return `
            <div class="six-content-section active">
                <div class="six-learn-card">
                    <h2 class="six-section-title">Example: Lunch Money</h2>
                    
                    <div class="six-story-box">
                        <div class="six-story-item">
                            <span class="six-person">John</span> borrowed <span class="six-money">$3</span> to pay for his lunch
                        </div>
                        <div class="six-story-item">
                            <span class="six-person">Virginia</span> borrowed <span class="six-money">$5</span> to pay for her lunch
                        </div>
                        <div class="six-story-item">
                            <span class="six-person">Alex</span> had enough money for lunch and has <span class="six-money">$3</span> left over
                        </div>
                    </div>

                    <div class="six-info-box">
                        <p>Place these people on the number line to find who is poorest and who is richest.</p>
                        <p><strong>Owing money is negative</strong></p>
                        <p><strong>Having money is positive</strong></p>
                    </div>

                    <div class="six-solution-box">
                        <div class="six-person-values">
                            <div class="six-value-item negative">Virginia has −5</div>
                            <div class="six-value-item negative">John has −3</div>
                            <div class="six-value-item positive">Alex has +3</div>
                        </div>

                        <div class="six-number-line-container">
                            <div class="six-number-line">
                                ${sixGenerateNumberLineWithMarkers([-5, -3, 3], ['Virginia', 'John', 'Alex'])}
                            </div>
                        </div>
                    </div>

                    <div class="six-conclusion-box">
                        <h3>Now it is easy to see that:</h3>
                        <div class="six-conclusion-item">✓ Virginia is poorer than John (−5 is less than −3)</div>
                        <div class="six-conclusion-item">✓ John is poorer than Alex (−3 is less than 3)</div>
                        <div class="six-conclusion-item">✓ Alex is, of course, the richest!</div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== CREATE OPERATIONS SECTION =====
    function sixCreateOperationsSection() {
        return `
            <div class="six-content-section active">
                <div class="six-learn-card">
                    <h2 class="six-section-title">Using The Number Line</h2>

                    <div class="six-operation-section">
                        <h3>Addition: We always move RIGHT to add</h3>
                        <div class="six-operation-example">
                            <p>Example: 2 + 3 = ?</p>
                            <div class="six-number-line-container">
                                ${sixGenerateOperationLine(2, 3, 'add')}
                            </div>
                            <p class="six-result">Start at 2, move 3 steps right → Answer: 5</p>
                        </div>
                    </div>

                    <div class="six-operation-section">
                        <h3>Subtraction: We always move LEFT to subtract</h3>
                        <div class="six-operation-example">
                            <p>Example: 5 − 3 = ?</p>
                            <div class="six-number-line-container">
                                ${sixGenerateOperationLine(5, 3, 'subtract')}
                            </div>
                            <p class="six-result">Start at 5, move 3 steps left → Answer: 2</p>
                        </div>
                    </div>

                    <div class="six-absolute-section">
                        <h3>Absolute Value</h3>
                        <div class="six-info-box">
                            <p>Absolute Value means to think only about how far a number is from zero.</p>
                        </div>
                        <div class="six-absolute-examples">
                            <div class="six-absolute-item">
                                <div class="six-number-line-container small">
                                    ${sixGenerateAbsoluteValueLine(6)}
                                </div>
                                <p>The absolute value of <strong>6</strong> is <strong>6</strong></p>
                                <p>The absolute value of <strong>−6</strong> is also <strong>6</strong></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== CREATE QUIZ SECTION =====
    function sixCreateQuizSection() {
        return `
            <div class="six-content-section active">
                <div class="six-learn-card">
                    <h2 class="six-section-title">Number Line Quiz</h2>
                    <div id="sixQuizContainer"></div>
                </div>
            </div>
        `;
    }

    // ===== GENERATE NUMBER LINE =====
    function sixGenerateNumberLine(start, end, type) {
        let html = '<div class="six-line-wrapper">';

        for (let i = start; i <= end; i++) {
            let className = 'six-number-point';
            if (i < 0) className += ' negative';
            else if (i > 0) className += ' positive';
            else className += ' zero';

            if (type === 'static') {
                html += `
                    <div class="${className}">
                        <div class="six-tick"></div>
                        <div class="six-number-value">${i}</div>
                    </div>
                `;
            }
        }

        html += '</div>';
        return html;
    }

    // ===== GENERATE INTERACTIVE NUMBER LINE =====
    function sixGenerateInteractiveNumberLine() {
        const start = -10 + Math.floor(sixState.zoomOffset);
        const end = 10 + Math.floor(sixState.zoomOffset);
        const step = sixState.zoomLevel === 1 ? 1 : (sixState.zoomLevel === 2 ? 0.5 : 0.1);

        let html = '<div class="six-line-wrapper">';

        for (let i = start; i <= end; i += step) {
            const value = parseFloat(i.toFixed(1));
            let className = 'six-number-point clickable';
            if (value < 0) className += ' negative';
            else if (value > 0) className += ' positive';
            else className += ' zero';

            if (sixState.markedNumbers.has(value)) {
                className += ' marked';
            }

            html += `
                <div class="${className}" data-value="${value}">
                    <div class="six-tick"></div>
                    <div class="six-number-value">${value}</div>
                    ${sixState.markedNumbers.has(value) ? '<div class="six-marker">▼</div>' : ''}
                </div>
            `;
        }

        html += '</div>';
        return html;
    }

    // ===== GENERATE NUMBER LINE WITH MARKERS =====
    function sixGenerateNumberLineWithMarkers(positions, labels) {
        let html = '<div class="six-line-wrapper">';

        for (let i = -10; i <= 10; i++) {
            let className = 'six-number-point';
            if (i < 0) className += ' negative';
            else if (i > 0) className += ' positive';
            else className += ' zero';

            const markerIndex = positions.indexOf(i);
            if (markerIndex !== -1) {
                className += ' marked';
            }

            html += `
                <div class="${className}">
                    <div class="six-tick"></div>
                    <div class="six-number-value">${i}</div>
                    ${markerIndex !== -1 ? `<div class="six-marker-label">${labels[markerIndex]}<br>▼</div>` : ''}
                </div>
            `;
        }

        html += '</div>';
        return html;
    }

    // ===== GENERATE OPERATION LINE =====
    function sixGenerateOperationLine(start, steps, operation) {
        const end = operation === 'add' ? start + steps : start - steps;
        let html = '<div class="six-line-wrapper">';

        for (let i = -10; i <= 10; i++) {
            let className = 'six-number-point';
            if (i < 0) className += ' negative';
            else if (i > 0) className += ' positive';
            else className += ' zero';

            if (i === start) className += ' start-point';
            if (i === end) className += ' end-point';

            if (operation === 'add' && i > start && i <= end) className += ' path';
            if (operation === 'subtract' && i >= end && i < start) className += ' path';

            html += `
                <div class="${className}">
                    <div class="six-tick"></div>
                    <div class="six-number-value">${i}</div>
                    ${i === start ? '<div class="six-operation-marker">START</div>' : ''}
                    ${i === end ? '<div class="six-operation-marker">END</div>' : ''}
                </div>
            `;
        }

        html += '</div>';
        return html;
    }

    // ===== GENERATE ABSOLUTE VALUE LINE =====
    function sixGenerateAbsoluteValueLine(value) {
        let html = '<div class="six-line-wrapper small">';

        for (let i = -10; i <= 10; i++) {
            let className = 'six-number-point';
            if (i < 0) className += ' negative';
            else if (i > 0) className += ' positive';
            else className += ' zero';

            if (i === value || i === -value) className += ' highlighted';

            html += `
                <div class="${className}">
                    <div class="six-tick"></div>
                    <div class="six-number-value">${i}</div>
                </div>
            `;
        }

        html += '</div>';
        return html;
    }

    // ===== ATTACH INTERACTIVE EVENTS =====
    function sixAttachInteractiveEvents() {
        const clearBtn = document.getElementById('sixClearBtn');
        if (clearBtn) {
            clearBtn.onclick = () => {
                sixState.markedNumbers.clear();
                document.getElementById('sixInteractiveLine').innerHTML = sixGenerateInteractiveNumberLine();
                sixAttachNumberClickEvents();
            };
        }

        const zoomInBtn = document.getElementById('sixZoomInBtn');
        const zoomOutBtn = document.getElementById('sixZoomOutBtn');

        if (zoomInBtn) {
            zoomInBtn.onclick = () => {
                if (sixState.zoomLevel < 3) {
                    sixState.zoomLevel++;
                    document.getElementById('sixZoomInfo').textContent = `Zoom Level: ${sixState.zoomLevel}x (showing ${sixState.zoomLevel === 2 ? '0.5' : '0.1'} intervals)`;
                    document.getElementById('sixInteractiveLine').innerHTML = sixGenerateInteractiveNumberLine();
                    sixAttachNumberClickEvents();
                }
            };
        }

        if (zoomOutBtn) {
            zoomOutBtn.onclick = () => {
                if (sixState.zoomLevel > 1) {
                    sixState.zoomLevel--;
                    sixState.markedNumbers.clear();
                    document.getElementById('sixZoomInfo').textContent = `Zoom Level: ${sixState.zoomLevel}x`;
                    document.getElementById('sixInteractiveLine').innerHTML = sixGenerateInteractiveNumberLine();
                    sixAttachNumberClickEvents();
                }
            };
        }

        sixAttachNumberClickEvents();
    }

    // ===== ATTACH NUMBER CLICK EVENTS =====
    function sixAttachNumberClickEvents() {
        document.querySelectorAll('.six-number-point.clickable').forEach(point => {
            point.onclick = () => {
                const value = parseFloat(point.dataset.value);

                if (sixState.markedNumbers.has(value)) {
                    sixState.markedNumbers.delete(value);
                } else {
                    sixState.markedNumbers.add(value);
                }

                document.getElementById('sixInteractiveLine').innerHTML = sixGenerateInteractiveNumberLine();
                sixAttachNumberClickEvents();
            };
        });
    }

    // ===== START QUIZ =====
    function sixStartQuiz() {
        sixState.quizQuestions = [...sixQuizQuestionsBank].sort(() => Math.random() - 0.5).slice(0, 10);
        sixState.currentQuizIndex = 0;
        sixState.quizScore = 0;
        sixState.correctAnswers = 0;
        sixState.hintUsed = false;

        sixShowQuizQuestion();
    }

    // ===== SHOW QUIZ QUESTION ===== (CORRECTED)
    function sixShowQuizQuestion() {
        const container = document.getElementById('sixQuizContainer');
        const question = sixState.quizQuestions[sixState.currentQuizIndex];

        // Generate wrong options
        const wrongOptions = sixGenerateWrongOptions(question.correctData);

        // Combine all options
        const allOptions = [question.correctData, ...wrongOptions];

        // Shuffle options
        const shuffledOptions = allOptions.sort(() => Math.random() - 0.5);

        const optionsHTML = shuffledOptions.map((option, index) => {
            const positions = Object.values(option);
            const labels = Object.keys(option);

            return `
                <div class="six-quiz-option" data-option-index="${index}">
                    <div class="six-number-line-container-quiz">
                        ${sixGenerateNumberLineWithMarkers(positions, labels)}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <div class="six-quiz-header">
                <div class="six-quiz-progress">
                    <span class="six-question-counter">Question ${sixState.currentQuizIndex + 1} / 10</span>
                    <span class="six-score-display">Score: ${sixState.quizScore}</span>
                </div>
                <button class="six-hint-btn" id="sixHintBtn" ${sixState.hintUsed ? 'disabled' : ''}>
                    50:50 Hint ${sixState.hintUsed ? '(Used)' : ''}
                </button>
            </div>

            <div class="six-quiz-question">
                <p class="six-question-text">${question.question}</p>
                <div class="six-quiz-options" id="sixQuizOptions">
                    ${optionsHTML}
                </div>
            </div>
        `;

        sixAttachQuizEvents(question, shuffledOptions);
    }

    // ===== ATTACH QUIZ EVENTS =====
    function sixAttachQuizEvents(question, shuffledOptions) {
        const hintBtn = document.getElementById('sixHintBtn');
        if (hintBtn && !sixState.hintUsed) {
            hintBtn.onclick = () => {
                sixUseHint(question, shuffledOptions);
            };
        }

        document.querySelectorAll('.six-quiz-option').forEach((option, index) => {
            option.onclick = () => {
                sixCheckAnswer(option, shuffledOptions[index], question, shuffledOptions);
            };
        });
    }

    // ===== USE HINT =====
    function sixUseHint(question, shuffledOptions) {
        sixState.hintUsed = true;

        const wrongIndices = shuffledOptions
            .map((opt, idx) => ({ opt, idx }))
            .filter(({ opt }) => JSON.stringify(opt) !== JSON.stringify(question.correctData))
            .map(({ idx }) => idx);

        const toRemove = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);

        document.querySelectorAll('.six-quiz-option').forEach((option, index) => {
            if (toRemove.includes(index)) {
                option.classList.add('hidden');
                option.onclick = null;
            }
        });

        document.getElementById('sixHintBtn').disabled = true;
        document.getElementById('sixHintBtn').textContent = '50:50 Hint (Used)';
    }

    // ===== CHECK ANSWER ===== (CORRECTED)
    function sixCheckAnswer(selectedOption, selectedData, question, shuffledOptions) {
        const allOptions = document.querySelectorAll('.six-quiz-option');
        const isCorrect = JSON.stringify(selectedData) === JSON.stringify(question.correctData);

        // Disable all options
        allOptions.forEach(option => {
            option.onclick = null;
        });

        // Find and highlight correct answer
        shuffledOptions.forEach((option, index) => {
            if (JSON.stringify(option) === JSON.stringify(question.correctData)) {
                allOptions[index].classList.add('correct');
            }
        });

        // Mark selected option
        if (isCorrect) {
            sixState.quizScore++;
            sixState.correctAnswers++;
            sixState.totalScore += 2.5;
        } else {
            selectedOption.classList.add('wrong');
        }

        setTimeout(() => {
            sixState.currentQuizIndex++;
            if (sixState.currentQuizIndex < 10) {
                sixShowQuizQuestion();
            } else {
                sixShowQuizResults();
            }
        }, 2500);
    }

    // ===== SHOW QUIZ RESULTS =====
    function sixShowQuizResults() {
        const percentage = (sixState.correctAnswers / 10) * 100;
        let stars = 0;
        if (percentage >= 80) stars = 3;
        else if (percentage >= 50) stars = 2;
        else if (percentage >= 30) stars = 1;

        let encouragement = '';
        if (percentage >= 90) encouragement = 'Outstanding! You are a Number Line Master!';
        else if (percentage >= 70) encouragement = 'Excellent work! You understand number lines very well!';
        else if (percentage >= 50) encouragement = 'Good job! Keep practicing and you will master it!';
        else encouragement = 'Great effort! Practice makes perfect - try again!';

        const overlay = document.getElementById('sixResultOverlay');
        overlay.innerHTML = `
            <div class="six-result-card">
                <div class="six-result-title">Quiz Complete!</div>
                
                <div class="six-stars-container">
                    <div class="six-star ${stars >= 1 ? 'filled' : ''}">⭐</div>
                    <div class="six-star ${stars >= 2 ? 'filled' : ''}">⭐</div>
                    <div class="six-star ${stars >= 3 ? 'filled' : ''}">⭐</div>
                </div>

                <div class="six-result-stats">
                    <div class="six-stat-item">✅ Correct Answers: ${sixState.correctAnswers} / 10</div>
                    <div class="six-stat-item">🎯 Score: ${sixState.quizScore} points</div>
                    <div class="six-stat-item">📊 Percentage: ${percentage.toFixed(0)}%</div>
                </div>

                <div class="six-encouragement">${encouragement}</div>

                <button class="six-play-again-btn" id="sixPlayAgainBtn">Try Again!</button>
            </div>
        `;

        overlay.classList.add('active');
        sixShowConfetti();
        sixUpdateGameScore();

        document.getElementById('sixPlayAgainBtn').onclick = () => {
            overlay.classList.remove('active');
            sixStartQuiz();
        };

        setTimeout(() => {
            document.querySelectorAll('.six-star.filled').forEach((star, index) => {
                setTimeout(() => {
                    star.style.animation = 'sixStarPop 0.6s ease-out';
                }, index * 300);
            });
        }, 500);
    }

    // ===== SHOW CONFETTI =====
    function sixShowConfetti() {
        const container = document.getElementById('sixConfettiContainer');
        container.classList.add('active');

        const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];

        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'six-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                confetti.style.width = (Math.random() * 8 + 6) + 'px';
                confetti.style.height = (Math.random() * 8 + 6) + 'px';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 4000);
            }, i * 15);
        }

        setTimeout(() => {
            container.classList.remove('active');
        }, 4500);
    }

    // ===== UPDATE GAME SCORE =====
    function sixUpdateGameScore() {
        const maxScore = 25;
        const currentScore = Math.min(sixState.totalScore, maxScore);

        gameState.levels[levelIndex].games[gameIndex].score = currentScore;

        const levelScore = gameState.levels[levelIndex].games.reduce((sum, g) => sum + g.score, 0);
        gameState.levels[levelIndex].score = levelScore;

        const completionPercentage = (levelScore / gameState.levels[levelIndex].maxScore) * 100;

        if (completionPercentage >= gameState.levels[levelIndex].requiredScore && !gameState.levels[levelIndex].completed) {
            gameState.levels[levelIndex].completed = true;
            gameState.levels[levelIndex].status = 'completed';

            if (levelIndex < gameState.levels.length - 1) {
                const nextLevel = gameState.levels[levelIndex + 1];
                if (nextLevel.status === 'locked') {
                    nextLevel.status = 'unlocked';
                    createConfetti();
                }
            }
        }

        localStorage.setItem('sixNumberLineProgress', JSON.stringify({ score: currentScore }));
        saveProgress();
        renderLevels();
    }

    // ===== CLOSE MODAL =====
    function sixCloseModal() {
        const modal = document.getElementById('sixMainModal');
        if (modal) {
            modal.remove();
        }
    }

    // ===== INITIALIZE =====
    sixCreateModal();
}

window.sixLaunchNumberLine = sixLaunchNumberLine;