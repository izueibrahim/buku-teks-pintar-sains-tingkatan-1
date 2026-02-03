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
    window.app.saveState();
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
    window.app.saveState();
    window.app.render();
  };

  const resetQuiz = () => {
    window.activity124CurrentQ = 0;
    window.activity124SelectedAnswer = null;
    window.activity124ShowFeedback = false;
    window.activity124Score = 0;
    window.activity124State = 'intro';
    window.activity124TimeLeft = 30;
    window.app.saveState();
    window.app.render();
  };

  const startQuiz = () => {
    window.activity124State = 'playing';
    window.app.saveState();
    window.app.render();
  };

  const renderIntro = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-[url('src/bg/bg4.png')] bg-cover bg-center flex flex-col items-center justify-center relative";

    content.innerHTML = `
      <!-- Backdrop Blur -->
      <div class="absolute inset-0 bg-white/40 backdrop-blur-sm z-0"></div>

      <div class="text-center max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-700 relative z-10">
        <div class="w-32 h-32 bg-black border-4 border-black rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl transform hover:-rotate-3 transition-transform">
          ${getIcon('ClipboardCheck', { size: 64, className: 'text-white' })}
        </div>
        
        <span class="text-sm font-black text-black/40 uppercase tracking-[0.2em] mb-4 block">Aktiviti 1.2.4</span>
        <h2 class="text-5xl md:text-6xl font-black text-black mb-8 leading-tight">Rajah Radas Saintifik: Betul atau Salah?</h2>
        <p class="text-2xl text-black/60 font-medium mb-16 leading-relaxed max-w-2xl mx-auto">
          Tentukan sama ada lukisan saintifik yang ditunjukkan adalah betul atau salah berdasarkan ciri-ciri lukisan saintifik yang baik.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            id="btn-back-to-list"
            class="px-12 py-5 rounded-full border-4 border-black bg-white text-black text-xl font-black hover:bg-gray-50 flex items-center justify-center gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            ${getIcon('ChevronLeft', { size: 24 })} Kembali ke Senarai
          </button>
          <button 
            id="btn-start"
            class="px-12 py-5 rounded-full bg-black text-white text-xl font-black hover:bg-black/90 flex items-center justify-center gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            Mula Aktiviti ${getIcon('ChevronRight', { size: 24 })}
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
    content.className = "flex-1 p-8 bg-white flex flex-col items-center justify-center relative";

    content.innerHTML = `
      <!-- Backdrop Blur -->
      <div class="absolute inset-0 bg-white/40 backdrop-blur-sm z-0"></div>

      <div class="text-center animate-in zoom-in duration-700 relative z-10">
        <div class="w-32 h-32 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl border-4 border-black ${isPassed ? 'bg-black' : 'bg-[#F06972]'}">
          ${isPassed ? getIcon('Award', { size: 64, className: 'text-white' }) : getIcon('XCircle', { size: 64, className: 'text-white' })}
        </div>
        
        <h2 class="text-5xl md:text-6xl font-black text-black mb-6">${isPassed ? "Tahniah!" : "Cuba Lagi!"}</h2>
        <p class="text-2xl text-black/60 font-medium mb-12">
          ${isPassed ? "Anda telah menguasai topik lukisan saintifik dengan cemerlang." : "Anda perlu mendapatkan markah penuh untuk lulus."}
        </p>
        
        <div class="bg-gray-50 rounded-[2.5rem] p-10 border-4 border-black mb-12 w-80 mx-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
          <span class="text-xs font-black text-black/30 uppercase tracking-[0.2em] block mb-4">Skor Anda</span>
          <span class="text-8xl font-black ${isPassed ? 'text-[#71B17B]' : 'text-[#F06972]'} leading-none">
            ${window.activity124Score}<span class="text-black/20 text-4xl">/${ACTIVITY_124_QUESTIONS.length}</span>
          </span>
        </div>

        <div class="flex flex-col sm:flex-row gap-6 justify-center">
          ${!isPassed ? `
            <button id="btn-retry" class="px-10 py-5 rounded-full border-4 border-black bg-white text-black text-xl font-black hover:bg-gray-50 flex items-center justify-center gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              ${getIcon('RotateCcw', { size: 24 })} Ulang Semula
            </button>
          ` : ''}
          
          <button id="btn-finish" class="px-10 py-5 rounded-full border-4 border-black ${isPassed ? 'bg-black text-white hover:bg-black/90' : 'bg-white text-black hover:bg-gray-50'} text-xl font-black flex items-center justify-center gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
            ${isPassed ? "Selesai & Ke Menu" : "Kembali ke Menu"} ${getIcon('ChevronRight', { size: 24 })}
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
      <div class="max-w-5xl w-full">
        <!-- Progress Bar and Timer -->
        <div class="mb-8 flex items-center gap-4 px-4">
          <div class="flex-1 h-2 bg-[#1a1a2e]/10 rounded-full overflow-hidden">
            <div 
              class="h-full bg-black transition-all duration-500 ease-out" 
              style="width: ${((window.activity124CurrentQ + 1) / ACTIVITY_124_QUESTIONS.length) * 100}%"
            ></div>
          </div>
          <span class="text-xs font-black text-black/30 whitespace-nowrap">
            ${window.activity124CurrentQ + 1} / ${ACTIVITY_124_QUESTIONS.length}
          </span>
          <div id="activity124-timer" class="border-black border-4 px-3 py-1 rounded-full text-2xl font-bold min-w-[3rem] text-center transition-opacity duration-300 ${window.activity124ShowFeedback ? 'opacity-30' : 'bg-gray-100'}">
            ${window.activity124TimeLeft}s
          </div>
        </div>

        <div class="bg-white rounded-[2.5rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] border-4 border-black overflow-hidden flex flex-col md:flex-row min-h-[500px]">
          <!-- Question Panel (Dark) -->
          <div class="w-full md:w-1/2 p-12 bg-[#1a1a2e] border-r-4 border-black text-white flex flex-col justify-center relative overflow-hidden">
            <div class="absolute top-0 right-0 p-10 opacity-10">
              ${getIcon('HelpCircle', { size: 240 })}
            </div>
            <span class="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-4 relative z-10">Soalan ${window.activity124CurrentQ + 1}</span>
            <h3 class="text-3xl md:text-4xl font-black leading-tight relative z-10 mb-8">
              ${question.question}
            </h3>
            <div class="mt-4 p-6 bg-white/5 rounded-2xl border-2 border-white/10 relative z-10">
              <span class="text-xs font-black text-white/40 uppercase tracking-[0.2em] block mb-3">Visual Radas:</span>
              <p class="text-gray-200 text-lg font-medium italic">${question.visual}</p>
            </div>
          </div>

          <!-- Answer Panel -->
          <div id="options-container" class="w-full md:w-1/2 p-12 flex flex-col justify-center bg-white">
            <div class="space-y-6">
              <!-- YA Button -->
              <button
                data-answer="true"
                ${window.activity124ShowFeedback ? 'disabled' : ''}
                class="w-full text-left p-6 rounded-2xl border-4 font-black transition-all duration-200 flex items-center justify-between group
                ${window.activity124ShowFeedback
        ? (question.correctAnswer === true
          ? 'border-[#71B17B] bg-[#71B17B]/10 text-[#71B17B]'
          : (window.activity124SelectedAnswer === true
            ? 'border-[#F06972] bg-[#F06972]/10 text-[#F06972]'
            : 'border-black border-2 opacity-20 grayscale'))
        : 'border-black hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}"
              >
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-xl border-2 border-current flex items-center justify-center">
                    ${getIcon('Check', { size: 24 })}
                  </div>
                  <span class="text-2xl uppercase tracking-tighter">YA - Betul</span>
                </div>
                ${window.activity124ShowFeedback && question.correctAnswer === true ? getIcon('Award', { size: 24, className: 'text-[#71B17B]' }) : ''}
              </button>

              <!-- TIDAK Button -->
              <button
                data-answer="false"
                ${window.activity124ShowFeedback ? 'disabled' : ''}
                class="w-full text-left p-6 rounded-2xl border-4 font-black transition-all duration-200 flex items-center justify-between group
                ${window.activity124ShowFeedback
        ? (question.correctAnswer === false
          ? 'border-[#71B17B] bg-[#71B17B]/10 text-[#71B17B]'
          : (window.activity124SelectedAnswer === false
            ? 'border-[#F06972] bg-[#F06972]/10 text-[#F06972]'
            : 'border-black border-2 opacity-20 grayscale'))
        : 'border-black hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}"
              >
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-xl border-2 border-current flex items-center justify-center">
                    ${getIcon('X', { size: 24 })}
                  </div>
                  <span class="text-2xl uppercase tracking-tighter">TIDAK - Salah</span>
                </div>
                ${window.activity124ShowFeedback && question.correctAnswer === false ? getIcon('Award', { size: 24, className: 'text-[#71B17B]' }) : ''}
              </button>
            </div>

            ${window.activity124ShowFeedback ? `
              <div class="mt-10 animate-in slide-in-from-bottom-4 fade-in">
                <div class="p-6 rounded-2xl mb-6 text-md font-bold flex items-center gap-3 ${isCorrect ? 'text-[#71B17B] bg-[#71B17B]/10' : 'text-[#F06972] bg-[#F06972]/10'}">
                  ${getIcon('Info', { size: 20 })}
                  ${isCorrect ? "Jawapan anda betul!" : "Jawapan kurang tepat."}
                </div>
                <div class="p-6 rounded-2xl bg-gray-50 border-2 border-black/5 text-black/80 text-lg mb-8 leading-relaxed font-medium">
                  <strong>Penerangan:</strong> ${question.explanation}
                </div>
                <button 
                  id="btn-next"
                  class="w-full py-5 bg-[#F06972] border-4 border-black text-white rounded-2xl font-black text-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-3"
                >
                  ${window.activity124CurrentQ < ACTIVITY_124_QUESTIONS.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan'} ${getIcon('ChevronRight', { size: 24 })}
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
