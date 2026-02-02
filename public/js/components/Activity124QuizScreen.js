// Activity 1.2.4 Quiz - Rajah Radas Saintifik: Betul atau Salah?
window.Activity124QuizScreen = function ({ onHome, onBack, canGoBack, onSelectTopic, breadcrumbs, selectedTopic, onTitle }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  // Quiz questions for Activity 1.2.4
  const ACTIVITY_124_QUESTIONS = [
    {
      id: 1,
      question: "Adakah lukisan saintifik bikar ini dilukis dalam bentuk dua dimensi dan dilabel dengan betul?",
      visual: "Lukisan bikar 2D dengan label lurus dan tidak bersilang",
      correctAnswer: true, // YA
      explanation: "Betul! Lukisan saintifik mestilah dalam bentuk 2D, dengan label yang lurus dan tidak bersilang."
    },
    {
      id: 2,
      question: "Adakah lukisan saintifik silinder penyukat ini betul?",
      visual: "Silinder penyukat 3D (ada bayang / bentuk silinder nyata)",
      correctAnswer: false, // TIDAK
      explanation: "Salah. Lukisan saintifik mestilah dalam bentuk 2 dimensi, bukan 3D dengan bayang."
    },
    {
      id: 3,
      question: "Adakah lukisan saintifik ini dilabel dengan betul?",
      visual: "Label menggunakan garisan senget, anak panah, dan garisan bersilang",
      correctAnswer: false, // TIDAK
      explanation: "Salah. Garisan label mesti lurus, tidak bersilang, dan tiada anak panah."
    },
    {
      id: 4,
      question: "Adakah lukisan saintifik ini dihasilkan menggunakan alat yang betul?",
      visual: "Lukisan dibuat menggunakan pen",
      correctAnswer: false, // TIDAK
      explanation: "Salah. Lukisan saintifik perlu dilukis menggunakan pensil, bukan pen."
    },
    {
      id: 5,
      question: "Adakah lukisan saintifik tabung uji ini dilukis dengan kadar banding yang betul?",
      visual: "Mulut tabung uji terlalu besar, bentuk tidak seimbang",
      correctAnswer: false, // TIDAK
      explanation: "Salah. Saiz dan bentuk radas mesti berkadar dan seimbang."
    },
    {
      id: 6,
      question: "Adakah lukisan saintifik kasa dawai (wire gauze) ini dilukis dengan betul?",
      visual: "Lukisan kasa dawai dalam bentuk 2D, corak silang ringkas, garisan kemas dan berterusan, tiada bayang atau kesan 3D",
      correctAnswer: true, // YA
      explanation: "Betul! Lukisan ini memenuhi semua kriteria lukisan saintifik yang baik."
    }
  ];

  // Global state for this activity quiz
  if (window.activity124State === undefined) window.activity124State = 'intro';
  if (window.activity124CurrentQ === undefined) window.activity124CurrentQ = 0;
  if (window.activity124SelectedAnswer === undefined) window.activity124SelectedAnswer = null;
  if (window.activity124ShowFeedback === undefined) window.activity124ShowFeedback = false;
  if (window.activity124Score === undefined) window.activity124Score = 0;
  if (window.activity124TimeLeft === undefined) window.activity124TimeLeft = 60;

  // Clear any existing timer
  if (window.activity124TimerId) {
    clearInterval(window.activity124TimerId);
    window.activity124TimerId = null;
  }

  const startTimer = () => {
    if (window.activity124State === 'playing' && !window.activity124ShowFeedback) {
      window.activity124TimerId = setInterval(() => {
        if (window.activity124TimeLeft > 0) {
          window.activity124TimeLeft--;
          const timerEl = document.getElementById('activity124-timer');
          if (timerEl) {
            timerEl.innerText = `${window.activity124TimeLeft}s`;
            if (window.activity124TimeLeft <= 10) timerEl.classList.add('text-red-600', 'animate-pulse');
          }
        } else {
          clearInterval(window.activity124TimerId);
          handleTimeUp();
        }
      }, 1000);
    }
  };

  const handleTimeUp = () => {
    window.activity124ShowFeedback = true;
    window.activity124SelectedAnswer = null;
    window.app.render();
  };

  const handleAnswer = (answer) => {
    if (window.activity124ShowFeedback) return;
    if (window.activity124TimerId) clearInterval(window.activity124TimerId);

    window.activity124SelectedAnswer = answer;
    window.activity124ShowFeedback = true;

    if (answer === ACTIVITY_124_QUESTIONS[window.activity124CurrentQ].correctAnswer) {
      window.activity124Score++;
    }
    window.app.render();
  };

  const nextQuestion = () => {
    if (window.activity124CurrentQ < ACTIVITY_124_QUESTIONS.length - 1) {
      window.activity124CurrentQ++;
      window.activity124SelectedAnswer = null;
      window.activity124ShowFeedback = false;
      window.activity124TimeLeft = 30;
    } else {
      window.activity124State = 'finished';
    }
    window.app.render();
  };

  const resetQuiz = () => {
    window.activity124CurrentQ = 0;
    window.activity124SelectedAnswer = null;
    window.activity124ShowFeedback = false;
    window.activity124Score = 0;
    window.activity124State = 'intro';
    window.activity124TimeLeft = 30;
    window.app.render();
  };

  const startQuiz = () => {
    window.activity124State = 'playing';
    window.app.render();
  };

  const renderIntro = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-[url('src/bg/bg4.png')] bg-cover bg-center flex flex-col items-center justify-center";

    content.innerHTML = `
      <div class="text-center max-w-2xl animate-in fade-in slide-in-from-bottom-4">
        <div class="w-24 h-24 bg-black rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl">
          ${getIcon('ClipboardCheck', { size: 48, className: 'text-white' })}
        </div>
        
        <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 block">Aktiviti 1.2.4</span>
        <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-6">Rajah Radas Saintifik: Betul atau Salah?</h2>
        <p class="text-xl text-gray-500 font-medium mb-12 leading-relaxed">
          Tentukan sama ada lukisan saintifik yang ditunjukkan adalah betul atau salah berdasarkan ciri-ciri lukisan saintifik yang baik.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            id="btn-back-to-list"
            class="px-10 py-5 rounded-full border-4 border-black bg-white text-black text-lg font-bold hover:bg-gray-50 flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all"
          >
            ${getIcon('ChevronLeft', { size: 20 })} Kembali ke Senarai
          </button>
          <button 
            id="btn-start"
            class="px-10 py-5 rounded-full bg-black text-white text-lg font-bold hover:bg-gray-900 flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all"
          >
            Mula Aktiviti ${getIcon('ChevronRight', { size: 20 })}
          </button>
        </div>
      </div>
    `;

    content.querySelector('#btn-start').addEventListener('click', startQuiz);
    content.querySelector('#btn-back-to-list').addEventListener('click', onBack);
    return content;
  };

  const renderResult = () => {
    const isPassed = window.activity124Score === ACTIVITY_124_QUESTIONS.length;
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-[url('src/bg/bg4.png')] bg-cover bg-center flex flex-col items-center justify-center";

    content.innerHTML = `
      <div class="text-center animate-in zoom-in">
        <div class="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl ${isPassed ? 'bg-green-500' : 'bg-red-500'}">
          ${isPassed ? getIcon('Award', { size: 48, className: 'text-white' }) : getIcon('XCircle', { size: 48, className: 'text-white' })}
        </div>
        
        <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">${isPassed ? "Tahniah!" : "Cuba Lagi!"}</h2>
        <p class="text-xl text-gray-500 font-medium mb-8">
          ${isPassed ? "Anda telah menguasai topik lukisan saintifik dengan cemerlang." : "Anda perlu mendapatkan markah penuh untuk lulus."}
        </p>
        
        <div class="bg-gray-50 rounded-2xl p-8 border border-gray-200 mb-10 w-64 mx-auto">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Skor Anda</span>
          <span class="text-6xl font-black ${isPassed ? 'text-green-600' : 'text-red-600'}">
            ${window.activity124Score} <span class="text-black text-2xl">/ ${ACTIVITY_124_QUESTIONS.length}</span>
          </span>
        </div>

        <div class="flex gap-4 justify-center">
          ${!isPassed ? `
            <button id="btn-retry" class="px-8 py-3 rounded-full bg-black text-white font-bold hover:bg-gray-800 flex items-center gap-2 shadow-lg">
              ${getIcon('RotateCcw', { size: 18 })} Ulang Semula
            </button>
          ` : ''}
          
          <button id="btn-finish" class="px-8 py-3 rounded-full border border-gray-300 font-bold hover:bg-gray-100 flex items-center gap-2 ${!isPassed ? 'bg-white text-gray-900' : 'bg-black text-white hover:bg-gray-800'}">
            ${isPassed ? "Selesai & Ke Menu" : "Kembali ke Menu"} ${getIcon('ChevronRight', { size: 18 })}
          </button>
        </div>
      </div>
    `;

    if (content.querySelector('#btn-retry')) {
      content.querySelector('#btn-retry').addEventListener('click', resetQuiz);
    }
    content.querySelector('#btn-finish').addEventListener('click', () => {
      resetQuiz();
      onBack();
    });

    return content;
  };

  const renderQuestion = () => {
    const question = ACTIVITY_124_QUESTIONS[window.activity124CurrentQ];
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-[url('src/bg/bg4.png')] bg-cover bg-center flex items-center justify-center";

    const isCorrect = window.activity124SelectedAnswer === question.correctAnswer;

    content.innerHTML = `
      <div class="max-w-4xl w-full">
        <!-- Progress Bar and Timer -->
        <div class="mb-8 flex items-center gap-4">
          <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              class="h-full bg-black transition-all duration-500 ease-out" 
              style="width: ${((window.activity124CurrentQ + 1) / ACTIVITY_124_QUESTIONS.length) * 100}%"
            ></div>
          </div>
          <span class="text-xs font-bold text-gray-400 whitespace-nowrap">
            ${window.activity124CurrentQ + 1} / ${ACTIVITY_124_QUESTIONS.length}
          </span>
          <div id="activity124-timer" class="bg-gray-100 px-3 py-1 rounded-full text-sm font-bold text-gray-600 min-w-[3rem] text-center">
            ${window.activity124TimeLeft}s
          </div>
        </div>

        <div class="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
          <!-- Question Panel (Dark) -->
          <div class="w-full md:w-1/2 p-10 bg-[#1a1a2e] text-white flex flex-col justify-center relative overflow-hidden">
            <div class="absolute top-0 right-0 p-10 opacity-10">
              ${getIcon('HelpCircle', { size: 200 })}
            </div>
            <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 relative z-10">Soalan ${window.activity124CurrentQ + 1}</span>
            <h3 class="text-2xl md:text-3xl font-bold leading-snug relative z-10 mb-6">
              ${question.question}
            </h3>
            <div class="mt-4 p-4 bg-white/10 rounded-xl relative z-10">
              <span class="text-xs font-bold text-gray-300 uppercase tracking-widest block mb-2">Visual:</span>
              <p class="text-gray-200 text-sm">${question.visual}</p>
            </div>
          </div>

          <!-- Answer Panel -->
          <div id="options-container" class="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
            <div class="space-y-4">
              <!-- YA Button -->
              <button
                data-answer="true"
                ${window.activity124ShowFeedback ? 'disabled' : ''}
                class="w-full text-left p-5 rounded-2xl border-2 font-medium transition-all duration-200 flex items-center justify-between
                ${window.activity124ShowFeedback
        ? (question.correctAnswer === true
          ? 'border-green-500 bg-green-50 text-green-700'
          : (window.activity124SelectedAnswer === true
            ? 'border-red-500 bg-red-50 text-red-700'
            : 'border-gray-100 text-gray-400 opacity-50'))
        : 'border-gray-200 hover:border-black hover:bg-gray-50'}"
              >
                <span class="flex items-center gap-3">
                  ${getIcon('Check', { size: 24, className: window.activity124ShowFeedback && question.correctAnswer === true ? 'text-green-600' : 'text-gray-400' })}
                  <span class="text-lg">YA - Betul</span>
                </span>
                ${window.activity124ShowFeedback && question.correctAnswer === true ? getIcon('Check', { size: 20, className: 'text-green-600' }) : ''}
                ${window.activity124ShowFeedback && window.activity124SelectedAnswer === true && question.correctAnswer !== true ? getIcon('X', { size: 20, className: 'text-red-600' }) : ''}
              </button>

              <!-- TIDAK Button -->
              <button
                data-answer="false"
                ${window.activity124ShowFeedback ? 'disabled' : ''}
                class="w-full text-left p-5 rounded-2xl border-2 font-medium transition-all duration-200 flex items-center justify-between
                ${window.activity124ShowFeedback
        ? (question.correctAnswer === false
          ? 'border-green-500 bg-green-50 text-green-700'
          : (window.activity124SelectedAnswer === false
            ? 'border-red-500 bg-red-50 text-red-700'
            : 'border-gray-100 text-gray-400 opacity-50'))
        : 'border-gray-200 hover:border-black hover:bg-gray-50'}"
              >
                <span class="flex items-center gap-3">
                  ${getIcon('X', { size: 24, className: window.activity124ShowFeedback && question.correctAnswer === false ? 'text-green-600' : 'text-gray-400' })}
                  <span class="text-lg">TIDAK - Salah</span>
                </span>
                ${window.activity124ShowFeedback && question.correctAnswer === false ? getIcon('Check', { size: 20, className: 'text-green-600' }) : ''}
                ${window.activity124ShowFeedback && window.activity124SelectedAnswer === false && question.correctAnswer !== false ? getIcon('X', { size: 20, className: 'text-red-600' }) : ''}
              </button>
            </div>

            ${window.activity124ShowFeedback ? `
              <div class="mt-8 animate-in slide-in-from-bottom-4 fade-in">
                <div class="p-4 rounded-xl mb-4 text-sm font-medium ${isCorrect ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}">
                  ${isCorrect ? "Jawapan anda betul!" : "Jawapan kurang tepat."}
                </div>
                <div class="p-4 rounded-xl bg-blue-50 text-blue-800 text-sm mb-4">
                  <strong>Penerangan:</strong> ${question.explanation}
                </div>
                <button 
                  id="btn-next"
                  class="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                >
                  ${window.activity124CurrentQ < ACTIVITY_124_QUESTIONS.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan'} ${getIcon('ChevronRight', { size: 18 })}
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    // Event listeners for answer buttons
    content.querySelectorAll('button[data-answer]').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(btn.dataset.answer === 'true'));
    });

    if (content.querySelector('#btn-next')) {
      content.querySelector('#btn-next').addEventListener('click', nextQuestion);
    }

    return content;
  };

  let currentView;
  if (window.activity124State === 'intro') {
    currentView = renderIntro();
  } else if (window.activity124State === 'finished') {
    currentView = renderResult();
  } else {
    currentView = renderQuestion();
  }

  // Start timer if playing
  if (window.activity124State === 'playing' && !window.activity124ShowFeedback) {
    setTimeout(startTimer, 0);
  }

  return ModernShell({
    children: currentView,
    onHome, onBack,
    canGoBack: window.activity124State === 'intro' ? false : canGoBack,
    showHome: window.activity124State === 'intro' ? false : true,
    title: "Aktiviti",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId: selectedTopic?.id,
    onTitle
  });
};
