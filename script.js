// Quiz Game State
let currentQuestionIndex = 0;
let score = 0;
let playerName = '';
let userAnswers = [];
let questions = [];

// Utility: Fisher–Yates shuffle (in place)
function shuffleInPlace(array) {
    for (let i = array.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}

// Pakistan Quiz Questions for 7-10 year olds (LEGACY - 1% chance to appear)
const legacyQuizQuestions = [
    {
        question: "What is the capital city of Pakistan?",
        options: ["Lahore", "Islamabad", "Karachi", "Peshawar"],
        correct: 1,
        explanation: "Islamabad is the capital city of Pakistan. It was built in the 1960s to be the new capital."
    },
    {
        question: "What colors are on Pakistan's flag?",
        options: ["Red and White", "Green and White", "Blue and White", "Red and Green"],
        correct: 1,
        explanation: "Pakistan's flag has green and white colors with a crescent moon and star."
    },
    {
        question: "Which mountain is the highest in Pakistan?",
        options: ["Mount Everest", "K2", "Nanga Parbat", "Broad Peak"],
        correct: 1,
        explanation: "K2 is the highest mountain in Pakistan and the second highest in the world!"
    },
    {
        question: "What is Pakistan's national flower?",
        options: ["Rose", "Jasmine", "Tulip", "Sunflower"],
        correct: 1,
        explanation: "Jasmine is Pakistan's national flower. It's white and very fragrant!"
    },
    {
        question: "Which river is known as the lifeline of Pakistan?",
        options: ["Indus River", "Ravi River", "Sutlej River", "Chenab River"],
        correct: 0,
        explanation: "The Indus River is called the lifeline of Pakistan because it provides water for farming and drinking."
    },
    {
        question: "What is Pakistan's national animal?",
        options: ["Snow Leopard", "Markhor", "Lion", "Tiger"],
        correct: 1,
        explanation: "The Markhor is Pakistan's national animal. It's a type of wild goat with curly horns!"
    },
    {
        question: "Which famous building is in Lahore?",
        options: ["Badshahi Mosque", "Faisal Mosque", "Shah Jahan Mosque", "Wazir Khan Mosque"],
        correct: 0,
        explanation: "The Badshahi Mosque in Lahore is one of the largest mosques in the world!"
    },
    {
        question: "What is Pakistan's national language?",
        options: ["English", "Arabic", "Urdu", "Punjabi"],
        correct: 2,
        explanation: "Urdu is Pakistan's national language, though many people also speak English and other languages."
    },
    {
        question: "Which fruit is Pakistan famous for?",
        options: ["Mango", "Apple", "Orange", "Banana"],
        correct: 0,
        explanation: "Pakistan is famous for its delicious mangoes! They're called the 'King of Fruits'."
    },
    {
        question: "What year did Pakistan become independent?",
        options: ["1945", "1947", "1949", "1951"],
        correct: 1,
        explanation: "Pakistan became independent on August 14, 1947, from British rule."
    },
    {
        question: "Which city is known as the 'City of Gardens'?",
        options: ["Islamabad", "Lahore", "Karachi", "Peshawar"],
        correct: 1,
        explanation: "Lahore is called the 'City of Gardens' because it has many beautiful parks and gardens."
    },
    {
        question: "What is Pakistan's national bird?",
        options: ["Eagle", "Hawk", "Chukar Partridge", "Peacock"],
        correct: 2,
        explanation: "The Chukar Partridge is Pakistan's national bird. It's a beautiful bird that lives in the mountains."
    },
    {
        question: "Which sea is to the south of Pakistan?",
        options: ["Arabian Sea", "Indian Ocean", "Red Sea", "Mediterranean Sea"],
        correct: 0,
        explanation: "The Arabian Sea is to the south of Pakistan. Karachi is a major port city on this sea."
    },
    {
        question: "What is the traditional dress for men in Pakistan?",
        options: ["Shalwar Kameez", "Sari", "Dhoti", "Kurta"],
        correct: 0,
        explanation: "Shalwar Kameez is the traditional dress for men in Pakistan. It's comfortable and elegant."
    },
    {
        question: "Which famous poet is from Pakistan?",
        options: ["Allama Iqbal", "Mirza Ghalib", "Faiz Ahmed Faiz", "All of these"],
        correct: 3,
        explanation: "All of these famous poets are from Pakistan! They wrote beautiful poetry in Urdu."
    }
];

// New Easy question bank (default for Easy)
const easyQuizQuestions = [
    {
        question: "What is the national sport of Pakistan?",
        options: ["Cricket", "Field Hockey", "Football", "Kabaddi"],
        correct: 1,
        explanation: "Field Hockey is the national sport of Pakistan, and Pakistan has won multiple world titles in it."
    },
    {
        question: "What is the currency of Pakistan?",
        options: ["Pakistani Rupee", "Pakistani Dinar", "Pakistani Dollar", "Pakistani Pound"],
        correct: 0,
        explanation: "The currency of Pakistan is the Pakistani Rupee (PKR)."
    },
    {
        question: "Which is the largest city of Pakistan by population?",
        options: ["Lahore", "Karachi", "Islamabad", "Faisalabad"],
        correct: 1,
        explanation: "Karachi is the largest city of Pakistan and a major port on the Arabian Sea."
    },
    {
        question: "Who is known as the founder of Pakistan?",
        options: ["Allama Iqbal", "Liaquat Ali Khan", "Muhammad Ali Jinnah", "Ayub Khan"],
        correct: 2,
        explanation: "Quaid-e-Azam Muhammad Ali Jinnah is known as the founder of Pakistan."
    },
    {
        question: "Pakistan celebrates Independence Day on which date?",
        options: ["26 January", "14 August", "23 March", "1 May"],
        correct: 1,
        explanation: "Pakistan celebrates Independence Day every year on 14 August."
    },
    {
        question: "What is Pakistan's national fruit?",
        options: ["Banana", "Mango", "Apple", "Guava"],
        correct: 1,
        explanation: "Mango is Pakistan’s national fruit and is often called the King of Fruits."
    },
    {
        question: "What is the national drink of Pakistan?",
        options: ["Sugarcane juice", "Milk tea", "Lassi", "Orange juice"],
        correct: 0,
        explanation: "Sugarcane juice is considered Pakistan’s national drink."
    },
    {
        question: "Which monument in Islamabad is shaped like a blooming flower?",
        options: ["Minar-e-Pakistan", "Pakistan Monument", "Quaid's Mausoleum", "Badshahi Mosque"],
        correct: 1,
        explanation: "The Pakistan Monument in Islamabad is shaped like a blooming flower representing the provinces."
    },
    {
        question: "Faisal Mosque is located in which city?",
        options: ["Karachi", "Islamabad", "Lahore", "Peshawar"],
        correct: 1,
        explanation: "Faisal Mosque is located in Islamabad and is one of the largest mosques in the world."
    },
    {
        question: "Which desert is located in Pakistan?",
        options: ["Thar Desert", "Sahara Desert", "Gobi Desert", "Kalahari Desert"],
        correct: 0,
        explanation: "The Thar Desert extends into Pakistan’s Sindh province."
    },
    {
        question: "Which region is famous for high mountains like K2?",
        options: ["Sindh", "Gilgit-Baltistan", "Balochistan", "Punjab"],
        correct: 1,
        explanation: "Gilgit-Baltistan is home to some of the world’s highest peaks, including K2."
    },
    {
        question: "What is the official name of Pakistan?",
        options: ["Republic of Pakistan", "Islamic Republic of Pakistan", "United Pakistan", "Pakistan Federation"],
        correct: 1,
        explanation: "The country’s official name is the Islamic Republic of Pakistan."
    },
    {
        question: "The white stripe on Pakistan’s flag represents what?",
        options: ["Agriculture", "The Himalayas", "Minorities and peace", "Water"],
        correct: 2,
        explanation: "The white stripe represents Pakistan’s religious minorities and the ideal of peace."
    },
    {
        question: "Quetta is the capital of which province?",
        options: ["Khyber Pakhtunkhwa", "Sindh", "Balochistan", "Punjab"],
        correct: 2,
        explanation: "Quetta is the capital city of Balochistan province."
    },
    {
        question: "Which airline is Pakistan’s national carrier?",
        options: ["AirBlue", "SereneAir", "PIA (Pakistan International Airlines)", "Shaheen Air"],
        correct: 2,
        explanation: "PIA is the national flag carrier airline of Pakistan."
    },
    {
        question: "Which UNESCO World Heritage site is in Sindh?",
        options: ["Taxila", "Mohenjo-daro", "Rohtas Fort", "Shalimar Gardens"],
        correct: 1,
        explanation: "The ancient city of Mohenjo-daro is a UNESCO World Heritage site in Sindh."
    },
    {
        question: "Which instrument is common in Punjabi folk music?",
        options: ["Guitar", "Dhol", "Sitar", "Flute"],
        correct: 1,
        explanation: "The Dhol is a popular percussion instrument in Punjabi folk music."
    },
    {
        question: "Which Pakistani city is called the 'City of Lights'?",
        options: ["Karachi", "Lahore", "Islamabad", "Multan"],
        correct: 0,
        explanation: "Karachi is often called the 'City of Lights'."
    },
    {
        question: "Which festival marks the end of Ramadan?",
        options: ["Eid al-Adha", "Eid al-Fitr", "Shab-e-Barat", "Nowruz"],
        correct: 1,
        explanation: "Eid al-Fitr marks the end of the holy month of Ramadan."
    },
    {
        question: "Which sea lies to the south of Pakistan?",
        options: ["Caspian Sea", "Black Sea", "Arabian Sea", "Red Sea"],
        correct: 2,
        explanation: "The Arabian Sea lies to the south of Pakistan."
    }
];

// Medium question bank (10–15)
const mediumQuizQuestions = [
    { question: "Which gas do plants absorb from the air?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"], correct: 1, explanation: "Plants absorb carbon dioxide and release oxygen during photosynthesis." },
    { question: "Minar-e-Pakistan is located in which city?", options: ["Karachi", "Lahore", "Islamabad", "Quetta"], correct: 1, explanation: "Minar-e-Pakistan is in Lahore, built to commemorate the Lahore Resolution of 1940." },
    { question: "Which language family does Urdu belong to?", options: ["Romance", "Germanic", "Indo-Aryan", "Slavic"], correct: 2, explanation: "Urdu is part of the Indo-Aryan branch of the Indo-European languages." },
    { question: "What is the approximate length of the Indus River?", options: ["1,000 km", "2,000 km", "3,200 km", "4,500 km"], correct: 2, explanation: "The Indus River is around 3,200 km long." },
    { question: "Which city is Pakistan’s primary deep-sea port?", options: ["Gwadar", "Karachi", "Port Qasim", "Ormara"], correct: 1, explanation: "Karachi has Pakistan’s primary deep-sea port; Pakistan also has Port Qasim and Gwadar." },
    { question: "Who wrote the famous poem 'Lab Pe Aati Hai Dua'?", options: ["Faiz Ahmed Faiz", "Allama Iqbal", "Mir Taqi Mir", "Josh Malihabadi"], correct: 1, explanation: "Allama Iqbal wrote the poem often recited at school assemblies." },
    { question: "What is the chemical symbol for common table salt?", options: ["CO2", "NaCl", "H2SO4", "KCl"], correct: 1, explanation: "Table salt is sodium chloride, NaCl." },
    { question: "Which province is known for the Khyber Pass?", options: ["Sindh", "Punjab", "Khyber Pakhtunkhwa", "Balochistan"], correct: 2, explanation: "The Khyber Pass is in Khyber Pakhtunkhwa near the Afghan border." },
    { question: "Which instrument measures earthquakes?", options: ["Altimeter", "Seismograph", "Barometer", "Anemometer"], correct: 1, explanation: "A seismograph records the strength and duration of earthquakes." },
    { question: "Which year did the first constitution of Pakistan come into force?", options: ["1947", "1956", "1962", "1973"], correct: 1, explanation: "Pakistan’s first constitution was adopted in 1956." }
];

