window.QuizScreen = function ({ onHome, onBack, canGoBack, onSelectTopic, breadcrumbs }) {
  const ModernShell = window.ModernShell;
  const QUIZ_QUESTIONS = window.QUIZ_QUESTIONS;
  const getIcon = window.getIcon;

  // Global state persistence for this POC
  if (window.quizGameState === undefined) window.quizGameState = 'intro'; // 'intro', 'playing', 'finished'
  if (window.quizCurrentQ === undefined) window.quizCurrentQ = 0;
  if (window.quizSelectedOption === undefined) window.quizSelectedOption = null;
  if (window.quizShowFeedback === undefined) window.quizShowFeedback = false;
  if (window.quizScore === undefined) window.quizScore = 0;

  const handleOptionClick = (index) => {
    if (window.quizShowFeedback) return;
    window.quizSelectedOption = index;
    window.quizShowFeedback = true;

    if (index === QUIZ_QUESTIONS[window.quizCurrentQ].correctIndex) {
      window.quizScore++;
    }
    window.app.render();
  };

  const nextQuestion = () => {
    if (window.quizCurrentQ < QUIZ_QUESTIONS.length - 1) {
      window.quizCurrentQ++;
      window.quizSelectedOption = null;
      window.quizShowFeedback = false;
    } else {
      window.quizGameState = 'finished';
    }
    window.app.render();
  };

  const resetQuiz = () => {
    window.quizCurrentQ = 0;
    window.quizSelectedOption = null;
    window.quizShowFeedback = false;
    window.quizScore = 0;
    window.quizGameState = 'intro';
    window.app.render();
  };

  const startQuiz = () => {
    window.quizGameState = 'playing';
    window.app.render();
  };

  const renderIntro = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-white flex flex-col items-center justify-center";

    content.innerHTML = `
      <div class="text-center max-w-2xl animate-in fade-in slide-in-from-bottom-4">
         <div class="w-24 h-24 bg-black rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl">
           ${getIcon('ClipboardCheck', { size: 48, className: 'text-white' })}
         </div>
         
         <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 block">Modul Penilaian</span>
         <h2 class="h2-section text-gray-900 mb-6">Uji Kefahaman Anda</h2>
         <p class="text-xl text-gray-500 font-medium mb-12 leading-relaxed">
           Jawab soalan-soalan berikut untuk menguji sejauh mana anda memahami topik ini. Pilih jawapan yang paling tepat.
         </p>
         
         <button 
           id="btn-start"
           class="px-10 py-5 rounded-full bg-black text-white text-lg font-bold hover:bg-gray-900 flex items-center justify-center gap-3 mx-auto shadow-xl hover:scale-105 transition-all"
         >
           Mula Penilaian ${getIcon('ChevronRight', { size: 20 })}
         </button>
      </div>
    `;

    content.querySelector('#btn-start').addEventListener('click', startQuiz);
    return content;
  };

  const renderResult = () => {
    const isPassed = window.quizScore === QUIZ_QUESTIONS.length;
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-white flex flex-col items-center justify-center";

    content.innerHTML = `
      <div class="text-center animate-in zoom-in">
         <div class="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl ${isPassed ? 'bg-black' : 'bg-red-500'}">
           ${isPassed ? getIcon('Award', { size: 48, className: 'text-white' }) : getIcon('XCircle', { size: 48, className: 'text-white' })}
         </div>
         
         <h2 class="h2-section text-gray-900 mb-4">${isPassed ? "Tahniah!" : "Cuba Lagi!"}</h2>
         <p class="text-xl text-gray-500 font-medium mb-8">
           ${isPassed ? "Anda telah menguasai topik ini dengan cemerlang." : "Anda perlu mendapatkan markah penuh untuk lulus."}
         </p>
         
         <div class="bg-gray-50 rounded-2xl p-8 border border-gray-200 mb-10 w-64 mx-auto">
           <span class="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Skor Anda</span>
           <span class="text-6xl font-black ${isPassed ? 'text-green-600' : 'text-red-600'}">
             ${window.quizScore} <span class="text-black text-2xl">/ ${QUIZ_QUESTIONS.length}</span>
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
    content.querySelector('#btn-finish').addEventListener('click', onHome);

    return content;
  };

  const renderQuestion = () => {
    const question = QUIZ_QUESTIONS[window.quizCurrentQ];
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-gray-50 flex items-center justify-center";

    content.innerHTML = `
        <div class="max-w-4xl w-full">
           <!-- Progress Bar -->
           <div class="mb-8 flex items-center gap-4">
             <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
               <div 
                 class="h-full bg-black transition-all duration-500 ease-out" 
                 style="width: ${((window.quizCurrentQ + 1) / QUIZ_QUESTIONS.length) * 100}%"
               ></div>
             </div>
             <span class="text-xs font-bold text-gray-400 whitespace-nowrap">
               ${window.quizCurrentQ + 1} / ${QUIZ_QUESTIONS.length}
             </span>
           </div>

           <div class="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
             <div class="w-full md:w-1/2 p-10 bg-black text-white flex flex-col justify-center relative overflow-hidden">
                <div class="absolute top-0 right-0 p-10 opacity-10">
                  ${getIcon('AlertCircle', { size: 200 })}
                </div>
                <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 relative z-10">Soalan ${window.quizCurrentQ + 1}</span>
                <h3 class="h3-subsection leading-snug relative z-10">
                  ${question.question}
                </h3>
             </div>

             <div id="options-container" class="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
               <div class="space-y-4">
                 ${question.options.map((opt, idx) => {
      let stateStyle = "border-gray-200 hover:border-black hover:bg-gray-50";
      if (window.quizShowFeedback) {
        if (idx === question.correctIndex) stateStyle = "border-green-500 bg-green-50 text-green-700";
        else if (idx === window.quizSelectedOption) stateStyle = "border-red-500 bg-red-50 text-red-700";
        else stateStyle = "border-gray-100 text-gray-400 opacity-50";
      }

      return `
                     <button
                       data-idx="${idx}"
                       ${window.quizShowFeedback ? 'disabled' : ''}
                       class="w-full text-left p-5 rounded-2xl border-2 font-medium transition-all duration-200 flex items-center justify-between ${stateStyle}"
                     >
                       <span>${opt}</span>
                       ${window.quizShowFeedback && idx === question.correctIndex ? getIcon('Check', { size: 20, className: 'text-green-600' }) : ''}
                       ${window.quizShowFeedback && idx === window.quizSelectedOption && idx !== question.correctIndex ? getIcon('X', { size: 20, className: 'text-red-600' }) : ''}
                     </button>
                   `;
    }).join('')}
               </div>

               ${window.quizShowFeedback ? `
                 <div class="mt-8 animate-in slide-in-from-bottom-4 fade-in">
                   <div class="p-4 rounded-xl mb-4 text-sm font-medium ${window.quizSelectedOption === question.correctIndex ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}">
                     ${window.quizSelectedOption === question.correctIndex ? "Jawapan anda betul!" : "Jawapan kurang tepat."}
                   </div>
                   <button 
                     id="btn-next"
                     class="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                   >
                     ${window.quizCurrentQ < QUIZ_QUESTIONS.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan'} ${getIcon('ChevronRight', { size: 18 })}
                   </button>
                 </div>
               ` : ''}
             </div>
           </div>
        </div>
    `;

    content.querySelectorAll('button[data-idx]').forEach(btn => {
      btn.addEventListener('click', () => handleOptionClick(parseInt(btn.dataset.idx)));
    });

    if (content.querySelector('#btn-next')) {
      content.querySelector('#btn-next').addEventListener('click', nextQuestion);
    }

    return content;
  };

  let currentView;
  if (window.quizGameState === 'intro') {
    currentView = renderIntro();
  } else if (window.quizGameState === 'finished') {
    currentView = renderResult();
  } else {
    currentView = renderQuestion();
  }

  return ModernShell({
    children: currentView,
    onHome, onBack, canGoBack,
    title: window.quizGameState === 'finished' ? "Keputusan" : "Penilaian Formatif",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic
  });
};
