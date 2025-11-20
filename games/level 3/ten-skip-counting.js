// ===== TEN: Skip Counting Tool =====

function tenLaunchSkipCounting(levelIndex, gameIndex) {
    // ===== STATE MANAGEMENT =====
    const tenState = {
        currentTab: 'learn',
        demoRunning: false,
        tryCount: 0,
        game1: {
            selectedSkip: null,
            score: 0,
            correct: 0,
            wrong: 0,
            totalAttempts: 0,
            negativePoints: 0,
            currentSequence: [],
            currentBalloons: [],
            emptyIndices: [],
            filledCount: 0
        },
        game2: {
            selectedSkip: null,
            score: 0,
            correct: 0,
            wrong: 0,
            totalAttempts: 0,
            negativePoints: 0,
            grid: [],
            emptyIndices: [],
            filledCount: 0
        },
        totalScore: 0,
        learnCompleted: false,
        game1Completed: false,
        game2Completed: false
    };

    // Load saved progress
    const tenSavedProgress = JSON.parse(localStorage.getItem('tenSkipCountingProgress') || '{"score": 0, "learnCompleted": false, "game1Completed": false, "game2Completed": false}');
    tenState.totalScore = tenSavedProgress.score || 0;
    tenState.learnCompleted = tenSavedProgress.learnCompleted || false;
    tenState.game1Completed = tenSavedProgress.game1Completed || false;
    tenState.game2Completed = tenSavedProgress.game2Completed || false;

    // ===== SKIP COUNTING DATA =====
    const tenSkipData = {
        1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        2: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30],
        3: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
        4: [4, 8, 12, 16, 20, 24, 28, 32, 36, 40],
        5: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
        6: [6, 12, 18, 24, 30, 36, 42, 48, 54, 60],
        7: [7, 14, 21, 28, 35, 42, 49, 56, 63, 70],
        8: [8, 16, 24, 32, 40, 48, 56, 64, 72, 80],
        9: [9, 18, 27, 36, 45, 54, 63, 72, 81, 90],
        10: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    };

    // ===== CREATE MODAL =====
    function tenCreateModal() {
        const modal = document.createElement('div');
        modal.className = 'ten-main-modal active';
        modal.id = 'tenMainModal';
        modal.innerHTML = `
            <div class="ten-container">
                <button class="ten-close-btn" id="tenCloseBtn">✕</button>
                
                <div class="ten-header">
                    <h1 class="ten-title">Skip Counting!</h1>
                    <p class="ten-subtitle">Learn to count faster and smarter</p>
                </div>

                <div class="ten-nav-tabs" id="tenNavTabs">
                    <button class="ten-tab-btn active" data-tab="learn">Learn</button>
                    <button class="ten-tab-btn" data-tab="demo">See It Work</button>
                    <button class="ten-tab-btn" data-tab="try">Try It Yourself</button>
                    <button class="ten-tab-btn" data-tab="numbers">All Numbers</button>
                    <button class="ten-tab-btn" data-tab="game1">Game: Pop Balloons</button>
                    <button class="ten-tab-btn" data-tab="game2">Game: Fill Numbers</button>
                </div>

                <div id="tenContentArea"></div>
            </div>

            <div class="ten-result-overlay" id="tenResultOverlay"></div>
            <div class="ten-confetti-container" id="tenConfettiContainer"></div>
            <div class="ten-feedback-msg" id="tenFeedbackMsg"></div>
            <div class="ten-modal-overlay" id="tenModalOverlay"></div>
        `;

        document.body.appendChild(modal);
        tenAttachEvents();
        tenShowContent(tenState.currentTab);
    }

    // ===== ATTACH EVENTS =====
    function tenAttachEvents() {
        document.getElementById('tenCloseBtn').onclick = tenCloseModal;

        document.querySelectorAll('.ten-tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.ten-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                tenState.currentTab = btn.dataset.tab;
                tenShowContent(btn.dataset.tab);
            };
        });
    }

    // ===== SHOW CONTENT =====
    function tenShowContent(tab) {
        const contentArea = document.getElementById('tenContentArea');

        switch (tab) {
            case 'learn':
                contentArea.innerHTML = tenCreateLearnSection();
                tenMarkLearnCompleted();
                break;
            case 'demo':
                contentArea.innerHTML = tenCreateDemoSection();
                tenAttachDemoEvents();
                break;
            case 'try':
                contentArea.innerHTML = tenCreateTrySection();
                tenAttachTryEvents();
                break;
            case 'numbers':
                contentArea.innerHTML = tenCreateNumbersSection();
                break;
            case 'game1':
                contentArea.innerHTML = tenCreateGame1Section();
                tenAttachGame1Events();
                break;
            case 'game2':
                contentArea.innerHTML = tenCreateGame2Section();
                tenAttachGame2Events();
                break;
        }
    }

    // ===== CREATE LEARN SECTION =====
    function tenCreateLearnSection() {
        return `
            <div class="ten-content-area active">
                <div class="ten-learn-section">
                    <div class="ten-definition-box">
                        <h2 class="ten-definition-title">What is Skip Counting?</h2>
                        <p class="ten-definition-text">Skip counting is counting by numbers other than 1, such as 2, 3 or 5.</p>
                    </div>

                    <div class="ten-example-box">
                        <h3 class="ten-example-title">Example: We skip count by 2 like this:</h3>
                        <div class="ten-number-sequence">2, 4, 6, 8, 10, 12, 14, 16, 18, 20, ...</div>
                    </div>

                    <div class="ten-benefits-box">
                        <h3 class="ten-benefits-title">Learning to "Skip Count" helps us:</h3>
                        <ul class="ten-benefits-list">
                            <li>Count many things quickly</li>
                            <li>Learn our multiplication tables</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== MARK LEARN COMPLETED =====
    function tenMarkLearnCompleted() {
        if (!tenState.learnCompleted) {
            tenState.learnCompleted = true;
            tenState.totalScore = Math.max(tenState.totalScore, 3); // 3 points for learning
            tenSaveProgress();
        }
    }

    // ===== CREATE DEMO SECTION =====
    function tenCreateDemoSection() {
        return `
            <div class="ten-content-area active">
                <div class="ten-demo-section">
                    <h2 class="ten-demo-title">Skip Count by 2</h2>
                    <p class="ten-definition-text">Learning to skip count by 2 means we can count things faster!</p>
                    <p class="ten-example-title">Try this example, who will be the winner?</p>

                    <button class="ten-start-btn" id="tenStartRace">Start Race!</button>

                    <div class="ten-race-container" id="tenRaceContainer">
                        <div class="ten-racer">
                            <div class="ten-racer-header">
                                <h3 class="ten-racer-title">Count by 1's</h3>
                            </div>
                            <div class="ten-balls-display" id="tenBalls1"></div>
                            <div class="ten-box" id="tenBox1"></div>
                            <div class="ten-count-display">Count: <span id="tenCount1">0</span></div>
                        </div>

                        <div class="ten-racer count-by-2">
                            <div class="ten-racer-header">
                                <h3 class="ten-racer-title">Count by 2's</h3>
                            </div>
                            <div class="ten-balls-display" id="tenBalls2"></div>
                            <div class="ten-box" id="tenBox2"></div>
                            <div class="ten-count-display">Count: <span id="tenCount2">0</span></div>
                        </div>
                    </div>

                    <div id="tenWinnerArea"></div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH DEMO EVENTS =====
    function tenAttachDemoEvents() {
        const startBtn = document.getElementById('tenStartRace');
        if (startBtn) {
            startBtn.onclick = tenStartRace;
        }

        // Initialize balls
        tenInitializeBalls();
    }

    // ===== INITIALIZE BALLS =====
    function tenInitializeBalls() {
        const balls1 = document.getElementById('tenBalls1');
        const balls2 = document.getElementById('tenBalls2');

        if (balls1) {
            balls1.innerHTML = '';
            for (let i = 0; i < 14; i++) {
                const ball = document.createElement('div');
                ball.className = 'ten-ball';
                ball.dataset.index = i;
                balls1.appendChild(ball);
            }
        }

        if (balls2) {
            balls2.innerHTML = '';
            for (let i = 0; i < 14; i++) {
                const ball = document.createElement('div');
                ball.className = 'ten-ball';
                ball.dataset.index = i;
                balls2.appendChild(ball);
            }
        }
    }

    // ===== START RACE =====
    function tenStartRace() {
        if (tenState.demoRunning) return;

        tenState.demoRunning = true;
        const startBtn = document.getElementById('tenStartRace');
        startBtn.disabled = true;

        // Reset
        document.getElementById('tenCount1').textContent = '0';
        document.getElementById('tenCount2').textContent = '0';
        document.getElementById('tenBox1').innerHTML = '';
        document.getElementById('tenBox2').innerHTML = '';
        document.getElementById('tenWinnerArea').innerHTML = '';
        tenInitializeBalls();

        let count1 = 0;
        let count2 = 0;
        let index1 = 0;
        let index2 = 0;

        // Count by 1's
        const interval1 = setInterval(() => {
            if (index1 >= 14) {
                clearInterval(interval1);
                return;
            }

            const balls = document.querySelectorAll('#tenBalls1 .ten-ball');
            if (balls[index1]) {
                balls[index1].classList.add('moving');
                setTimeout(() => {
                    balls[index1].remove();
                    count1++;
                    document.getElementById('tenCount1').textContent = count1;

                    const boxBall = document.createElement('div');
                    boxBall.className = 'ten-ball';
                    document.getElementById('tenBox1').appendChild(boxBall);
                }, 500);
            }

            index1++;
        }, 800);

        // Count by 2's
        const interval2 = setInterval(() => {
            if (index2 >= 14) {
                clearInterval(interval2);

                // Determine winner
                setTimeout(() => {
                    const winnerArea = document.getElementById('tenWinnerArea');
                    winnerArea.innerHTML = `
                        <div class="ten-winner-badge">
                            Count by 2's is the WINNER! It finished faster!
                        </div>
                    `;
                    tenState.demoRunning = false;
                    startBtn.disabled = false;
                }, 1000);
                return;
            }

            const balls = document.querySelectorAll('#tenBalls2 .ten-ball');
            const toMove = Math.min(2, 14 - index2);

            for (let i = 0; i < toMove; i++) {
                if (balls[index2 + i]) {
                    balls[index2 + i].classList.add('moving');
                }
            }

            setTimeout(() => {
                for (let i = 0; i < toMove; i++) {
                    if (balls[index2 + i]) {
                        balls[index2 + i].remove();
                        count2++;

                        const boxBall = document.createElement('div');
                        boxBall.className = 'ten-ball';
                        document.getElementById('tenBox2').appendChild(boxBall);
                    }
                }
                document.getElementById('tenCount2').textContent = count2;
            }, 500);

            index2 += toMove;
        }, 800);
    }

    // ===== CREATE TRY SECTION =====
    function tenCreateTrySection() {
        return `
            <div class="ten-content-area active">
                <div class="ten-try-section">
                    <h2 class="ten-try-title">Try It Yourself</h2>
                    <p class="ten-try-instruction">Drag the ball groups to the box!</p>

                    <div class="ten-drag-area">
                        <div class="ten-drag-source">
                            <h3 class="ten-drag-source-title">Ball Groups (3 each)</h3>
                            <div class="ten-balls-container" id="tenDragBalls"></div>
                        </div>

                        <div class="ten-drop-zone" id="tenDropZone">
                            <h3 class="ten-drop-zone-title">Drop Box</h3>
                            <div class="ten-box-display" id="tenTryBox"></div>
                            <div class="ten-try-count">Count: <span id="tenTryCountDisplay">0</span></div>
                        </div>
                    </div>

                    <button class="ten-reset-btn" id="tenResetTry">Reset</button>
                </div>
            </div>
        `;
    }

    // ===== ATTACH TRY EVENTS =====
    function tenAttachTryEvents() {
        tenInitializeDragBalls();

        const dropZone = document.getElementById('tenDropZone');
        if (dropZone) {
            dropZone.addEventListener('dragover', tenHandleDragOver);
            dropZone.addEventListener('drop', tenHandleDrop);
            dropZone.addEventListener('dragleave', tenHandleDragLeave);
        }

        const resetBtn = document.getElementById('tenResetTry');
        if (resetBtn) {
            resetBtn.onclick = () => {
                tenState.tryCount = 0;
                document.getElementById('tenTryCountDisplay').textContent = '0';
                document.getElementById('tenTryBox').innerHTML = '';
                tenInitializeDragBalls();
            };
        }
    }

    // ===== INITIALIZE DRAG BALLS =====
    function tenInitializeDragBalls() {
        const container = document.getElementById('tenDragBalls');
        if (!container) return;

        container.innerHTML = '';

        for (let i = 0; i < 6; i++) {
            const group = document.createElement('div');
            group.className = 'ten-ball-group';
            group.draggable = true;
            group.dataset.count = 3;

            for (let j = 0; j < 3; j++) {
                const ball = document.createElement('div');
                ball.className = 'ten-ball';
                group.appendChild(ball);
            }

            group.addEventListener('dragstart', tenHandleDragStart);
            group.addEventListener('dragend', tenHandleDragEnd);

            container.appendChild(group);
        }
    }

    // ===== DRAG HANDLERS =====
    let tenDraggedElement = null;

    function tenHandleDragStart(e) {
        tenDraggedElement = e.target;
        e.target.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', e.target.innerHTML);
    }

    function tenHandleDragEnd(e) {
        e.target.classList.remove('dragging');
    }

    function tenHandleDragOver(e) {
        if (e.preventDefault) {
            e.preventDefault();
        }
        e.dataTransfer.dropEffect = 'move';
        e.target.classList.add('drag-over');
        return false;
    }

    function tenHandleDragLeave(e) {
        e.target.classList.remove('drag-over');
    }

    function tenHandleDrop(e) {
        if (e.stopPropagation) {
            e.stopPropagation();
        }

        e.target.classList.remove('drag-over');

        if (tenDraggedElement) {
            const count = parseInt(tenDraggedElement.dataset.count);
            tenState.tryCount += count;

            document.getElementById('tenTryCountDisplay').textContent = tenState.tryCount;

            const tryBox = document.getElementById('tenTryBox');
            for (let i = 0; i < count; i++) {
                const ball = document.createElement('div');
                ball.className = 'ten-ball';
                tryBox.appendChild(ball);
            }

            tenDraggedElement.remove();
        }

        return false;
    }

    // ===== CREATE NUMBERS SECTION =====
    function tenCreateNumbersSection() {
        let cardsHTML = '';

        for (let i = 1; i <= 10; i++) {
            const sequence = tenSkipData[i];
            const isSpecial = (i === 5 || i === 10);
            let note = '';

            if (i === 10) {
                note = '<div class="ten-number-card-note">Just like normal counting (1, 2, 3,...) with an extra "0"!</div>';
            } else if (i === 5) {
                note = '<div class="ten-number-card-note">This pattern makes it easier!</div>';
            }

            cardsHTML += `
                <div class="ten-number-card ${isSpecial ? 'special' : ''}">
                    <h3 class="ten-number-card-title">Skip Counting by ${i}s</h3>
                    <div class="ten-number-card-sequence">${sequence.slice(0, 10).join(', ')}, ...</div>
                    ${note}
                </div>
            `;
        }

        return `
            <div class="ten-content-area active">
                <div class="ten-numbers-section">
                    <h2 class="ten-example-title">Skip Counting Patterns</h2>
                    <div class="ten-numbers-grid">
                        ${cardsHTML}
                    </div>
                </div>
            </div>
        `;
    }

    // ===== CREATE GAME 1 SECTION =====
    function tenCreateGame1Section() {
        let optionsHTML = '';
        for (let i = 2; i <= 10; i++) {
            optionsHTML += `<button class="ten-skip-option-btn" data-skip="${i}">Skip by ${i}s</button>`;
        }

        return `
            <div class="ten-content-area active">
                <div class="ten-game1-section">
                    <h2 class="ten-game1-title">Pop the Balloon Game!</h2>
                    <p class="ten-try-instruction">Choose a skip counting number and pop the correct balloons!</p>

                    <div class="ten-game1-selector">
                        ${optionsHTML}
                    </div>

                    <div class="ten-game1-play-area" id="tenGame1PlayArea"></div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH GAME 1 EVENTS =====
    function tenAttachGame1Events() {
        document.querySelectorAll('.ten-skip-option-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.ten-skip-option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                tenState.game1.selectedSkip = parseInt(btn.dataset.skip);
                tenStartGame1();
            };
        });
    }

    // ===== START GAME 1 =====
    function tenStartGame1() {
        // Reset game state
        tenState.game1.score = 0;
        tenState.game1.correct = 0;
        tenState.game1.wrong = 0;
        tenState.game1.totalAttempts = 0;
        tenState.game1.negativePoints = 0;
        tenState.game1.filledCount = 0;

        const skip = tenState.game1.selectedSkip;
        const fullSequence = tenSkipData[skip];

        // Create sequence with 2 filled, 4 empty
        tenState.game1.currentSequence = fullSequence.slice(0, 6);
        tenState.game1.emptyIndices = [2, 3, 4, 5];

        // Generate balloons (correct + wrong)
        const correctBalloons = tenState.game1.currentSequence.filter((_, i) => tenState.game1.emptyIndices.includes(i));
        const wrongBalloons = [];

        while (wrongBalloons.length < 4) {
            const wrong = Math.floor(Math.random() * (skip * 15)) + 1;
            if (!correctBalloons.includes(wrong) && !wrongBalloons.includes(wrong)) {
                wrongBalloons.push(wrong);
            }
        }

        tenState.game1.currentBalloons = [...correctBalloons, ...wrongBalloons].sort(() => Math.random() - 0.5);

        tenRenderGame1();
    }

    // ===== RENDER GAME 1 =====
    function tenRenderGame1() {
        const playArea = document.getElementById('tenGame1PlayArea');
        if (!playArea) return;

        playArea.classList.add('active');

        // Create sequence display
        let sequenceHTML = '';
        tenState.game1.currentSequence.forEach((num, index) => {
            const isEmpty = tenState.game1.emptyIndices.includes(index);
            const isFilled = !isEmpty || tenState.game1.filledCount > tenState.game1.emptyIndices.indexOf(index);

            if (isEmpty && !isFilled) {
                sequenceHTML += `<div class="ten-sequence-block empty">?</div>`;
            } else {
                sequenceHTML += `<div class="ten-sequence-block">${num}</div>`;
            }
        });

        // Create balloons
        let balloonsHTML = '';
        tenState.game1.currentBalloons.forEach((num, index) => {
            balloonsHTML += `
                <div class="ten-balloon" data-number="${num}" data-index="${index}">
                    <svg class="ten-balloon-svg" viewBox="0 0 100 120">
                        <ellipse cx="50" cy="50" rx="40" ry="50" fill="${tenGetRandomColor()}" stroke="#000" stroke-width="2"/>
                        <line x1="50" y1="100" x2="50" y2="110" stroke="#000" stroke-width="2"/>
                        <path d="M 50 110 Q 45 115, 40 120" stroke="#000" stroke-width="1" fill="none"/>
                    </svg>
                    <div class="ten-balloon-number">${num}</div>
                    <svg class="ten-pin" viewBox="0 0 30 30">
                        <line x1="15" y1="5" x2="15" y2="25" stroke="#8B4513" stroke-width="2"/>
                        <circle cx="15" cy="5" r="3" fill="#FFD700"/>
                    </svg>
                </div>
            `;
        });

        playArea.innerHTML = `
            <div class="ten-game1-header">
                <div class="ten-game1-info">
                    <div class="ten-game1-score">Score: <span id="tenGame1Score">${tenState.game1.score}</span></div>
                    <div class="ten-game1-progress">Progress: <span id="tenGame1Progress">${tenState.game1.filledCount}</span> / 4</div>
                </div>
            </div>

            <div class="ten-sequence-display">
                <h3 class="ten-sequence-title">Fill the sequence by popping balloons!</h3>
                <div class="ten-sequence-numbers">
                    ${sequenceHTML}
                </div>
            </div>

            <div class="ten-balloons-area">
                <h3 class="ten-balloons-title">Pop the Correct Balloons!</h3>
                <div class="ten-balloons-container" id="tenBalloonsContainer">
                    ${balloonsHTML}
                </div>
            </div>
        `;

        // Attach balloon click events
        document.querySelectorAll('.ten-balloon').forEach(balloon => {
            balloon.onclick = () => tenPopBalloon(parseInt(balloon.dataset.number), parseInt(balloon.dataset.index));
        });
    }

    // ===== GET RANDOM COLOR =====
    function tenGetRandomColor() {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    // ===== POP BALLOON =====
    function tenPopBalloon(number, balloonIndex) {
        tenState.game1.totalAttempts++;

        const currentEmpty = tenState.game1.emptyIndices[tenState.game1.filledCount];
        const correctNumber = tenState.game1.currentSequence[currentEmpty];

        const balloon = document.querySelector(`.ten-balloon[data-index="${balloonIndex}"]`);

        if (number === correctNumber) {
            // Correct!
            tenState.game1.correct++;
            tenState.game1.score += 10;
            tenState.game1.filledCount++;

            balloon.classList.add('popped');
            tenShowFeedback('Perfect! +10 points!', true);

            setTimeout(() => {
                balloon.remove();
                tenUpdateGame1Display();

                if (tenState.game1.filledCount >= 4) {
                    setTimeout(() => tenEndGame1(), 500);
                }
            }, 500);

        } else {
            // Wrong! - Don't pop the balloon, just show feedback
            tenState.game1.wrong++;
            tenState.game1.score -= 10;
            tenState.game1.negativePoints += 10;

            // Add shake animation instead of popping
            balloon.classList.add('shake-wrong');
            tenShowFeedback('Oops! Wrong balloon! -10 points', false);

            setTimeout(() => {
                balloon.classList.remove('shake-wrong');
                tenUpdateGame1Display();
            }, 800);
        }
    }

    // ===== UPDATE GAME 1 DISPLAY =====
    function tenUpdateGame1Display() {
        const scoreEl = document.getElementById('tenGame1Score');
        const progressEl = document.getElementById('tenGame1Progress');

        if (scoreEl) scoreEl.textContent = tenState.game1.score;
        if (progressEl) progressEl.textContent = tenState.game1.filledCount;

        // Update sequence display
        const sequenceContainer = document.querySelector('.ten-sequence-numbers');
        if (sequenceContainer) {
            let sequenceHTML = '';
            tenState.game1.currentSequence.forEach((num, index) => {
                const isEmpty = tenState.game1.emptyIndices.includes(index);
                const emptyIndexPos = tenState.game1.emptyIndices.indexOf(index);
                const isFilled = !isEmpty || emptyIndexPos < tenState.game1.filledCount;

                if (isEmpty && !isFilled) {
                    sequenceHTML += `<div class="ten-sequence-block empty">?</div>`;
                } else {
                    sequenceHTML += `<div class="ten-sequence-block">${num}</div>`;
                }
            });
            sequenceContainer.innerHTML = sequenceHTML;
        }
    }

    // ===== SHOW FEEDBACK =====
    function tenShowFeedback(message, isCorrect) {
        const feedback = document.getElementById('tenFeedbackMsg');
        if (!feedback) return;

        feedback.textContent = message;
        feedback.className = 'ten-feedback-msg show';
        if (!isCorrect) {
            feedback.classList.add('wrong');
        }

        setTimeout(() => {
            feedback.classList.remove('show');
            feedback.classList.remove('wrong');
        }, 1500);
    }

    // ===== END GAME 1 =====
    function tenEndGame1() {
        const percentage = (tenState.game1.correct / 4) * 100;
        let stars = 0;
        let encouragement = '';

        if (tenState.game1.score < 0 || percentage < 50) {
            encouragement = 'Great effort! Keep practicing and you\'ll get better!';
            stars = 0;
        } else if (percentage >= 90) {
            stars = 3;
            encouragement = 'Outstanding! You\'re a skip counting superstar!';
        } else if (percentage >= 70) {
            stars = 2;
            encouragement = 'Excellent work! You\'re learning well!';
        } else {
            stars = 1;
            encouragement = 'Good job! Keep practicing!';
        }

        // Calculate score contribution (max 8 points)
        const gameScore = Math.max(0, Math.min(8, Math.floor((percentage / 100) * 8)));

        if (!tenState.game1Completed || gameScore > (tenSavedProgress.game1Score || 0)) {
            tenState.game1Completed = true;
            tenState.totalScore = Math.max(tenState.totalScore, (tenSavedProgress.learnScore || 3) + gameScore);
            tenSaveProgress(gameScore, 'game1');
        }

        tenShowResultCard(
            tenState.game1.score,
            tenState.game1.correct,
            4,
            tenState.game1.wrong,
            tenState.game1.totalAttempts,
            tenState.game1.negativePoints,
            percentage,
            stars,
            encouragement,
            'game1'
        );
    }

    // ===== CREATE GAME 2 SECTION =====
    function tenCreateGame2Section() {
        let optionsHTML = '';
        for (let i = 2; i <= 10; i++) {
            optionsHTML += `<button class="ten-game2-option-btn" data-skip="${i}">Skip by ${i}s</button>`;
        }

        return `
            <div class="ten-content-area active">
                <div class="ten-game2-section">
                    <h2 class="ten-game2-title">Fill in the Missing Numbers!</h2>
                    <p class="ten-game2-subtitle">Click on the missing numbers and choose the correct answer.</p>

                    <div class="ten-game2-selector">
                        ${optionsHTML}
                    </div>

                    <div class="ten-game2-play-area" id="tenGame2PlayArea"></div>
                </div>
            </div>

            <div class="ten-options-modal" id="tenOptionsModal">
                <h3 class="ten-options-title">Choose the Number</h3>
                <div class="ten-options-grid" id="tenOptionsGrid"></div>
            </div>
        `;
    }

    // ===== ATTACH GAME 2 EVENTS =====
    function tenAttachGame2Events() {
        document.querySelectorAll('.ten-game2-option-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.ten-game2-option-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                tenState.game2.selectedSkip = parseInt(btn.dataset.skip);
                tenStartGame2();
            };
        });
    }

    // ===== START GAME 2 =====
    function tenStartGame2() {
        // Reset game state
        tenState.game2.score = 0;
        tenState.game2.correct = 0;
        tenState.game2.wrong = 0;
        tenState.game2.totalAttempts = 0;
        tenState.game2.negativePoints = 0;
        tenState.game2.filledCount = 0;

        const skip = tenState.game2.selectedSkip;
        const fullSequence = tenSkipData[skip];

        // Create grid (10 numbers)
        tenState.game2.grid = fullSequence.slice(0, 10);

        // Randomly select 4-5 indices to be empty
        const totalEmpty = 4 + Math.floor(Math.random() * 2); // 4 or 5
        tenState.game2.emptyIndices = [];

        while (tenState.game2.emptyIndices.length < totalEmpty) {
            const randomIndex = Math.floor(Math.random() * 10);
            if (!tenState.game2.emptyIndices.includes(randomIndex)) {
                tenState.game2.emptyIndices.push(randomIndex);
            }
        }

        tenRenderGame2();
    }

    // ===== RENDER GAME 2 =====
    function tenRenderGame2() {
        const playArea = document.getElementById('tenGame2PlayArea');
        if (!playArea) return;

        playArea.classList.add('active');

        // Create grid
        let gridHTML = '';
        tenState.game2.grid.forEach((num, index) => {
            const isEmpty = tenState.game2.emptyIndices.includes(index);

            if (isEmpty) {
                gridHTML += `<div class="ten-grid-cell empty" data-index="${index}">?</div>`;
            } else {
                gridHTML += `<div class="ten-grid-cell">${num}</div>`;
            }
        });

        playArea.innerHTML = `
            <div class="ten-game2-header">
                <div class="ten-game2-info">
                    <div class="ten-game2-score">Score: <span id="tenGame2Score">${tenState.game2.score}</span></div>
                    <div class="ten-game2-progress">Progress: <span id="tenGame2Progress">${tenState.game2.filledCount}</span> / ${tenState.game2.emptyIndices.length}</div>
                </div>
            </div>

            <div class="ten-number-grid">
                ${gridHTML}
            </div>
        `;

        // Attach click events to empty cells
        document.querySelectorAll('.ten-grid-cell.empty').forEach(cell => {
            cell.onclick = () => tenShowOptions(parseInt(cell.dataset.index));
        });
    }

    // ===== SHOW OPTIONS =====
    function tenShowOptions(cellIndex) {
        const correctNumber = tenState.game2.grid[cellIndex];
        const skip = tenState.game2.selectedSkip;

        // Generate 3 wrong options
        const options = [correctNumber];
        while (options.length < 4) {
            const wrong = Math.floor(Math.random() * (skip * 15)) + 1;
            if (!options.includes(wrong)) {
                options.push(wrong);
            }
        }

        // Shuffle
        options.sort(() => Math.random() - 0.5);

        // Show modal
        const modal = document.getElementById('tenOptionsModal');
        const overlay = document.getElementById('tenModalOverlay');
        const optionsGrid = document.getElementById('tenOptionsGrid');

        if (!modal || !overlay || !optionsGrid) return;

        optionsGrid.innerHTML = '';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'ten-option-btn';
            btn.textContent = opt;
            btn.onclick = () => tenCheckAnswer(cellIndex, opt, correctNumber);
            optionsGrid.appendChild(btn);
        });

        modal.classList.add('show');
        overlay.classList.add('show');
    }

    // ===== CHECK ANSWER =====
    function tenCheckAnswer(cellIndex, selectedNumber, correctNumber) {
        const modal = document.getElementById('tenOptionsModal');
        const overlay = document.getElementById('tenModalOverlay');

        modal.classList.remove('show');
        overlay.classList.remove('show');

        tenState.game2.totalAttempts++;

        if (selectedNumber === correctNumber) {
            // Correct!
            tenState.game2.correct++;
            tenState.game2.score += 10;
            tenState.game2.filledCount++;

            const cell = document.querySelector(`.ten-grid-cell[data-index="${cellIndex}"]`);
            if (cell) {
                cell.textContent = correctNumber;
                cell.classList.remove('empty');
                cell.classList.add('filled');
            }

            tenShowFeedback('Perfect! +10 points!', true);

            tenUpdateGame2Display();

            if (tenState.game2.filledCount >= tenState.game2.emptyIndices.length) {
                setTimeout(() => tenEndGame2(), 500);
            }

        } else {
            // Wrong!
            tenState.game2.wrong++;
            tenState.game2.score -= 10;
            tenState.game2.negativePoints += 10;

            tenShowFeedback('Oops! Try again! -10 points', false);

            tenUpdateGame2Display();
        }
    }

    // ===== UPDATE GAME 2 DISPLAY =====
    function tenUpdateGame2Display() {
        const scoreEl = document.getElementById('tenGame2Score');
        const progressEl = document.getElementById('tenGame2Progress');

        if (scoreEl) scoreEl.textContent = tenState.game2.score;
        if (progressEl) progressEl.textContent = tenState.game2.filledCount;
    }

    // ===== END GAME 2 =====
    function tenEndGame2() {
        const percentage = (tenState.game2.correct / tenState.game2.emptyIndices.length) * 100;
        let stars = 0;
        let encouragement = '';

        if (tenState.game2.score < 0 || percentage < 50) {
            encouragement = 'Great effort! Keep practicing and you\'ll master skip counting!';
            stars = 0;
        } else if (percentage >= 90) {
            stars = 3;
            encouragement = 'Amazing! You\'re a skip counting champion!';
        } else if (percentage >= 70) {
            stars = 2;
            encouragement = 'Fantastic work! You\'re doing great!';
        } else {
            stars = 1;
            encouragement = 'Good job! Practice makes perfect!';
        }

        // Calculate score contribution (max 14 points)
        const gameScore = Math.max(0, Math.min(14, Math.floor((percentage / 100) * 14)));

        if (!tenState.game2Completed || gameScore > (tenSavedProgress.game2Score || 0)) {
            tenState.game2Completed = true;
            const baseScore = (tenSavedProgress.learnScore || 3) + (tenSavedProgress.game1Score || 0);
            tenState.totalScore = Math.max(tenState.totalScore, baseScore + gameScore);
            tenSaveProgress(gameScore, 'game2');
        }

        tenShowResultCard(
            tenState.game2.score,
            tenState.game2.correct,
            tenState.game2.emptyIndices.length,
            tenState.game2.wrong,
            tenState.game2.totalAttempts,
            tenState.game2.negativePoints,
            percentage,
            stars,
            encouragement,
            'game2'
        );
    }

    // ===== SHOW RESULT CARD =====
    function tenShowResultCard(score, correct, total, wrong, totalAttempts, negativePoints, percentage, stars, encouragement, gameType) {
        const overlay = document.getElementById('tenResultOverlay');
        if (!overlay) return;

        let starsHTML = '';
        for (let i = 0; i < 3; i++) {
            starsHTML += `<div class="ten-star ${i < stars ? 'filled' : ''}">⭐</div>`;
        }

        overlay.innerHTML = `
            <div class="ten-result-card">
                <div class="ten-result-title">${stars === 3 ? 'Perfect!' : stars === 2 ? 'Great Job!' : stars === 1 ? 'Good Try!' : 'Keep Practicing!'}</div>
                
                ${stars > 0 ? `<div class="ten-stars-container">${starsHTML}</div>` : ''}

                <div class="ten-result-stats">
                    <div class="ten-stat-item">Final Score: ${score} points</div>
                    <div class="ten-stat-item">Correct: ${correct} / ${total}</div>
                    <div class="ten-stat-item">Accuracy: ${percentage.toFixed(0)}%</div>
                    <div class="ten-stat-item">Total Attempts: ${totalAttempts}</div>
                    <div class="ten-stat-item">Wrong: ${wrong}</div>
                    ${negativePoints > 0 ? `<div class="ten-stat-item">Negative Points: -${negativePoints}</div>` : ''}
                </div>

                <div class="ten-encouragement">${encouragement}</div>

                <div class="ten-result-buttons">
                    <button class="ten-play-again-btn" id="tenPlayAgain${gameType}">Play Again</button>
                    <button class="ten-close-result-btn" id="tenCloseResult">Close</button>
                </div>
            </div>
        `;

        overlay.classList.add('active');

        if (stars > 0) {
            tenShowConfetti();
            setTimeout(() => {
                document.querySelectorAll('.ten-star.filled').forEach((star, index) => {
                    setTimeout(() => {
                        star.style.animation = 'tenStarPop 0.6s ease-out';
                    }, index * 300);
                });
            }, 500);
        }

        document.getElementById(`tenPlayAgain${gameType}`).onclick = () => {
            overlay.classList.remove('active');
            if (gameType === 'game1') {
                tenStartGame1();
            } else {
                tenStartGame2();
            }
        };

        document.getElementById('tenCloseResult').onclick = () => {
            overlay.classList.remove('active');
        };
    }

    // ===== SHOW CONFETTI =====
    function tenShowConfetti() {
        const container = document.getElementById('tenConfettiContainer');
        if (!container) return;

        container.classList.add('active');

        const colors = ['#ffd700', '#ff6b6b', '#4834d4', '#00d2d3', '#a8e6cf', '#ff6ec7', '#ffa500', '#98D8C8'];

        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'ten-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }, i * 20);
        }

        setTimeout(() => {
            container.classList.remove('active');
        }, 4000);
    }

    // ===== SAVE PROGRESS =====
    function tenSaveProgress(gameScore = 0, gameType = null) {
        const savedData = JSON.parse(localStorage.getItem('tenSkipCountingProgress') || '{}');

        if (gameType === 'game1') {
            savedData.game1Score = Math.max(savedData.game1Score || 0, gameScore);
        } else if (gameType === 'game2') {
            savedData.game2Score = Math.max(savedData.game2Score || 0, gameScore);
        }

        if (tenState.learnCompleted) {
            savedData.learnScore = 3;
            savedData.learnCompleted = true;
        }

        savedData.game1Completed = tenState.game1Completed;
        savedData.game2Completed = tenState.game2Completed;

        // Calculate total (max 25: 3 learn + 8 game1 + 14 game2)
        const totalScore = (savedData.learnScore || 0) + (savedData.game1Score || 0) + (savedData.game2Score || 0);
        savedData.score = Math.min(25, totalScore);

        localStorage.setItem('tenSkipCountingProgress', JSON.stringify(savedData));

        // Update main game state
        const currentScore = gameState.levels[levelIndex].games[gameIndex].score;
        const newScore = Math.max(currentScore, savedData.score);
        gameState.levels[levelIndex].games[gameIndex].score = newScore;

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

        saveProgress();
        renderLevels();
    }

    // ===== CLOSE MODAL =====
    function tenCloseModal() {
        const modal = document.getElementById('tenMainModal');
        if (modal) {
            modal.remove();
        }
    }

    // ===== INITIALIZE =====
    tenCreateModal();
}

// Export to global scope
window.tenLaunchSkipCounting = tenLaunchSkipCounting;