// Hard question bank (15–18)
const hardQuizQuestions = [
    { question: "Who presented the Lahore Resolution that led to the demand for Pakistan?", options: ["Chaudhry Khaliquzzaman", "A. K. Fazlul Huq", "Liaquat Ali Khan", "Huseyn Shaheed Suhrawardy"], correct: 1, explanation: "A. K. Fazlul Huq presented the Lahore Resolution in 1940." },
    { question: "The Karakoram Highway connects Pakistan with which country?", options: ["India", "China", "Iran", "Afghanistan"], correct: 1, explanation: "The Karakoram Highway connects Pakistan with China." },
    { question: "What is the largest dam by volume in Pakistan?", options: ["Mangla Dam", "Warsak Dam", "Tarbela Dam", "Mirani Dam"], correct: 2, explanation: "Tarbela Dam on the Indus River is among the largest earth-filled dams in the world." },
    { question: "Which script is primarily used for writing Urdu?", options: ["Devanagari", "Perso-Arabic (Nastaʿlīq)", "Latin", "Cyrillic"], correct: 1, explanation: "Urdu is written in the Perso-Arabic script, commonly in the Nastaʿlīq style." },
    { question: "Which treaty established the Indus Waters Treaty between Pakistan and India?", options: ["1960 treaty brokered by the World Bank", "Shimla Agreement", "Tashkent Agreement", "Lahore Declaration"], correct: 0, explanation: "The Indus Waters Treaty was signed in 1960 with the World Bank as a broker." },
    { question: "Which valley is renowned for its Buddhist archaeological sites such as Takht-i-Bahi?", options: ["Swat Valley", "Hunza Valley", "Neelum Valley", "Kaghan Valley"], correct: 0, explanation: "Swat Valley hosts important Buddhist heritage sites like Takht-i-Bahi." },
    { question: "Approximate literacy rate of Pakistan (rounded, recent years)?", options: ["Around 40%", "Around 50%", "Around 60%", "Around 70%"], correct: 2, explanation: "The literacy rate has hovered around the 60% range in recent estimates." },
    { question: "Which Pakistani Nobel laureate won for Physics?", options: ["Malala Yousafzai", "Abdus Salam", "Dr. Abdul Qadeer Khan", "Atta-ur-Rahman"], correct: 1, explanation: "Dr. Abdus Salam won the Nobel Prize in Physics in 1979." },
    { question: "Which is the longest glacier outside the polar regions located in Pakistan?", options: ["Siachen", "Baltoro", "Biafo", "Hispar"], correct: 0, explanation: "The Siachen Glacier, largely in the Karakoram, is one of the longest outside polar regions." },
    { question: "Which economic corridor project links Gwadar to Kashgar?", options: ["OBOR", "CPEC", "SAARC", "ECO"], correct: 1, explanation: "CPEC (China–Pakistan Economic Corridor) links Gwadar to Kashgar." }
];

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const reviewScreen = document.getElementById('review-screen');

