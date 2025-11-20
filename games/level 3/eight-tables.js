// ===== EIGHT: Tables 2-5 Learning Tool for Kids =====

function eightLaunchTables(levelIndex, gameIndex) {
    // ===== STATE MANAGEMENT =====
    const eightState = {
        currentTab: 'learn',
        practiceScores: { 2: 0, 3: 0, 4: 0, 5: 0 },
        dndScores: { 2: 0, 3: 0, 4: 0, 5: 0 },
        currentDndTable: null,
        quizScore: 0,
        quizCorrect: 0,
        quizCurrent: 0,
        quizQuestions: [],
        hintUsed: false,
        totalScore: 0
    };

    // Load saved progress
    const eightSaved = JSON.parse(localStorage.getItem('eightTablesProgress') || '{"score": 0}');
    eightState.totalScore = eightSaved.score || 0;

    // ===== TABLES DATA =====
    const eightTablesData = {
        2: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
        3: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
        4: [4, 8, 12, 16, 20, 24, 28, 32, 36, 40],
        5: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50]
    };

    // ===== CREATE MODAL =====
    function eightCreateModal() {
        const modal = document.createElement('div');
        modal.className = 'eight-main-modal active';
        modal.id = 'eightMainModal';
        modal.innerHTML = `
            <div class="eight-container">
                <button class="eight-close-btn" id="eightCloseBtn">✕</button>
                
                <div class="eight-header">
                    <h1 class="eight-title">Multiplication Tables 2-5</h1>
                    <p class="eight-subtitle">Learn, Practice & Master Tables in a Fun Way!</p>
                </div>

                <div class="eight-nav-tabs" id="eightNavTabs">
                    <button class="eight-tab-btn active" data-tab="learn">Learn Tables</button>
                    <button class="eight-tab-btn" data-tab="practice">Practice Writing</button>
                    <button class="eight-tab-btn" data-tab="game">Drag & Drop Game</button>
                    <button class="eight-tab-btn" data-tab="quiz">Quiz Challenge</button>
                </div>

                <div id="eightContentArea"></div>
            </div>

            <div class="eight-result-overlay" id="eightResultOverlay"></div>
            <div class="eight-confetti-container" id="eightConfettiContainer"></div>
        `;

        document.body.appendChild(modal);
        eightAttachEvents();
        eightShowContent('learn');
    }

    // ===== ATTACH EVENTS =====
    function eightAttachEvents() {
        document.getElementById('eightCloseBtn').onclick = eightCloseModal;

        document.querySelectorAll('.eight-tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.eight-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                eightState.currentTab = btn.dataset.tab;
                eightShowContent(btn.dataset.tab);
            };
        });
    }

    // ===== SHOW CONTENT =====
    function eightShowContent(tab) {
        const area = document.getElementById('eightContentArea');

        switch (tab) {
            case 'learn':
                area.innerHTML = eightCreateLearnSection();
                break;
            case 'practice':
                area.innerHTML = eightCreatePracticeSection();
                eightAttachPracticeEvents();
                break;
            case 'game':
                area.innerHTML = eightCreateDndSection();
                eightAttachDndEvents();
                break;
            case 'quiz':
                area.innerHTML = eightCreateQuizSection();
                eightStartQuiz();
                break;
        }
    }

    // ===== LEARN SECTION =====
    function eightCreateLearnSection() {
        return `
            <div class="eight-content-section active">
                <div class="eight-learn-card">
                    <div class="eight-info-box">
                        <div class="eight-info-title">What are Multiplication Tables?</div>
                        <p class="eight-info-text">
                            Multiplication tables help us add the same number many times quickly! 
                            Instead of adding 2 + 2 + 2, we can say 2 × 3 = 6.
                        </p>
                        <p class="eight-info-text">
                            The × symbol means "times" or "groups of". So 3 × 4 means "3 groups of 4".
                        </p>
                    </div>

                    <div class="eight-info-box">
                        <div class="eight-info-title">How to Calculate Tables?</div>
                        <p class="eight-info-text">
                            <strong>Step 1:</strong> Take the number you want to multiply (like 2)
                        </p>
                        <p class="eight-info-text">
                            <strong>Step 2:</strong> Add it to itself that many times
                        </p>
                        <p class="eight-info-text">
                            <strong>Example:</strong> 2 × 3 = 2 + 2 + 2 = 6
                        </p>
                        <p class="eight-info-text">
                            <strong>Another way:</strong> Count in steps! For table of 2, count: 2, 4, 6, 8, 10...
                        </p>
                    </div>

                    <div class="eight-info-box">
                        <div class="eight-info-title">Why Do We Need Tables?</div>
                        <p class="eight-info-text">
                            <strong>Shopping:</strong> If 1 apple costs 2 coins, how much for 5 apples? 2 × 5 = 10 coins!
                        </p>
                        <p class="eight-info-text">
                            <strong>Sharing:</strong> You have 3 bags with 4 candies each. Total? 3 × 4 = 12 candies!
                        </p>
                        <p class="eight-info-text">
                            <strong>Games:</strong> If you score 5 points in each round and play 3 rounds? 5 × 3 = 15 points!
                        </p>
                    </div>

                    <div class="eight-example-box">
                        <div class="eight-example-title">Let's Learn Tables of 2, 3, 4 and 5!</div>
                        <div class="eight-table-display">
                            ${[2, 3, 4, 5].map(num => `
                                <div class="eight-table-column">
                                    <div class="eight-table-header">Table of ${num}</div>
                                    ${Array.from({ length: 10 }, (_, i) => {
            const step = i + 1;
            const result = num * step;
            return `<div class="eight-table-row">${num} × ${step} = ${result}</div>`;
        }).join('')}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== PRACTICE SECTION =====
    function eightCreatePracticeSection() {
        return `
            <div class="eight-content-section active">
                <div class="eight-learn-card">
                    <div class="eight-example-title">Practice Writing Tables</div>
                    <p class="eight-info-text" style="text-align: center; margin-bottom: 25px;">
                        Fill in the answers for each table. Click "Check" to see how you did!
                    </p>

                    <div class="eight-practice-container">
                        ${[2, 3, 4, 5].map(num => `
                            <div class="eight-practice-table" data-table="${num}">
                                <div class="eight-practice-header">Table of ${num}</div>
                                ${Array.from({ length: 10 }, (_, i) => {
            const step = i + 1;
            return `
                                        <div class="eight-practice-row">
                                            <span class="eight-practice-equation">${num} × ${step} =</span>
                                            <input type="number" 
                                                   class="eight-practice-input" 
                                                   data-table="${num}" 
                                                   data-step="${step}" 
                                                   data-answer="${num * step}"
                                                   min="0" 
                                                   max="100" />
                                            <span class="eight-feedback-icon"></span>
                                        </div>
                                        <div class="eight-explanation-box" id="eightExplain${num}-${step}">
                                            <div class="eight-explanation-title">How we get this answer:</div>
                                            <div class="eight-explanation-text">
                                                ${num} × ${step} means adding ${num}, ${step} times:<br>
                                                ${Array.from({ length: step }, () => num).join(' + ')} = ${num * step}
                                            </div>
                                        </div>
                                    `;
        }).join('')}
                                <button class="eight-check-table-btn" data-table="${num}">Check Table of ${num}</button>
                                <div class="eight-score-display" id="eightScore${num}">Score: 0 / 10</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH PRACTICE EVENTS =====
    function eightAttachPracticeEvents() {
        document.querySelectorAll('.eight-check-table-btn').forEach(btn => {
            btn.onclick = () => {
                const table = parseInt(btn.dataset.table);
                let correct = 0;

                const inputs = document.querySelectorAll(`.eight-practice-input[data-table="${table}"]`);
                inputs.forEach(input => {
                    const userAnswer = parseInt(input.value);
                    const correctAnswer = parseInt(input.dataset.answer);
                    const step = parseInt(input.dataset.step);
                    const feedbackIcon = input.parentElement.querySelector('.eight-feedback-icon');
                    const explanationBox = document.getElementById(`eightExplain${table}-${step}`);

                    input.disabled = true;

                    if (userAnswer === correctAnswer) {
                        input.classList.add('correct');
                        input.classList.remove('wrong');
                        feedbackIcon.textContent = '✓';
                        feedbackIcon.style.color = '#4CAF50';
                        correct++;
                        explanationBox.classList.remove('show');
                    } else {
                        input.classList.add('wrong');
                        input.classList.remove('correct');
                        feedbackIcon.textContent = `✗ (${correctAnswer})`;
                        feedbackIcon.style.color = '#F44336';
                        explanationBox.classList.add('show');
                    }
                });

                eightState.practiceScores[table] = correct;
                document.getElementById(`eightScore${table}`).textContent = `Score: ${correct} / 10`;

                btn.disabled = true;
                btn.textContent = 'Checked!';

                eightUpdateTotalScore();
            };
        });
    }

    // ===== DRAG AND DROP SECTION =====
    function eightCreateDndSection() {
        return `
            <div class="eight-content-section active">
                <div class="eight-dnd-game-container">
                    <div class="eight-dnd-header">
                        <div class="eight-dnd-title">Drag & Drop Game</div>
                        <p class="eight-info-text" style="text-align: center;">
                            Drag the correct numbers to complete the table!
                        </p>
                    </div>

                    <div class="eight-table-selector">
                        ${[2, 3, 4, 5].map(num => `
                            <button class="eight-table-select-btn" data-table="${num}">Table of ${num}</button>
                        `).join('')}
                    </div>

                    <div id="eightDndGameArea"></div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH DND EVENTS =====
    function eightAttachDndEvents() {
        document.querySelectorAll('.eight-table-select-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.eight-table-select-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const table = parseInt(btn.dataset.table);
                eightState.currentDndTable = table;
                eightLoadDndGame(table);
            };
        });
    }

    // ===== LOAD DND GAME =====
    function eightLoadDndGame(table) {
        const area = document.getElementById('eightDndGameArea');

        // Generate correct answers
        const correctAnswers = Array.from({ length: 10 }, (_, i) => table * (i + 1));

        // Generate distractor blocks
        const distractors = [];
        correctAnswers.forEach(num => {
            // Add nearby numbers
            if (num > 1) distractors.push(num - 1);
            if (num < 50) distractors.push(num + 1);
        });

        // Add some larger numbers
        distractors.push(correctAnswers[correctAnswers.length - 1] + 2);
        distractors.push(correctAnswers[correctAnswers.length - 1] + 5);
        distractors.push(correctAnswers[correctAnswers.length - 1] + 10);

        // Combine and shuffle blocks
        const allBlocks = [...correctAnswers, ...distractors]
            .filter((v, i, a) => a.indexOf(v) === i) // Remove duplicates
            .sort(() => Math.random() - 0.5);

        area.innerHTML = `
            <div class="eight-dnd-area active">
                <div class="eight-dnd-content">
                    <div class="eight-drop-zone-container">
                        <div class="eight-example-title">Table of ${table}</div>
                        ${Array.from({ length: 10 }, (_, i) => {
            const step = i + 1;
            return `
                                <div class="eight-drop-row">
                                    <span class="eight-drop-equation">${table} × ${step} =</span>
                                    <div class="eight-drop-slot" 
                                         data-step="${step}" 
                                         data-answer="${table * step}"></div>
                                </div>
                            `;
        }).join('')}
                    </div>

                    <div class="eight-blocks-container">
                        <div class="eight-blocks-title">Drag These Numbers</div>
                        <div class="eight-blocks-grid">
                            ${allBlocks.map(num => `
                                <div class="eight-drag-block" draggable="true" data-value="${num}">
                                    ${num}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="eight-dnd-controls">
                    <button class="eight-dnd-check-btn" id="eightDndCheck">Check Answers</button>
                    <button class="eight-dnd-reset-btn" id="eightDndReset">Reset</button>
                </div>

                <div class="eight-score-display" id="eightDndScore">Score: 0 / 10</div>
            </div>
        `;

        eightInitDragDrop();
    }

    // ===== INIT DRAG & DROP =====
    function eightInitDragDrop() {
        const blocks = document.querySelectorAll('.eight-drag-block');
        const slots = document.querySelectorAll('.eight-drop-slot');

        blocks.forEach(block => {
            block.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.dataset.value);
                e.target.classList.add('dragging');
            });

            block.addEventListener('dragend', (e) => {
                e.target.classList.remove('dragging');
            });
        });

        slots.forEach(slot => {
            slot.addEventListener('dragover', (e) => {
                e.preventDefault();
                slot.classList.add('drag-over');
            });

            slot.addEventListener('dragleave', () => {
                slot.classList.remove('drag-over');
            });

            slot.addEventListener('drop', (e) => {
                e.preventDefault();
                slot.classList.remove('drag-over');

                const value = e.dataTransfer.getData('text/plain');
                const draggedBlock = document.querySelector(`.eight-drag-block[data-value="${value}"]:not(.used)`);

                if (draggedBlock && !slot.classList.contains('filled')) {
                    slot.textContent = value;
                    slot.dataset.userAnswer = value;
                    slot.classList.add('filled');
                    draggedBlock.classList.add('used');
                }
            });
        });

        document.getElementById('eightDndCheck').onclick = () => {
            let correct = 0;

            slots.forEach(slot => {
                const userAnswer = parseInt(slot.dataset.userAnswer);
                const correctAnswer = parseInt(slot.dataset.answer);

                if (userAnswer === correctAnswer) {
                    slot.classList.add('correct');
                    slot.classList.remove('wrong');
                    correct++;
                } else if (userAnswer) {
                    slot.classList.add('wrong');
                    slot.classList.remove('correct');

                    // Show correct answer
                    setTimeout(() => {
                        slot.textContent = correctAnswer;
                        slot.classList.remove('wrong');
                        slot.classList.add('correct');
                    }, 1500);
                }
            });

            eightState.dndScores[eightState.currentDndTable] = correct;
            document.getElementById('eightDndScore').textContent = `Score: ${correct} / 10`;
            document.getElementById('eightDndCheck').disabled = true;

            eightUpdateTotalScore();
        };

        document.getElementById('eightDndReset').onclick = () => {
            eightLoadDndGame(eightState.currentDndTable);
        };
    }

    // ===== QUIZ SECTION =====
    function eightCreateQuizSection() {
        return `
            <div class="eight-content-section active">
                <div class="eight-quiz-container" id="eightQuizContainer"></div>
            </div>
        `;
    }

    // ===== START QUIZ =====
    function eightStartQuiz() {
        eightState.quizScore = 0;
        eightState.quizCorrect = 0;
        eightState.quizCurrent = 0;
        eightState.hintUsed = false;
        eightState.quizQuestions = eightGenerateQuizQuestions();

        eightShowQuizQuestion();
    }

    // ===== GENERATE QUIZ QUESTIONS =====
    function eightGenerateQuizQuestions() {
        const tables = [2, 3, 4, 5];
        const allQuestions = [];

        tables.forEach(table => {
            for (let i = 1; i <= 10; i++) {
                allQuestions.push({
                    table: table,
                    multiplier: i,
                    answer: table * i
                });
            }
        });

        // Shuffle and pick 10 unique questions
        const shuffled = allQuestions.sort(() => Math.random() - 0.5);
        const selected = [];
        const usedQuestions = new Set();

        for (let q of shuffled) {
            const key = `${q.table}x${q.multiplier}`;
            if (!usedQuestions.has(key) && selected.length < 10) {
                selected.push(q);
                usedQuestions.add(key);
            }
        }

        // Generate options for each question
        return selected.map(q => ({
            ...q,
            options: eightGenerateOptions(q.answer)
        }));
    }

    // ===== GENERATE OPTIONS =====
    function eightGenerateOptions(correctAnswer) {
        const options = [correctAnswer];

        while (options.length < 4) {
            let wrong;
            const rand = Math.random();

            if (rand < 0.4) {
                // Nearby numbers
                wrong = correctAnswer + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
            } else if (rand < 0.7) {
                // Numbers from other tables
                const tables = [2, 3, 4, 5];
                const randomTable = tables[Math.floor(Math.random() * tables.length)];
                wrong = randomTable * (Math.floor(Math.random() * 10) + 1);
            } else {
                // Random numbers in range
                wrong = Math.floor(Math.random() * 50) + 1;
            }

            if (wrong > 0 && wrong <= 60 && !options.includes(wrong)) {
                options.push(wrong);
            }
        }

        return options.sort(() => Math.random() - 0.5);
    }

    // ===== SHOW QUIZ QUESTION =====
    function eightShowQuizQuestion() {
        const container = document.getElementById('eightQuizContainer');
        const q = eightState.quizQuestions[eightState.quizCurrent];

        container.innerHTML = `
            <div class="eight-quiz-header">
                <div class="eight-quiz-progress">Question ${eightState.quizCurrent + 1} / 10</div>
                <div class="eight-quiz-score">Score: ${eightState.quizScore}</div>
                <button class="eight-hint-btn" id="eightHintBtn" ${eightState.hintUsed ? 'disabled' : ''}>
                    50:50 Hint ${eightState.hintUsed ? '(Used)' : ''}
                </button>
            </div>

            <div class="eight-quiz-question-box">
                <div class="eight-quiz-question-text">${q.table} × ${q.multiplier} = ?</div>
                <div class="eight-quiz-options" id="eightQuizOptions">
                    ${q.options.map(opt => `
                        <button class="eight-quiz-option-btn" data-answer="${opt}">
                            ${opt}
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="eight-quiz-explanation" id="eightQuizExplanation"></div>
        `;

        document.getElementById('eightHintBtn').onclick = () => eightUseHint(q);

        document.querySelectorAll('.eight-quiz-option-btn').forEach(btn => {
            btn.onclick = () => eightCheckQuizAnswer(parseInt(btn.dataset.answer), q, btn);
        });
    }

    // ===== USE HINT =====
    function eightUseHint(q) {
        eightState.hintUsed = true;

        const wrongOptions = q.options.filter(opt => opt !== q.answer);
        const toRemove = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);

        document.querySelectorAll('.eight-quiz-option-btn').forEach(btn => {
            const answer = parseInt(btn.dataset.answer);
            if (toRemove.includes(answer)) {
                btn.classList.add('hidden');
            }
        });

        document.getElementById('eightHintBtn').disabled = true;
        document.getElementById('eightHintBtn').textContent = '50:50 Hint (Used)';
    }

    // ===== CHECK QUIZ ANSWER =====
    function eightCheckQuizAnswer(userAnswer, q, selectedBtn) {
        const allBtns = document.querySelectorAll('.eight-quiz-option-btn');

        allBtns.forEach(btn => {
            btn.disabled = true;
            const answer = parseInt(btn.dataset.answer);

            if (answer === q.answer) {
                btn.classList.add('correct');
            }

            if (userAnswer !== q.answer && answer === userAnswer) {
                btn.classList.add('wrong');
            }
        });

        const isCorrect = userAnswer === q.answer;

        if (isCorrect) {
            eightState.quizScore++;
            eightState.quizCorrect++;
        } else {
            // Show explanation for wrong answer
            const explanationBox = document.getElementById('eightQuizExplanation');
            explanationBox.innerHTML = `
                <div class="eight-quiz-explanation-title">Let's understand this step by step:</div>
                <div class="eight-quiz-explanation-text">
                    <strong>Question:</strong> ${q.table} × ${q.multiplier} = ?<br><br>
                    <strong>Step 1:</strong> This means we add ${q.table}, ${q.multiplier} times<br>
                    <strong>Step 2:</strong> ${Array.from({ length: q.multiplier }, () => q.table).join(' + ')}<br>
                    <strong>Step 3:</strong> When we add all these numbers: ${q.answer}<br><br>
                    <strong>Correct Answer: ${q.answer}</strong>
                </div>
            `;
            explanationBox.classList.add('show');
        }

        setTimeout(() => {
            eightState.quizCurrent++;
            if (eightState.quizCurrent < 10) {
                eightShowQuizQuestion();
            } else {
                eightShowQuizResults();
            }
        }, isCorrect ? 1500 : 4000);
    }

    // ===== SHOW QUIZ RESULTS =====
    function eightShowQuizResults() {
        const percentage = (eightState.quizCorrect / 10) * 100;
        let stars = 0;
        if (percentage >= 80) stars = 3;
        else if (percentage >= 50) stars = 2;
        else if (percentage >= 30) stars = 1;

        let encouragement = '';
        if (percentage === 100) {
            encouragement = 'Perfect Score! You are a Multiplication Master!';
        } else if (percentage >= 80) {
            encouragement = 'Excellent Work! You know your tables very well!';
        } else if (percentage >= 60) {
            encouragement = 'Great Job! Keep practicing to become even better!';
        } else if (percentage >= 40) {
            encouragement = 'Good Effort! Practice more and you\'ll improve!';
        } else {
            encouragement = 'Keep Learning! Every try makes you stronger!';
        }

        const overlay = document.getElementById('eightResultOverlay');
        overlay.innerHTML = `
            <div class="eight-result-card">
                <div class="eight-result-title">Quiz Complete!</div>
                
                <div class="eight-stars-container">
                    <div class="eight-star ${stars >= 1 ? 'filled' : ''}">⭐</div>
                    <div class="eight-star ${stars >= 2 ? 'filled' : ''}">⭐</div>
                    <div class="eight-star ${stars >= 3 ? 'filled' : ''}">⭐</div>
                </div>

                <div class="eight-result-stats">
                    <div class="eight-stat-item">Correct Answers: ${eightState.quizCorrect} / 10</div>
                    <div class="eight-stat-item">Score: ${eightState.quizScore} points</div>
                    <div class="eight-stat-item">Percentage: ${percentage.toFixed(0)}%</div>
                </div>

                <div class="eight-encouragement">${encouragement}</div>

                <button class="eight-play-again-btn" id="eightPlayAgainBtn">Try Another Quiz!</button>
            </div>
        `;

        overlay.classList.add('active');
        eightShowConfetti();

        // Update quiz score contribution
        const quizContribution = Math.floor((eightState.quizCorrect / 10) * 15); // Max 15 points from quiz
        eightUpdateTotalScore(quizContribution);

        document.getElementById('eightPlayAgainBtn').onclick = () => {
            overlay.classList.remove('active');
            eightStartQuiz();
        };

        setTimeout(() => {
            document.querySelectorAll('.eight-star.filled').forEach((star, index) => {
                setTimeout(() => {
                    star.style.animation = 'eightStarPop 0.6s ease-out';
                }, index * 250);
            });
        }, 400);
    }

    // ===== SHOW CONFETTI =====
    function eightShowConfetti() {
        const container = document.getElementById('eightConfettiContainer');
        container.classList.add('active');

        const colors = ['#FFD93D', '#FF6B6B', '#4ECDC4', '#A8DADC', '#FF6EC7', '#95E1D3', '#FFA500'];

        for (let i = 0; i < 120; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'eight-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.6 + 's';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3500);
            }, i * 25);
        }

        setTimeout(() => {
            container.classList.remove('active');
        }, 4000);
    }

    // ===== UPDATE TOTAL SCORE =====
    function eightUpdateTotalScore(quizBonus = 0) {
        // Practice: 4 tables × 10 questions × 0.5 points = 20 points max
        const practiceTotal = Object.values(eightState.practiceScores).reduce((sum, score) => sum + score * 0.5, 0);

        // DND: 4 tables × 10 questions × 0.5 points = 20 points max
        const dndTotal = Object.values(eightState.dndScores).reduce((sum, score) => sum + score * 0.5, 0);

        // Quiz: 10 questions × 1.5 points = 15 points max (but capped contribution)
        const quizTotal = quizBonus || 0;

        const totalScore = Math.min(Math.floor(practiceTotal + dndTotal + quizTotal), 50);

        eightState.totalScore = totalScore;

        // Update in gameState
        gameState.levels[levelIndex].games[gameIndex].score = totalScore;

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
        localStorage.setItem('eightTablesProgress', JSON.stringify({ score: totalScore }));
        saveProgress();
        renderLevels();
    }

    // ===== CLOSE MODAL =====
    function eightCloseModal() {
        const modal = document.getElementById('eightMainModal');
        if (modal) {
            modal.remove();
        }
    }

    // ===== INITIALIZE =====
    eightCreateModal();
}

// Export to global scope
window.eightLaunchTables = eightLaunchTables;