// ===== SEVEN: Word Problems Tool =====

function sevenLaunchWordProblems(levelIndex, gameIndex) {
    // ===== STATE MANAGEMENT =====
    const sevenState = {
        currentTab: 'learn',
        currentCategory: 'addition',
        currentPracticeIndex: 0,
        practiceAnswered: {},
        quizQuestions: [],
        currentQuizIndex: 0,
        quizScore: 0,
        correctAnswers: 0,
        hintUsed: false,
        totalScore: 0
    };

    // Load saved progress
    const sevenSavedProgress = JSON.parse(localStorage.getItem('sevenWordProblemsProgress') || '{"score": 0}');
    sevenState.totalScore = sevenSavedProgress.score || 0;

    // ===== PRACTICE QUESTIONS DATA =====
    const sevenPracticeQuestions = {
        addition: [
            {
                problem: "Sarah has 3 apples. Her mom gives her 2 more apples. How many apples does Sarah have now?",
                answer: 5,
                explanation: [
                    { step: "Step 1", text: "Sarah started with 3 apples" },
                    { step: "Step 2", text: "Mom gave her 2 more apples" },
                    { step: "Step 3", text: "We need to add them together" }
                ],
                calculation: "3 + 2 = 5",
                finalAnswer: "Sarah has 5 apples in total"
            },
            {
                problem: "Tom sees 4 birds in a tree. Then 3 more birds come. How many birds are in the tree now?",
                answer: 7,
                explanation: [
                    { step: "Step 1", text: "Tom saw 4 birds first" },
                    { step: "Step 2", text: "3 more birds joined them" },
                    { step: "Step 3", text: "We add both groups together" }
                ],
                calculation: "4 + 3 = 7",
                finalAnswer: "There are 7 birds in the tree"
            },
            {
                problem: "Lisa has 2 dolls. On her birthday, she gets 5 more dolls. How many dolls does Lisa have now?",
                answer: 7,
                explanation: [
                    { step: "Step 1", text: "Lisa had 2 dolls before her birthday" },
                    { step: "Step 2", text: "She got 5 new dolls as gifts" },
                    { step: "Step 3", text: "We add old dolls and new dolls" }
                ],
                calculation: "2 + 5 = 7",
                finalAnswer: "Lisa now has 7 dolls"
            },
            {
                problem: "There are 6 flowers in one garden and 4 flowers in another garden. How many flowers are there in total?",
                answer: 10,
                explanation: [
                    { step: "Step 1", text: "First garden has 6 flowers" },
                    { step: "Step 2", text: "Second garden has 4 flowers" },
                    { step: "Step 3", text: "We count all flowers together" }
                ],
                calculation: "6 + 4 = 10",
                finalAnswer: "There are 10 flowers in total"
            },
            {
                problem: "Mike has 1 toy car. His friend gives him 4 more toy cars. How many toy cars does Mike have?",
                answer: 5,
                explanation: [
                    { step: "Step 1", text: "Mike had 1 toy car" },
                    { step: "Step 2", text: "Friend gave 4 more toy cars" },
                    { step: "Step 3", text: "We add them to find total" }
                ],
                calculation: "1 + 4 = 5",
                finalAnswer: "Mike has 5 toy cars now"
            }
        ],
        subtraction: [
            {
                problem: "Emma has 8 candies. She eats 3 candies. How many candies does Emma have left?",
                answer: 5,
                explanation: [
                    { step: "Step 1", text: "Emma started with 8 candies" },
                    { step: "Step 2", text: "She ate 3 candies" },
                    { step: "Step 3", text: "We subtract eaten candies from total" }
                ],
                calculation: "8 − 3 = 5",
                finalAnswer: "Emma has 5 candies left"
            },
            {
                problem: "There are 7 balloons. 2 balloons fly away. How many balloons are left?",
                answer: 5,
                explanation: [
                    { step: "Step 1", text: "Started with 7 balloons" },
                    { step: "Step 2", text: "2 balloons flew away" },
                    { step: "Step 3", text: "We take away the balloons that left" }
                ],
                calculation: "7 − 2 = 5",
                finalAnswer: "5 balloons are left"
            },
            {
                problem: "Jack has 10 stickers. He gives 4 stickers to his sister. How many stickers does Jack have now?",
                answer: 6,
                explanation: [
                    { step: "Step 1", text: "Jack had 10 stickers" },
                    { step: "Step 2", text: "He gave away 4 stickers" },
                    { step: "Step 3", text: "We subtract the stickers he gave" }
                ],
                calculation: "10 − 4 = 6",
                finalAnswer: "Jack has 6 stickers left"
            },
            {
                problem: "There are 9 cookies on a plate. Mom takes 5 cookies. How many cookies are left on the plate?",
                answer: 4,
                explanation: [
                    { step: "Step 1", text: "There were 9 cookies" },
                    { step: "Step 2", text: "Mom took 5 cookies" },
                    { step: "Step 3", text: "We find what's left by subtracting" }
                ],
                calculation: "9 − 5 = 4",
                finalAnswer: "4 cookies are left on the plate"
            },
            {
                problem: "Ben has 6 pencils. He loses 2 pencils. How many pencils does Ben have now?",
                answer: 4,
                explanation: [
                    { step: "Step 1", text: "Ben had 6 pencils" },
                    { step: "Step 2", text: "He lost 2 pencils" },
                    { step: "Step 3", text: "We subtract lost pencils from total" }
                ],
                calculation: "6 − 2 = 4",
                finalAnswer: "Ben has 4 pencils now"
            }
        ],
        counting: [
            {
                problem: "Amy counts 5 red buttons and 3 blue buttons. How many buttons did Amy count in total?",
                answer: 8,
                explanation: [
                    { step: "Step 1", text: "Amy counted 5 red buttons" },
                    { step: "Step 2", text: "She also counted 3 blue buttons" },
                    { step: "Step 3", text: "We add both colors together" }
                ],
                calculation: "5 + 3 = 8",
                finalAnswer: "Amy counted 8 buttons in total"
            },
            {
                problem: "There are 4 cats and 4 dogs in the park. How many animals are in the park?",
                answer: 8,
                explanation: [
                    { step: "Step 1", text: "There are 4 cats" },
                    { step: "Step 2", text: "There are 4 dogs" },
                    { step: "Step 3", text: "We count all animals together" }
                ],
                calculation: "4 + 4 = 8",
                finalAnswer: "There are 8 animals in the park"
            },
            {
                problem: "Leo sees 3 yellow cars, 2 green cars, and 1 red car. How many cars did Leo see?",
                answer: 6,
                explanation: [
                    { step: "Step 1", text: "Leo saw 3 yellow cars" },
                    { step: "Step 2", text: "He saw 2 green cars and 1 red car" },
                    { step: "Step 3", text: "We add all cars: 3 + 2 + 1" }
                ],
                calculation: "3 + 2 + 1 = 6",
                finalAnswer: "Leo saw 6 cars"
            },
            {
                problem: "There are 7 books on a shelf. Mom adds 3 more books. How many books are on the shelf now?",
                answer: 10,
                explanation: [
                    { step: "Step 1", text: "Started with 7 books" },
                    { step: "Step 2", text: "Mom added 3 more books" },
                    { step: "Step 3", text: "We count all books together" }
                ],
                calculation: "7 + 3 = 10",
                finalAnswer: "There are 10 books on the shelf"
            },
            {
                problem: "Mia counts fingers on both hands. How many fingers does she have in total?",
                answer: 10,
                explanation: [
                    { step: "Step 1", text: "Each hand has 5 fingers" },
                    { step: "Step 2", text: "Mia has 2 hands" },
                    { step: "Step 3", text: "We add fingers from both hands" }
                ],
                calculation: "5 + 5 = 10",
                finalAnswer: "Mia has 10 fingers in total"
            }
        ],
        comparing: [
            {
                problem: "Anna has 6 crayons and Jake has 4 crayons. Who has more crayons? How many more?",
                answer: 2,
                explanation: [
                    { step: "Step 1", text: "Anna has 6 crayons" },
                    { step: "Step 2", text: "Jake has 4 crayons" },
                    { step: "Step 3", text: "We subtract to find the difference" }
                ],
                calculation: "6 − 4 = 2",
                finalAnswer: "Anna has 2 more crayons than Jake"
            },
            {
                problem: "Tim is 7 years old and his brother is 3 years old. What is the age difference between them?",
                answer: 4,
                explanation: [
                    { step: "Step 1", text: "Tim is 7 years old" },
                    { step: "Step 2", text: "Brother is 3 years old" },
                    { step: "Step 3", text: "We find difference by subtracting" }
                ],
                calculation: "7 − 3 = 4",
                finalAnswer: "The age difference is 4 years"
            },
            {
                problem: "One basket has 9 oranges and another has 5 oranges. How many more oranges are in the first basket?",
                answer: 4,
                explanation: [
                    { step: "Step 1", text: "First basket has 9 oranges" },
                    { step: "Step 2", text: "Second basket has 5 oranges" },
                    { step: "Step 3", text: "We compare by subtracting" }
                ],
                calculation: "9 − 5 = 4",
                finalAnswer: "First basket has 4 more oranges"
            },
            {
                problem: "Lucy has 8 marbles and Sam has 8 marbles. Do they have the same number? What is the difference?",
                answer: 0,
                explanation: [
                    { step: "Step 1", text: "Lucy has 8 marbles" },
                    { step: "Step 2", text: "Sam also has 8 marbles" },
                    { step: "Step 3", text: "We subtract to find difference" }
                ],
                calculation: "8 − 8 = 0",
                finalAnswer: "They have the same number, difference is 0"
            },
            {
                problem: "One tree has 10 leaves and another tree has 6 leaves. How many fewer leaves does the second tree have?",
                answer: 4,
                explanation: [
                    { step: "Step 1", text: "First tree has 10 leaves" },
                    { step: "Step 2", text: "Second tree has 6 leaves" },
                    { step: "Step 3", text: "We find how many fewer by subtracting" }
                ],
                calculation: "10 − 6 = 4",
                finalAnswer: "Second tree has 4 fewer leaves"
            }
        ]
    };

    // ===== QUIZ QUESTIONS POOL (20 unique questions) =====
    const sevenQuizQuestionsPool = [
        // Addition
        { problem: "Ruby has 2 kites. Her dad buys her 3 more kites. How many kites does Ruby have?", answer: 5, options: [3, 5, 6, 4], explanation: [{ step: "Step 1", text: "Ruby had 2 kites" }, { step: "Step 2", text: "Dad bought 3 more" }, { step: "Step 3", text: "Add them together" }], calculation: "2 + 3 = 5" },
        { problem: "There are 5 fish in one tank and 4 fish in another. How many fish are there in total?", answer: 9, options: [8, 9, 10, 7], explanation: [{ step: "Step 1", text: "First tank has 5 fish" }, { step: "Step 2", text: "Second tank has 4 fish" }, { step: "Step 3", text: "Count all fish together" }], calculation: "5 + 4 = 9" },
        { problem: "David has 6 toy blocks. His friend gives him 2 more. How many blocks does David have now?", answer: 8, options: [7, 8, 9, 6], explanation: [{ step: "Step 1", text: "David had 6 blocks" }, { step: "Step 2", text: "Friend gave 2 more" }, { step: "Step 3", text: "Add them up" }], calculation: "6 + 2 = 8" },
        { problem: "In a garden, there are 3 butterflies and 5 bees. How many insects are there?", answer: 8, options: [7, 8, 9, 6], explanation: [{ step: "Step 1", text: "3 butterflies in garden" }, { step: "Step 2", text: "5 bees in garden" }, { step: "Step 3", text: "Add both groups" }], calculation: "3 + 5 = 8" },

        // Subtraction
        { problem: "Lily has 9 strawberries. She eats 4 of them. How many strawberries are left?", answer: 5, options: [4, 5, 6, 3], explanation: [{ step: "Step 1", text: "Lily had 9 strawberries" }, { step: "Step 2", text: "She ate 4" }, { step: "Step 3", text: "Subtract eaten from total" }], calculation: "9 − 4 = 5" },
        { problem: "There are 8 cups. Mom breaks 3 cups. How many cups are not broken?", answer: 5, options: [5, 6, 4, 7], explanation: [{ step: "Step 1", text: "Started with 8 cups" }, { step: "Step 2", text: "3 cups broke" }, { step: "Step 3", text: "Find remaining cups" }], calculation: "8 − 3 = 5" },
        { problem: "Kevin has 7 erasers. He gives 2 to his friend. How many erasers does Kevin have left?", answer: 5, options: [4, 5, 6, 3], explanation: [{ step: "Step 1", text: "Kevin had 7 erasers" }, { step: "Step 2", text: "Gave away 2" }, { step: "Step 3", text: "Subtract to find what's left" }], calculation: "7 − 2 = 5" },
        { problem: "There are 10 cupcakes. Children eat 6 cupcakes. How many cupcakes remain?", answer: 4, options: [3, 4, 5, 2], explanation: [{ step: "Step 1", text: "Started with 10 cupcakes" }, { step: "Step 2", text: "6 were eaten" }, { step: "Step 3", text: "Subtract eaten cupcakes" }], calculation: "10 − 6 = 4" },

        // Counting
        { problem: "Nina counts 4 spoons and 5 forks. How many utensils did she count?", answer: 9, options: [8, 9, 10, 7], explanation: [{ step: "Step 1", text: "Nina counted 4 spoons" }, { step: "Step 2", text: "And 5 forks" }, { step: "Step 3", text: "Add all utensils" }], calculation: "4 + 5 = 9" },
        { problem: "There are 6 ducks and 3 chickens in the farm. How many birds are there?", answer: 9, options: [8, 9, 10, 7], explanation: [{ step: "Step 1", text: "6 ducks in farm" }, { step: "Step 2", text: "3 chickens in farm" }, { step: "Step 3", text: "Count all birds" }], calculation: "6 + 3 = 9" },
        { problem: "Max sees 2 bicycles, 3 scooters, and 1 skateboard. How many things did Max see?", answer: 6, options: [5, 6, 7, 4], explanation: [{ step: "Step 1", text: "2 bicycles" }, { step: "Step 2", text: "3 scooters and 1 skateboard" }, { step: "Step 3", text: "Add all together" }], calculation: "2 + 3 + 1 = 6" },
        { problem: "There are 5 chairs in one room and 5 chairs in another. How many chairs in total?", answer: 10, options: [9, 10, 11, 8], explanation: [{ step: "Step 1", text: "First room has 5 chairs" }, { step: "Step 2", text: "Second room has 5 chairs" }, { step: "Step 3", text: "Count all chairs" }], calculation: "5 + 5 = 10" },

        // Comparing
        { problem: "Sophie has 7 beads and Mark has 3 beads. How many more beads does Sophie have?", answer: 4, options: [3, 4, 5, 2], explanation: [{ step: "Step 1", text: "Sophie has 7 beads" }, { step: "Step 2", text: "Mark has 3 beads" }, { step: "Step 3", text: "Find difference by subtracting" }], calculation: "7 − 3 = 4" },
        { problem: "One bag has 9 nuts and another has 5 nuts. What is the difference?", answer: 4, options: [3, 4, 5, 6], explanation: [{ step: "Step 1", text: "First bag has 9 nuts" }, { step: "Step 2", text: "Second bag has 5 nuts" }, { step: "Step 3", text: "Subtract to compare" }], calculation: "9 − 5 = 4" },
        { problem: "Ryan is 8 years old and his sister is 4 years old. How much older is Ryan?", answer: 4, options: [3, 4, 5, 2], explanation: [{ step: "Step 1", text: "Ryan is 8 years" }, { step: "Step 2", text: "Sister is 4 years" }, { step: "Step 3", text: "Find age difference" }], calculation: "8 − 4 = 4" },
        { problem: "One basket has 10 apples and another has 7 apples. How many more in the first basket?", answer: 3, options: [2, 3, 4, 5], explanation: [{ step: "Step 1", text: "First basket: 10 apples" }, { step: "Step 2", text: "Second basket: 7 apples" }, { step: "Step 3", text: "Find the difference" }], calculation: "10 − 7 = 3" },

        // Mixed
        { problem: "There are 5 puppies. 2 more puppies join them. How many puppies are there now?", answer: 7, options: [6, 7, 8, 5], explanation: [{ step: "Step 1", text: "Started with 5 puppies" }, { step: "Step 2", text: "2 more joined" }, { step: "Step 3", text: "Add them together" }], calculation: "5 + 2 = 7" },
        { problem: "Ella has 6 coins. She spends 1 coin. How many coins does Ella have left?", answer: 5, options: [4, 5, 6, 3], explanation: [{ step: "Step 1", text: "Ella had 6 coins" }, { step: "Step 2", text: "Spent 1 coin" }, { step: "Step 3", text: "Subtract spent coins" }], calculation: "6 − 1 = 5" },
        { problem: "There are 4 red balls and 4 blue balls. How many balls are there in all?", answer: 8, options: [7, 8, 9, 6], explanation: [{ step: "Step 1", text: "4 red balls" }, { step: "Step 2", text: "4 blue balls" }, { step: "Step 3", text: "Count all balls" }], calculation: "4 + 4 = 8" },
        { problem: "One box has 8 crayons and another has 2 crayons. How many fewer in the second box?", answer: 6, options: [5, 6, 7, 4], explanation: [{ step: "Step 1", text: "First box: 8 crayons" }, { step: "Step 2", text: "Second box: 2 crayons" }, { step: "Step 3", text: "Find how many fewer" }], calculation: "8 − 2 = 6" },
        { problem: "Noah has 3 green toys and 6 yellow toys. How many toys does Noah have?", answer: 9, options: [8, 9, 10, 7], explanation: [{ step: "Step 1", text: "Noah has 3 green toys" }, { step: "Step 2", text: "And 6 yellow toys" }, { step: "Step 3", text: "Add all toys" }], calculation: "3 + 6 = 9" }
    ];

    // ===== CREATE MODAL =====
    function sevenCreateModal() {
        const modal = document.createElement('div');
        modal.className = 'seven-main-modal active';
        modal.id = 'sevenMainModal';
        modal.innerHTML = `
            <div class="seven-container">
                <button class="seven-close-btn" id="sevenCloseBtn">✕</button>
                
                <div class="seven-header">
                    <h1 class="seven-title">Word Problems!</h1>
                    <p class="seven-subtitle">Learn to solve math word problems step by step</p>
                </div>

                <div class="seven-nav-tabs" id="sevenNavTabs">
                    <button class="seven-tab-btn active" data-tab="learn">Learn</button>
                    <button class="seven-tab-btn" data-tab="practice">Practice</button>
                    <button class="seven-tab-btn" data-tab="quiz">Quiz Time!</button>
                </div>

                <div id="sevenContentArea"></div>
            </div>

            <div class="seven-result-overlay" id="sevenResultOverlay"></div>
            <div class="seven-confetti-container" id="sevenConfettiContainer"></div>
        `;

        document.body.appendChild(modal);
        sevenAttachEvents();
        sevenShowContent(sevenState.currentTab);
    }

    // ===== ATTACH EVENTS =====
    function sevenAttachEvents() {
        document.getElementById('sevenCloseBtn').onclick = sevenCloseModal;

        document.querySelectorAll('.seven-tab-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.seven-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                sevenState.currentTab = btn.dataset.tab;
                sevenShowContent(btn.dataset.tab);
            };
        });
    }

    // ===== SHOW CONTENT =====
    function sevenShowContent(tab) {
        const contentArea = document.getElementById('sevenContentArea');

        switch (tab) {
            case 'learn':
                contentArea.innerHTML = sevenCreateLearnSection();
                break;
            case 'practice':
                contentArea.innerHTML = sevenCreatePracticeSection();
                sevenAttachPracticeEvents();
                break;
            case 'quiz':
                contentArea.innerHTML = sevenCreateQuizSection();
                sevenStartQuiz();
                break;
        }
    }

    // ===== CREATE LEARN SECTION =====
    function sevenCreateLearnSection() {
        return `
            <div class="seven-content-section active">
                <div class="seven-learn-card">
                    <div class="seven-section-title">What are Word Problems?</div>
                    
                    <div class="seven-definition-box">
                        <p class="seven-definition-text">
                            Word problems are math questions told in a story! They help us use math in real life situations, like counting toys, sharing candies, or comparing numbers.
                        </p>
                    </div>

                    <div class="seven-section-title" style="margin-top: 40px;">How to Solve Word Problems?</div>
                    
                    <div class="seven-steps-container">
                        <div class="seven-step-item">
                            <div class="seven-step-number">Step 1: Read Carefully</div>
                            <div class="seven-step-text">Read the problem slowly and understand what the story is about.</div>
                        </div>
                        
                        <div class="seven-step-item">
                            <div class="seven-step-number">Step 2: Find the Numbers</div>
                            <div class="seven-step-text">Look for the important numbers in the story.</div>
                        </div>
                        
                        <div class="seven-step-item">
                            <div class="seven-step-number">Step 3: What to Do?</div>
                            <div class="seven-step-text">Decide if we need to add, subtract, or compare numbers.</div>
                        </div>
                        
                        <div class="seven-step-item">
                            <div class="seven-step-number">Step 4: Solve It!</div>
                            <div class="seven-step-text">Do the math and find the answer.</div>
                        </div>
                        
                        <div class="seven-step-item">
                            <div class="seven-step-number">Step 5: Check Your Answer</div>
                            <div class="seven-step-text">Make sure your answer makes sense with the story.</div>
                        </div>
                    </div>

                    <div class="seven-section-title" style="margin-top: 40px;">Example Problem</div>
                    
                    <div class="seven-example-container">
                        <div class="seven-example-title">Let's Solve Together!</div>
                        
                        <div class="seven-problem-text">
                            Sarah has 5 balloons. Her friend gives her 3 more balloons. How many balloons does Sarah have now?
                        </div>

                        <div class="seven-solution-steps">
                            <div class="seven-solution-step">
                                <div class="seven-solution-step-label">Step 1: Read the Story</div>
                                <div class="seven-solution-step-text">Sarah starts with some balloons and gets more from her friend.</div>
                            </div>

                            <div class="seven-solution-step">
                                <div class="seven-solution-step-label">Step 2: Find the Numbers</div>
                                <div class="seven-solution-step-text">Sarah has 5 balloons at first. Her friend gives her 3 more balloons.</div>
                            </div>

                            <div class="seven-solution-step">
                                <div class="seven-solution-step-label">Step 3: What Operation?</div>
                                <div class="seven-solution-step-text">The word "gives" and "more" tells us to ADD the numbers together.</div>
                            </div>

                            <div class="seven-solution-step">
                                <div class="seven-solution-step-label">Step 4: Do the Math</div>
                                <div class="seven-solution-step-text">We add Sarah's balloons with the new balloons she got.</div>
                                <div class="seven-calculation-box">
                                    <div class="seven-calculation-text">5 + 3 = 8</div>
                                </div>
                            </div>

                            <div class="seven-final-answer">
                                <div class="seven-final-answer-text">Sarah has 8 balloons now!</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // ===== CREATE PRACTICE SECTION =====
    function sevenCreatePracticeSection() {
        return `
            <div class="seven-content-section active">
                <div class="seven-practice-container">
                    <div class="seven-section-title">Practice Word Problems</div>
                    
                    <div class="seven-category-selector" id="sevenCategorySelector">
                        <button class="seven-category-btn active" data-category="addition">Addition</button>
                        <button class="seven-category-btn" data-category="subtraction">Subtraction</button>
                        <button class="seven-category-btn" data-category="counting">Counting</button>
                        <button class="seven-category-btn" data-category="comparing">Comparing</button>
                    </div>

                    <div id="sevenPracticeQuestions"></div>
                </div>
            </div>
        `;
    }

    // ===== ATTACH PRACTICE EVENTS =====
    function sevenAttachPracticeEvents() {
        document.querySelectorAll('.seven-category-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelectorAll('.seven-category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                sevenState.currentCategory = btn.dataset.category;
                sevenState.currentPracticeIndex = 0;
                sevenRenderPracticeQuestions();
            };
        });

        sevenRenderPracticeQuestions();
    }

    // ===== RENDER PRACTICE QUESTIONS =====
    function sevenRenderPracticeQuestions() {
        const container = document.getElementById('sevenPracticeQuestions');
        const questions = sevenPracticeQuestions[sevenState.currentCategory];

        let questionsHTML = questions.map((q, index) => {
            const questionId = `${sevenState.currentCategory}-${index}`;
            const isAnswered = sevenState.practiceAnswered[questionId];

            return `
                <div class="seven-practice-question-card" data-index="${index}">
                    <div class="seven-practice-question-number">Question ${index + 1} of ${questions.length}</div>
                    
                    <div class="seven-practice-problem-text">${q.problem}</div>

                    <div class="seven-practice-input-container">
                        <span class="seven-practice-input-label">Your Answer:</span>
                        <input type="number" class="seven-practice-answer-input" 
                               id="sevenPracticeInput${index}" 
                               data-answer="${q.answer}" 
                               ${isAnswered ? 'disabled' : ''}
                               min="0" max="100" />
                    </div>

                    <button class="seven-practice-check-btn" 
                            id="sevenCheckBtn${index}"
                            data-index="${index}"
                            ${isAnswered ? 'disabled' : ''}>
                        Check Answer
                    </button>

                    <div class="seven-practice-feedback" id="sevenFeedback${index}"></div>

                    <div class="seven-practice-explanation" id="sevenExplanation${index}">
                        <div class="seven-practice-explanation-title">How to Solve:</div>
                        ${q.explanation.map(step => `
                            <div class="seven-solution-step">
                                <div class="seven-solution-step-label">${step.step}</div>
                                <div class="seven-solution-step-text">${step.text}</div>
                            </div>
                        `).join('')}
                        <div class="seven-calculation-box">
                            <div class="seven-calculation-text">${q.calculation}</div>
                        </div>
                        <div class="seven-final-answer">
                            <div class="seven-final-answer-text">${q.finalAnswer}</div>
                        </div>
                    </div>

                    ${index < questions.length - 1 ? `
                        <button class="seven-practice-next-btn" 
                                id="sevenNextBtn${index}"
                                data-index="${index}">
                            Next Question
                        </button>
                    ` : ''}
                </div>
            `;
        }).join('');

        container.innerHTML = questionsHTML;

        // Attach check button events
        questions.forEach((q, index) => {
            const checkBtn = document.getElementById(`sevenCheckBtn${index}`);
            if (checkBtn) {
                checkBtn.onclick = () => sevenCheckPracticeAnswer(index, q);
            }

            const nextBtn = document.getElementById(`sevenNextBtn${index}`);
            if (nextBtn) {
                nextBtn.onclick = () => {
                    const nextCard = document.querySelector(`[data-index="${index + 1}"]`);
                    if (nextCard) {
                        nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                };
            }
        });
    }

    // ===== CHECK PRACTICE ANSWER =====
    function sevenCheckPracticeAnswer(index, question) {
        const input = document.getElementById(`sevenPracticeInput${index}`);
        const feedback = document.getElementById(`sevenFeedback${index}`);
        const explanation = document.getElementById(`sevenExplanation${index}`);
        const checkBtn = document.getElementById(`sevenCheckBtn${index}`);
        const nextBtn = document.getElementById(`sevenNextBtn${index}`);

        const userAnswer = parseInt(input.value);

        if (isNaN(userAnswer)) {
            alert('Please enter an answer!');
            return;
        }

        input.disabled = true;
        checkBtn.disabled = true;

        const questionId = `${sevenState.currentCategory}-${index}`;
        sevenState.practiceAnswered[questionId] = true;

        if (userAnswer === question.answer) {
            feedback.className = 'seven-practice-feedback correct';
            feedback.textContent = 'Excellent! That\'s the correct answer!';
            sevenState.totalScore += 1;
        } else {
            feedback.className = 'seven-practice-feedback wrong';
            feedback.textContent = `Not quite! The correct answer is ${question.answer}`;
        }

        explanation.classList.add('show');
        if (nextBtn) {
            nextBtn.classList.add('show');
        }

        sevenUpdateGameScore();
    }

    // ===== CREATE QUIZ SECTION =====
    function sevenCreateQuizSection() {
        return `
            <div class="seven-content-section active">
                <div class="seven-quiz-container" id="sevenQuizContainer"></div>
            </div>
        `;
    }

    // ===== START QUIZ =====
    function sevenStartQuiz() {
        // Shuffle and select 10 unique random questions
        const shuffled = [...sevenQuizQuestionsPool].sort(() => Math.random() - 0.5);
        sevenState.quizQuestions = shuffled.slice(0, 10);
        sevenState.currentQuizIndex = 0;
        sevenState.quizScore = 0;
        sevenState.correctAnswers = 0;
        sevenState.hintUsed = false;

        sevenShowQuizQuestion();
    }

    // ===== SHOW QUIZ QUESTION =====
    function sevenShowQuizQuestion() {
        const container = document.getElementById('sevenQuizContainer');
        const question = sevenState.quizQuestions[sevenState.currentQuizIndex];

        // Shuffle options for this question
        const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);

        const optionsHTML = shuffledOptions.map(opt => `
            <button class="seven-quiz-option-btn" data-answer="${opt}">${opt}</button>
        `).join('');

        container.innerHTML = `
            <div class="seven-quiz-header">
                <div class="seven-quiz-progress">
                    <div class="seven-quiz-question-counter">Question ${sevenState.currentQuizIndex + 1} / 10</div>
                    <div class="seven-quiz-score-display">Score: ${sevenState.quizScore}</div>
                    <button class="seven-quiz-hint-btn" id="sevenHintBtn" ${sevenState.hintUsed ? 'disabled' : ''}>
                        50:50 Hint ${sevenState.hintUsed ? '(Used)' : ''}
                    </button>
                </div>
            </div>

            <div class="seven-quiz-question-card">
                <div class="seven-quiz-problem-text">${question.problem}</div>
                
                <div class="seven-quiz-options-container" id="sevenQuizOptions">
                    ${optionsHTML}
                </div>

                <div class="seven-quiz-explanation-box" id="sevenQuizExplanation">
                    <div class="seven-quiz-explanation-title">Solution:</div>
                    ${question.explanation.map(step => `
                        <div class="seven-solution-step">
                            <div class="seven-solution-step-label">${step.step}</div>
                            <div class="seven-solution-step-text">${step.text}</div>
                        </div>
                    `).join('')}
                    <div class="seven-calculation-box">
                        <div class="seven-calculation-text">${question.calculation}</div>
                    </div>
                    <div class="seven-final-answer">
                        <div class="seven-final-answer-text">Answer: ${question.answer}</div>
                    </div>
                </div>
            </div>
        `;

        sevenAttachQuizAnswerEvents(question);
    }

    // ===== ATTACH QUIZ ANSWER EVENTS =====
    function sevenAttachQuizAnswerEvents(question) {
        const hintBtn = document.getElementById('sevenHintBtn');
        if (hintBtn) {
            hintBtn.onclick = () => sevenUseHint(question);
        }

        document.querySelectorAll('.seven-quiz-option-btn').forEach(btn => {
            btn.onclick = () => {
                const userAnswer = parseInt(btn.dataset.answer);
                sevenCheckQuizAnswer(userAnswer, question, btn);
            };
        });
    }

    // ===== USE HINT =====
    function sevenUseHint(question) {
        sevenState.hintUsed = true;

        const wrongOptions = question.options.filter(opt => opt !== question.answer);
        const toRemove = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);

        document.querySelectorAll('.seven-quiz-option-btn').forEach(btn => {
            const answer = parseInt(btn.dataset.answer);
            if (toRemove.includes(answer)) {
                btn.classList.add('hidden');
            }
        });

        document.getElementById('sevenHintBtn').disabled = true;
        document.getElementById('sevenHintBtn').textContent = '50:50 Hint (Used)';
    }

    // ===== CHECK QUIZ ANSWER =====
    function sevenCheckQuizAnswer(userAnswer, question, selectedBtn) {
        const allBtns = document.querySelectorAll('.seven-quiz-option-btn');
        const explanation = document.getElementById('sevenQuizExplanation');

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
            sevenState.quizScore += 1;
            sevenState.correctAnswers += 1;
            sevenState.totalScore += 1;
        }

        explanation.classList.add('show');

        setTimeout(() => {
            sevenState.currentQuizIndex++;
            if (sevenState.currentQuizIndex < 10) {
                sevenShowQuizQuestion();
            } else {
                sevenShowQuizResults();
            }
        }, 3000);
    }

    // ===== SHOW QUIZ RESULTS =====
    function sevenShowQuizResults() {
        const percentage = (sevenState.correctAnswers / 10) * 100;
        let stars = 0;
        if (percentage >= 80) stars = 3;
        else if (percentage >= 50) stars = 2;
        else if (percentage >= 30) stars = 1;

        let encouragement = '';
        if (percentage >= 90) {
            encouragement = 'Outstanding! You are a math superstar! Keep shining bright!';
        } else if (percentage >= 70) {
            encouragement = 'Excellent work! You\'re getting really good at word problems!';
        } else if (percentage >= 50) {
            encouragement = 'Good job! You\'re learning well. Keep practicing!';
        } else if (percentage >= 30) {
            encouragement = 'Nice try! Every problem you solve makes you smarter!';
        } else {
            encouragement = 'Great effort! Remember, practice makes perfect. Try again!';
        }

        const overlay = document.getElementById('sevenResultOverlay');
        overlay.innerHTML = `
            <div class="seven-result-card">
                <div class="seven-result-title">Quiz Complete!</div>
                
                <div class="seven-stars-container">
                    <div class="seven-star ${stars >= 1 ? 'filled' : ''}">⭐</div>
                    <div class="seven-star ${stars >= 2 ? 'filled' : ''}">⭐</div>
                    <div class="seven-star ${stars >= 3 ? 'filled' : ''}">⭐</div>
                </div>

                <div class="seven-result-stats">
                    <div class="seven-stat-item">Correct Answers: ${sevenState.correctAnswers} out of 10</div>
                    <div class="seven-stat-item">Your Score: ${sevenState.quizScore} points</div>
                    <div class="seven-stat-item">Percentage: ${percentage.toFixed(0)}%</div>
                </div>

                <div class="seven-encouragement-box">
                    <div class="seven-encouragement-text">${encouragement}</div>
                </div>

                <button class="seven-play-again-btn" id="sevenPlayAgainBtn">Try Another Quiz!</button>
            </div>
        `;

        overlay.classList.add('active');
        sevenShowConfetti();
        sevenUpdateGameScore();

        document.getElementById('sevenPlayAgainBtn').onclick = () => {
            overlay.classList.remove('active');
            sevenState.hintUsed = false;
            sevenStartQuiz();
        };

        setTimeout(() => {
            document.querySelectorAll('.seven-star.filled').forEach((star, index) => {
                setTimeout(() => {
                    star.style.animation = 'sevenStarPop 0.6s ease-out';
                }, index * 300);
            });
        }, 400);
    }

    // ===== SHOW CONFETTI =====
    function sevenShowConfetti() {
        const container = document.getElementById('sevenConfettiContainer');
        container.classList.add('active');

        const colors = ['#ffd700', '#ff6b6b', '#4834d4', '#00d2d3', '#a8e6cf', '#ff6ec7', '#ffa500', '#f093fb', '#4facfe'];

        for (let i = 0; i < 120; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'seven-confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 3000);
            }, i * 25);
        }

        setTimeout(() => {
            container.classList.remove('active');
        }, 4000);
    }

    // ===== UPDATE GAME SCORE =====
    function sevenUpdateGameScore() {
        const maxScore = 25;
        const currentScore = Math.min(sevenState.totalScore, maxScore);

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
        localStorage.setItem('sevenWordProblemsProgress', JSON.stringify({ score: currentScore }));
        saveProgress();
        renderLevels();
    }

    // ===== CLOSE MODAL =====
    function sevenCloseModal() {
        const modal = document.getElementById('sevenMainModal');
        if (modal) {
            modal.remove();
        }
    }

    // ===== INITIALIZE =====
    sevenCreateModal();
}

// Export function to global scope
window.sevenLaunchWordProblems = sevenLaunchWordProblems;