const playerNameInput = document.getElementById('player-name');
const startBtn = document.getElementById('start-btn');
const difficultySelect = document.getElementById('difficulty');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const currentScoreSpan = document.getElementById('current-score');
const progressFill = document.querySelector('.progress-fill');

const finalPlayerName = document.getElementById('final-player-name');
const finalScore = document.getElementById('final-score');
const scorePercentage = document.getElementById('score-percentage');
const achievement = document.getElementById('achievement');
const playAgainBtn = document.getElementById('play-again-btn');
const reviewBtn = document.getElementById('review-btn');
const backToResults = document.getElementById('back-to-results');
const reviewContainer = document.getElementById('review-container');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
playAgainBtn.addEventListener('click', resetQuiz);
reviewBtn.addEventListener('click', showReview);
backToResults.addEventListener('click', showResults);

// Enable start button when name is entered
playerNameInput.addEventListener('input', function() {
    startBtn.disabled = !this.value.trim();
});

// Enter key to start quiz
playerNameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && this.value.trim()) {
        startQuiz();
    }
});

// Initialize the quiz
function initQuiz() {
    // Choose bank based on difficulty
    const difficulty = difficultySelect ? difficultySelect.value : 'easy';
    let source;
    if (difficulty === 'easy') {
        const useLegacy = Math.random() < 0.01; // 1% legacy
        source = useLegacy ? legacyQuizQuestions : easyQuizQuestions;
    } else if (difficulty === 'medium') {
        source = mediumQuizQuestions;
    } else {
        source = hardQuizQuestions;
    }

    // Shuffle the pool and take first 10
    const picked = shuffleInPlace([...source]).slice(0, 10);

    // Shuffle options and preserve correct indices
    questions = picked.map((q) => {
        const optionIndices = q.options.map((_, idx) => idx);
        shuffleInPlace(optionIndices);
        const shuffledOptions = optionIndices.map((i) => q.options[i]);
        const newCorrectIndex = optionIndices.indexOf(q.correct);
        return {
            question: q.question,
            options: shuffledOptions,
            correct: newCorrectIndex,
            explanation: q.explanation || ''
        };
    });

    totalQuestionsSpan.textContent = questions.length;
    updateProgress();
}

