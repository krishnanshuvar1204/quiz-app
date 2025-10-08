// --- Quiz Builder Application ---
// Firebase Integration
const db = window.db;
const { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } = window.firebaseFirestore || {};

// Data Management
let quizzes = [];
let currentQuiz = null;
let currentView = 'home';
let currentQuestionIndex = 0;
let userScore = 0;
let userAnswers = [];
let isEditMode = false;
let currentUserId = 'user_' + Date.now(); // Simple user ID for demo

// Check if Firebase is available
const isFirebaseAvailable = window.firebaseApp && window.db;

// Initialize data (Firebase or localStorage)
async function initializeData() {
    if (isFirebaseAvailable) {
        try {
            await loadQuizzesFromFirebase();
            if (quizzes.length === 0) {
                // Add demo quiz if no quizzes exist
                await saveQuizToFirebase({
                    title: 'General Knowledge Quiz',
                    questions: [
                        {
                            question: 'What is the capital of France?',
                            a: 'London',
                            b: 'Berlin',
                            c: 'Paris',
                            d: 'Madrid',
                            correct: 'c'
                        },
                        {
                            question: 'Which planet is known as the Red Planet?',
                            a: 'Venus',
                            b: 'Mars',
                            c: 'Jupiter',
                            d: 'Saturn',
                            correct: 'b'
                        },
                        {
                            question: 'What is 2 + 2 × 3?',
                            a: '8',
                            b: '12',
                            c: '10',
                            d: '6',
                            correct: 'a'
                        },
                        {
                            question: 'Who painted the Mona Lisa?',
                            a: 'Vincent van Gogh',
                            b: 'Pablo Picasso',
                            c: 'Leonardo da Vinci',
                            d: 'Michelangelo',
                            correct: 'c'
                        }
                    ],
                    createdBy: currentUserId
                });
                await loadQuizzesFromFirebase(); // Reload to show demo quiz
            }
            console.log('Firebase data loaded successfully');
        } catch (error) {
            console.error('Firebase failed, using localStorage fallback:', error);
            loadFromLocalStorage();
        }
    } else {
        console.log('Firebase not available, using localStorage');
        loadFromLocalStorage();
    }
}

// localStorage fallback functions
function loadFromLocalStorage() {
    quizzes = JSON.parse(localStorage.getItem('quizzes')) || [];

    if (quizzes.length === 0) {
        quizzes = [
            {
                id: 'demo-quiz-1',
                title: 'General Knowledge Quiz',
                questions: [
                    {
                        question: 'What is the capital of France?',
                        a: 'London',
                        b: 'Berlin',
                        c: 'Paris',
                        d: 'Madrid',
                        correct: 'c'
                    },
                    {
                        question: 'Which planet is known as the Red Planet?',
                        a: 'Venus',
                        b: 'Mars',
                        c: 'Jupiter',
                        d: 'Saturn',
                        correct: 'b'
                    },
                    {
                        question: 'What is 2 + 2 × 3?',
                        a: '8',
                        b: '12',
                        c: '10',
                        d: '6',
                        correct: 'a'
                    },
                    {
                        question: 'Who painted the Mona Lisa?',
                        a: 'Vincent van Gogh',
                        b: 'Pablo Picasso',
                        c: 'Leonardo da Vinci',
                        d: 'Michelangelo',
                        correct: 'c'
                    }
                ]
            }
        ];
        localStorage.setItem('quizzes', JSON.stringify(quizzes));
    }
}

function saveToLocalStorage() {
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
}