// Start the quiz
function startQuiz() {
    playerName = playerNameInput.value.trim();
    if (!playerName) return;
    
    initQuiz();
    showScreen(quizScreen);
    displayQuestion();
}

// Display current question
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('div');
        optionBtn.className = 'option';
        optionBtn.textContent = option;
        optionBtn.dataset.index = index;
        
        optionBtn.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Update display
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    currentScoreSpan.textContent = score;
    nextBtn.disabled = true;
}

// Handle option selection
function selectOption(selectedIndex) {
    const question = questions[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    // Mark selected option
    options[selectedIndex].classList.add('selected');
    
    // Check if correct
    if (selectedIndex === question.correct) {
        options[selectedIndex].classList.add('correct');
        score += 10;
        playCorrectSound();
    } else {
        options[selectedIndex].classList.add('incorrect');
        // Show correct answer
        options[question.correct].classList.add('correct');
        playIncorrectSound();
    }
    
    // Store user answer
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selected: selectedIndex,
        correct: question.correct,
        isCorrect: selectedIndex === question.correct
    });
    
    // Enable next button
    nextBtn.disabled = false;
    currentScoreSpan.textContent = score;
}

// Next question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        updateProgress();
    } else {
        showResults();
    }
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
}

// Show results
function showResults() {
    showScreen(resultsScreen);
    
    finalPlayerName.textContent = playerName;
    finalScore.textContent = score;
    
    const percentage = Math.round((score / (questions.length * 10)) * 100);
    scorePercentage.textContent = percentage;
    
    // Set achievement based on score
    let achievementText = '';
    let achievementEmoji = '';
    
    if (percentage >= 90) {
        achievementText = 'Pakistan Expert! 🌟';
        achievementEmoji = '🏆';
    } else if (percentage >= 80) {
        achievementText = 'Great Knowledge! 🎉';
        achievementEmoji = '⭐';
    } else if (percentage >= 70) {
        achievementText = 'Good Job! 👍';
        achievementEmoji = '🎯';
    } else if (percentage >= 60) {
        achievementText = 'Well Done! 👏';
        achievementEmoji = '🌟';
    } else if (percentage >= 50) {
        achievementText = 'Keep Learning! 📚';
        achievementEmoji = '💪';
    } else {
        achievementText = 'Try Again! 💡';
        achievementEmoji = '📖';
    }
    
    achievement.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 10px;">${achievementEmoji}</div>
        <div style="font-size: 1.3rem; font-weight: 600; color: #2a5298;">${achievementText}</div>
        <div style="font-size: 1rem; color: #666; margin-top: 10px;">
            You got ${score} out of ${questions.length * 10} points!
        </div>
    `;
}

// Show review
function showReview() {
    showScreen(reviewScreen);
    
    reviewContainer.innerHTML = '';
    
    userAnswers.forEach((answer, index) => {
        const question = questions[answer.questionIndex];
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        
        const status = answer.isCorrect ? '✅' : '❌';
        const statusClass = answer.isCorrect ? 'correct' : 'incorrect';
        
        reviewItem.innerHTML = `
            <div class="review-question">
                ${status} Question ${index + 1}: ${question.question}
            </div>
            <div class="review-answer ${statusClass}">
                <strong>Your answer:</strong> ${question.options[answer.selected]}
            </div>
            <div class="review-answer correct">
                <strong>Correct answer:</strong> ${question.options[answer.correct]}
            </div>
            <div style="margin-top: 10px; font-style: italic; color: #666;">
                💡 ${question.explanation}
            </div>
        `;
        
        reviewContainer.appendChild(reviewItem);
    });
}

// Reset quiz
function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    showScreen(welcomeScreen);
    playerNameInput.value = '';
    startBtn.disabled = true;
}

// Show specific screen
function showScreen(screen) {
    // Hide all screens
    [welcomeScreen, quizScreen, resultsScreen, reviewScreen].forEach(s => {
        s.classList.remove('active');
    });
    
    // Show target screen
    screen.classList.add('active');
}

// Sound effects (simple beep sounds)
function playCorrectSound() {
    // Create a simple beep sound for correct answers
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

function playIncorrectSound() {
    // Create a simple beep sound for incorrect answers
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(300, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// Add some fun animations
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to features
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add confetti effect for high scores (simple version)
    function createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }
    
    // Add fall animation for confetti
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Trigger confetti for high scores
    const originalShowResults = showResults;
    showResults = function() {
        originalShowResults();
        const percentage = Math.round((score / (questions.length * 10)) * 100);
        if (percentage >= 80) {
            setTimeout(createConfetti, 500);
        }
    };
});

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state
    startBtn.disabled = true;
    
    // Add some fun to the flag animation
    const flag = document.querySelector('.flag');
    if (flag) {
        flag.addEventListener('click', function() {
            this.style.animation = 'wave 0.5s ease-in-out';
            setTimeout(() => {
                this.style.animation = 'wave 3s ease-in-out infinite';
            }, 500);
        });
    }
});