// Firebase Functions
async function saveQuizToFirebase(quizData) {
    if (!isFirebaseAvailable) {
        // Fallback to localStorage
        const localId = Date.now().toString();
        quizData.id = localId;
        quizData.createdAt = new Date();
        quizData.updatedAt = new Date();
        quizzes.push(quizData);
        saveToLocalStorage();
        return localId;
    }

    try {
        const docRef = await addDoc(collection(db, 'quizzes'), {
            ...quizData,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error saving quiz to Firebase:', error);
        // Fallback to localStorage
        const localId = Date.now().toString();
        quizData.id = localId;
        quizData.createdAt = new Date();
        quizData.updatedAt = new Date();
        quizzes.push(quizData);
        saveToLocalStorage();
        return localId;
    }
}

async function updateQuizInFirebase(quizId, quizData) {
    if (!isFirebaseAvailable) {
        // Fallback to localStorage
        const index = quizzes.findIndex(q => q.id === quizId);
        if (index !== -1) {
            quizzes[index] = { ...quizzes[index], ...quizData, updatedAt: new Date() };
            saveToLocalStorage();
        }
        return;
    }

    try {
        const quizRef = doc(db, 'quizzes', quizId);
        await updateDoc(quizRef, {
            ...quizData,
            updatedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Error updating quiz in Firebase:', error);
        // Fallback to localStorage
        const index = quizzes.findIndex(q => q.id === quizId);
        if (index !== -1) {
            quizzes[index] = { ...quizzes[index], ...quizData, updatedAt: new Date() };
            saveToLocalStorage();
        }
    }
}

async function deleteQuizFromFirebase(quizId) {
    if (!isFirebaseAvailable) {
        // Fallback to localStorage
        quizzes = quizzes.filter(q => q.id !== quizId);
        saveToLocalStorage();
        return;
    }

    try {
        await deleteDoc(doc(db, 'quizzes', quizId));
    } catch (error) {
        console.error('Error deleting quiz from Firebase:', error);
        // Fallback to localStorage
        quizzes = quizzes.filter(q => q.id !== quizId);
        saveToLocalStorage();
    }
}

async function loadQuizzesFromFirebase() {
    if (!isFirebaseAvailable) {
        // Fallback to localStorage
        loadFromLocalStorage();
        return;
    }

    try {
        const q = query(collection(db, 'quizzes'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        quizzes = [];
        querySnapshot.forEach((doc) => {
            quizzes.push({
                id: doc.id,
                ...doc.data(),
                // Convert Firestore timestamp to Date
                createdAt: doc.data().createdAt?.toDate() || new Date(),
                updatedAt: doc.data().updatedAt?.toDate() || new Date()
            });
        });
    } catch (error) {
        console.error('Error loading quizzes from Firebase:', error);
        // Fallback to localStorage
        loadFromLocalStorage();
    }
}

async function saveQuizAttempt(quizId, score, totalQuestions, answers) {
    if (!isFirebaseAvailable) {
        // Skip saving attempts locally for now
        return;
    }

    try {
        await addDoc(collection(db, 'quizAttempts'), {
            quizId: quizId,
            userId: currentUserId,
            score: score,
            totalQuestions: totalQuestions,
            percentage: Math.round((score / totalQuestions) * 100),
            answers: answers,
            completedAt: serverTimestamp()
        });
    } catch (error) {
        console.error('Error saving quiz attempt:', error);
        // Silently fail for attempts - not critical
    }
}

// Home View Elements
const createQuizBtn = document.getElementById('createQuizBtn');
const quizList = document.getElementById('quizList');
const emptyState = document.getElementById('emptyState');

// Create/Edit View Elements
const backToHomeBtn = document.getElementById('backToHomeBtn');
const createTitle = document.getElementById('createTitle');
const quizTitle = document.getElementById('quizTitle');
const questionsContainer = document.getElementById('questionsContainer');
const addQuestionBtn = document.getElementById('addQuestionBtn');
const saveQuizBtn = document.getElementById('saveQuizBtn');
const cancelQuizBtn = document.getElementById('cancelQuizBtn');

// Play View Elements
const backToHomeFromPlay = document.getElementById('backToHomeFromPlay');
const playQuizTitle = document.getElementById('playQuizTitle');
const questionProgress = document.getElementById('questionProgress');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressFill = document.getElementById('progressFill');
const questionContainer = document.getElementById('questionContainer');
const submitAnswerBtn = document.getElementById('submitAnswerBtn');

// Results View Elements
const finalScore = document.getElementById('finalScore');
const scoreMessage = document.getElementById('scoreMessage');
const reviewContainer = document.getElementById('reviewContainer');
const reviewQuestions = document.getElementById('reviewQuestions');
const playAgainBtn = document.getElementById('playAgainBtn');
const backToHomeFromResults = document.getElementById('backToHomeFromResults');

// Modal Elements
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');

// --- View Management ---
function showView(view) {
    currentView = view;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(view + 'View').classList.add('active');
}

// --- Home View Functions ---
function renderQuizList() {
    if (quizzes.length === 0) {
        quizList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    quizList.innerHTML = quizzes.map(quiz => `
        <div class="quiz-card" data-id="${quiz.id}">
            <div class="quiz-card-actions">
                <button class="edit-btn" data-id="${quiz.id}">✏️</button>
                <button class="delete-btn" data-id="${quiz.id}">🗑️</button>
            </div>
            <h3>${quiz.title}</h3>
            <p>${quiz.questions.length} questions</p>
        </div>
    `).join('');

    // Add click handlers to quiz cards
    document.querySelectorAll('.quiz-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.matches('.quiz-card-actions button')) {
                playQuiz(card.dataset.id);
            }
        });
    });

    // Add event delegation for edit and delete buttons
    document.addEventListener('click', function(e) {
        if (e.target.matches('.edit-btn')) {
            const quizId = e.target.getAttribute('data-id');
            editQuiz(quizId);
        } else if (e.target.matches('.delete-btn')) {
            const quizId = e.target.getAttribute('data-id');
            confirmDeleteQuiz(quizId);
        }
    });
}

// --- Create/Edit Quiz Functions ---
function startNewQuiz() {
    isEditMode = false;
    currentQuiz = {
        id: Date.now().toString(),
        title: '',
        questions: []
    };
    quizTitle.value = '';
    questionsContainer.innerHTML = '';
    createTitle.textContent = 'Create New Quiz';
    showView('create');
}

function editQuiz(id) {
    isEditMode = true;
    currentQuiz = quizzes.find(q => q.id === id);
    quizTitle.value = currentQuiz.title;
    createTitle.textContent = 'Edit Quiz';
    renderQuestions();
    showView('create');
}

function renderQuestions() {
    questionsContainer.innerHTML = currentQuiz.questions.map((q, index) => `
        <div class="question-editor">
            <button class="delete-question-btn" onclick="deleteQuestion(${index})">×</button>
            <div class="form-group">
                <label>Question ${index + 1}</label>
                <input type="text" class="question-text" value="${q.question}" placeholder="Enter your question..." />
            </div>
            <div class="form-group">
                <label>Options</label>
                ${['a', 'b', 'c', 'd'].map((option, i) => `
                    <div class="option-input">
                        <input type="radio" name="correct-${index}" value="${option}" ${q.correct === option ? 'checked' : ''} />
                        <input type="text" class="option-text" data-option="${option}" value="${q[option] || ''}" placeholder="Option ${option.toUpperCase()}" />
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function addQuestion() {
    currentQuiz.questions.push({
        question: '',
        a: '',
        b: '',
        c: '',
        d: '',
        correct: 'a'
    });
    renderQuestions();
}

function deleteQuestion(index) {
    currentQuiz.questions.splice(index, 1);
    renderQuestions();
}

function saveQuiz() {
    const title = quizTitle.value.trim();
    if (!title) {
        alert('Please enter a quiz title.');
        return;
    }

    // Collect questions data
    const questions = [];
    document.querySelectorAll('.question-editor').forEach(editor => {
        const questionText = editor.querySelector('.question-text').value.trim();
        const options = {};
        let correctAnswer = 'a';

        editor.querySelectorAll('.option-input').forEach(input => {
            const option = input.querySelector('input[type="radio"]').value;
            const text = input.querySelector('.option-text').value.trim();
            options[option] = text;

            if (input.querySelector('input[type="radio"]').checked) {
                correctAnswer = option;
            }
        });

        if (questionText && options.a && options.b && options.c && options.d) {
            questions.push({
                question: questionText,
                a: options.a,
                b: options.b,
                c: options.c,
                d: options.d,
                correct: correctAnswer
            });
        }
    });

    if (questions.length === 0) {
        alert('Please add at least one question.');
        return;
    }

    currentQuiz.title = title;
    currentQuiz.questions = questions;

    if (isEditMode) {
        // Update existing quiz
        updateQuizInFirebase(currentQuiz.id, {
            title: currentQuiz.title,
            questions: currentQuiz.questions
        }).then(() => {
            showView('home');
            initializeData().then(() => renderQuizList());
        }).catch(error => {
            console.error('Error updating quiz:', error);
            alert('Error updating quiz. Please try again.');
        });
    } else {
        // Create new quiz
        const newQuizData = {
            title: currentQuiz.title,
            questions: currentQuiz.questions,
            createdBy: currentUserId
        };

        saveQuizToFirebase(newQuizData).then(() => {
            showView('home');
            initializeData().then(() => renderQuizList());
        }).catch(error => {
            console.error('Error saving quiz:', error);
            alert('Error saving quiz. Please try again.');
        });
    }
}

// --- Play Quiz Functions ---
function playQuiz(id) {
    currentQuiz = quizzes.find(q => q.id === id);
    currentQuestionIndex = 0;
    userScore = 0;
    userAnswers = [];

    playQuizTitle.textContent = currentQuiz.title;
    questionProgress.textContent = `Question 1 of ${currentQuiz.questions.length}`;
    scoreDisplay.textContent = `Score: 0`;
    progressFill.style.width = '0%';

    showQuestion();
    showView('play');
}

function showQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];
    questionContainer.innerHTML = `
        <h3>${question.question}</h3>
        ${['a', 'b', 'c', 'd'].map(option => `
            <div class="option" data-option="${option}">
                ${option.toUpperCase()}. ${question[option]}
            </div>
        `).join('')}
    `;

    // Add click handlers to options
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
}

function submitAnswer() {
    const selectedOption = document.querySelector('.option.selected');
    if (!selectedOption) {
        alert('Please select an answer.');
        return;
    }

    const question = currentQuiz.questions[currentQuestionIndex];
    const isCorrect = selectedOption.dataset.option === question.correct;

    if (isCorrect) userScore++;

    // Mark answer visually
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
        if (opt.dataset.option === question.correct) {
            opt.classList.add('correct');
        } else if (opt.dataset.option === selectedOption.dataset.option) {
            opt.classList.add('incorrect');
        }
    });

    // Disable further selections for this question
    submitAnswerBtn.textContent = 'Next Question';
    submitAnswerBtn.onclick = nextQuestion;
}

function nextQuestion() {
    currentQuestionIndex++;
    const progress = (currentQuestionIndex / currentQuiz.questions.length) * 100;
    progressFill.style.width = progress + '%';
    scoreDisplay.textContent = `Score: ${userScore}`;

    if (currentQuestionIndex < currentQuiz.questions.length) {
        questionProgress.textContent = `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;
        submitAnswerBtn.textContent = 'Submit Answer';
        submitAnswerBtn.onclick = function() { submitAnswer(); };
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const totalQuestions = currentQuiz.questions.length;
    const percentage = Math.round((userScore / totalQuestions) * 100);

    finalScore.textContent = `${userScore}/${totalQuestions}`;
    scoreMessage.textContent = getScoreMessage(percentage);

    reviewQuestions.innerHTML = currentQuiz.questions.map((q, index) => `
        <div class="review-question">
            <h4>${q.question}</h4>
            <p><strong>Your answer:</strong> ${q[userAnswers[index] || 'a']} ${userAnswers[index] === q.correct ? '✓' : '✗'}</p>
            ${userAnswers[index] !== q.correct ? `<p><strong>Correct answer:</strong> ${q[q.correct]}</p>` : ''}
        </div>
    `).join('');

    // Save quiz attempt to Firebase
    saveQuizAttempt(currentQuiz.id, userScore, totalQuestions, userAnswers);

    showView('results');
}

function getScoreMessage(percentage) {
    if (percentage >= 90) return 'Excellent! 🎉';
    if (percentage >= 80) return 'Great job! 🌟';
    if (percentage >= 70) return 'Good work! 👏';
    if (percentage >= 60) return 'Not bad! Keep practicing 💪';
    return 'Keep studying and try again! 📚';
}

// --- Results View Functions ---
function playAgain() {
    playQuiz(currentQuiz.id);
}

function backToHome() {
    showView('home');
    loadQuizzesFromFirebase()
        .then(() => renderQuizList())
        .catch(error => {
            console.error('Error loading quizzes:', error);
            alert('Error loading quizzes. Please refresh the page.');
        });
}

// --- Delete Quiz Functions ---
function confirmDeleteQuiz(id) {
    currentQuiz = quizzes.find(q => q.id === id);
    deleteModal.classList.add('active');
}

function deleteQuiz() {
    deleteQuizFromFirebase(currentQuiz.id)
        .then(() => {
            deleteModal.classList.remove('active');
            initializeData().then(() => renderQuizList());
        })
        .catch(error => {
            console.error('Error deleting quiz:', error);
            alert('Error deleting quiz. Please try again.');
        });
}

function backToHome() {
    showView('home');
    initializeData()
        .then(() => renderQuizList())
        .catch(error => {
            console.error('Error loading quizzes:', error);
            alert('Error loading quizzes. Please refresh the page.');
        });
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize data first
    await initializeData();

    // Home View
    createQuizBtn.addEventListener('click', startNewQuiz);

    // Create/Edit View
    backToHomeBtn.addEventListener('click', backToHome);
    addQuestionBtn.addEventListener('click', addQuestion);
    saveQuizBtn.addEventListener('click', saveQuiz);
    cancelQuizBtn.addEventListener('click', backToHome);

    // Play View
    backToHomeFromPlay.addEventListener('click', backToHome);
    submitAnswerBtn.addEventListener('click', function() {
        if (submitAnswerBtn.textContent === 'Submit Answer') {
            submitAnswer();
        }
    });

    // Results View
    playAgainBtn.addEventListener('click', playAgain);
    backToHomeFromResults.addEventListener('click', backToHome);

    // Modal
    confirmDeleteBtn.addEventListener('click', deleteQuiz);
    cancelDeleteBtn.addEventListener('click', () => deleteModal.classList.remove('active'));

    // Initial render
    renderQuizList();
});

// --- Global Functions (called from HTML onclick) ---
function editQuiz(id) {
    isEditMode = true;
    currentQuiz = quizzes.find(q => q.id === id);
    quizTitle.value = currentQuiz.title;
    createTitle.textContent = 'Edit Quiz';
    renderQuestions();
    showView('create');
}

function confirmDeleteQuiz(id) {
    currentQuiz = quizzes.find(q => q.id === id);
    deleteModal.classList.add('active');
}
