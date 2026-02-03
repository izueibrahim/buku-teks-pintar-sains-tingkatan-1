window.QuizScreen = function ({ onHome, onBack, canGoBack, onSelectTopic, breadcrumbs, onTitle }) {
  const ModernShell = window.ModernShell;
  const QUIZ_QUESTIONS = window.QUIZ_QUESTIONS;
  const getIcon = window.getIcon;

  // Global state persistence for this POC
  if (window.quizGameState === undefined) window.quizGameState = 'intro'; // 'intro', 'playing', 'finished'
  if (window.quizCurrentQ === undefined) window.quizCurrentQ = 0;
  if (window.quizSelectedOption === undefined) window.quizSelectedOption = null;
  if (window.quizShowFeedback === undefined) window.quizShowFeedback = false;
  if (window.quizScore === undefined) window.quizScore = 0;
  if (window.quizMatchingAnswers === undefined) window.quizMatchingAnswers = {};

  // Timer State (New)
  // We use a global variable for the timer ID to clear it properly on re-renders
  if (window.quizTimeLeft === undefined) window.quizTimeLeft = 60;

  // Clear any existing timer when re-rendering to prevent duplicates
  if (window.quizTimerId) {
    clearInterval(window.quizTimerId);
    window.quizTimerId = null;
  }

  // Timer Logic Helper
  const startTimer = () => {
    // Only run timer if playing and feedback not shown
    if (window.quizGameState === 'playing' && !window.quizShowFeedback) {
      window.quizTimerId = setInterval(() => {
        if (window.quizTimeLeft > 0) {
          window.quizTimeLeft--;
          // Update just the timer element if potential performance issue, but full render is safer for POC data binding
          const timerEl = document.getElementById('quiz-timer-display');
          if (timerEl) {
            timerEl.innerText = `${window.quizTimeLeft}s`;
            if (window.quizTimeLeft <= 10) timerEl.classList.add('text-red-600', 'animate-pulse');
          }
        } else {
          // Time's up!
          clearInterval(window.quizTimerId);
          handleTimeUp();
        }
      }, 1000);
    }
  };

  const handleTimeUp = () => {
    window.quizShowFeedback = true;
    window.quizSelectedOption = -1; // Special indicator for time's up/no selection
    window.app.render();
  };

  const handleOptionClick = (index) => {
    if (window.quizShowFeedback) return;
    if (window.quizTimerId) clearInterval(window.quizTimerId); // Stop timer on answer

    window.quizSelectedOption = index;
    window.quizShowFeedback = true;

    if (index === QUIZ_QUESTIONS[window.quizCurrentQ].correctIndex) {
      window.quizScore++;
    }
    window.app.saveState();
    window.app.render();
  };

  const handleMatchingSelect = (rowIdx, colIdx) => {
    if (window.quizShowFeedback) return;
    // For single choice per row, update the row's mapping
    window.quizMatchingAnswers = {
      ...window.quizMatchingAnswers,
      [rowIdx]: colIdx
    };
    window.app.render();
  };

  const submitMatchingAnswer = () => {
    if (window.quizTimerId) clearInterval(window.quizTimerId); // Stop timer on submit

    const question = QUIZ_QUESTIONS[window.quizCurrentQ];
    window.quizShowFeedback = true;

    // Check correctness
    let isCorrect = true;
    Object.keys(question.correctMapping).forEach(rowKey => {
      if (window.quizMatchingAnswers[rowKey] !== question.correctMapping[rowKey]) {
        isCorrect = false;
      }
    });

    if (isCorrect) {
      window.quizScore++;
    }
    window.app.saveState();
    window.app.render();
  };

  const nextQuestion = () => {
    if (window.quizCurrentQ < QUIZ_QUESTIONS.length - 1) {
      window.quizCurrentQ++;
      window.quizSelectedOption = null;
      window.quizMatchingAnswers = {};
      window.quizShowFeedback = false;
      window.quizTimeLeft = 60; // Reset timer for next question
    } else {
      window.quizGameState = 'finished';
    }
    window.app.saveState();
    window.app.render();
  };


  const resetQuiz = () => {
    window.quizCurrentQ = 0;
    window.quizSelectedOption = null;
    window.quizMatchingAnswers = {};
    window.quizShowFeedback = false;
    window.quizScore = 0;
    window.quizGameState = 'intro';
    window.quizTimeLeft = 60;
    window.app.saveState();
    window.app.render();
  };

  const startQuiz = () => {
    window.quizGameState = 'playing';
    window.app.saveState();
    window.app.render();
  };

  const renderIntro = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-[url('src/bg/bg4.png')] bg-cover bg-center flex flex-col items-center justify-center relative";

    content.innerHTML = `
      <!-- Backdrop Blur for Premium Feel -->
      <div class="absolute inset-0 bg-white/40 backdrop-blur-sm z-0"></div>

      <div class="text-center max-w-3xl animate-in fade-in slide-in-from-bottom-6 duration-700 relative z-10">
         <div class="w-32 h-32 bg-[#F6AE4F] border-4 border-black rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-2xl transform hover:rotate-3 transition-transform">
           ${getIcon('ClipboardCheck', { size: 64, className: 'text-white' })}
         </div>
         
         <span class="text-sm font-black text-[#529FBE] uppercase tracking-[0.2em] mb-4 block">Penilaian Formatif</span>
         <h2 class="text-5xl md:text-6xl font-black text-black mb-8 leading-tight">Uji Kefahaman Anda</h2>
         <p class="text-2xl text-black/80 font-medium mb-16 leading-relaxed max-w-2xl mx-auto">
           Jawab soalan-soalan berikut untuk menguji sejauh mana anda memahami topik ini. Pilih jawapan yang paling tepat.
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
             class="px-12 py-5 rounded-full bg-[#F06972] border-4 border-black text-white text-xl font-black hover:bg-[#F06972] flex items-center justify-center gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
           >
             Mula Penilaian ${getIcon('ChevronRight', { size: 24 })}
           </button>
         </div>
      </div>
    `;

    content.querySelector('#btn-start').addEventListener('click', startQuiz);
    content.querySelector('#btn-back-to-list').addEventListener('click', onBack);
    return content;
  };

  const renderResult = () => {
    const isPassed = window.quizScore === QUIZ_QUESTIONS.length;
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
           ${isPassed ? "Anda telah menguasai topik ini dengan cemerlang." : "Anda perlu mendapatkan markah penuh untuk lulus."}
         </p>
         
         <div class="bg-gray-50 rounded-[2.5rem] p-10 border-4 border-black mb-12 w-80 mx-auto shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
           <span class="text-xs font-black text-black/30 uppercase tracking-[0.2em] block mb-4">Skor Anda</span>
           <span class="text-8xl font-black ${isPassed ? 'text-[#71B17B]' : 'text-[#F06972]'} leading-none">
             ${window.quizScore}<span class="text-black/20 text-4xl">/${QUIZ_QUESTIONS.length}</span>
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
    content.querySelector('#btn-finish').addEventListener('click', onHome);

    return content;
  };

  const renderMatchingQuestion = (question, content) => {
    const isCorrect = Object.keys(question.correctMapping).every(rowKey =>
      window.quizMatchingAnswers[rowKey] === question.correctMapping[rowKey]
    );

    let feedbackContent = '';
    if (window.quizShowFeedback) {
      const bannerStyle = isCorrect ? "text-[#71B17B] bg-[#71B17B]/10" : "text-[#F06972] bg-[#F06972]/10";
      const icon = isCorrect ? getIcon('Check', { size: 20 }) : getIcon('X', { size: 20 });

      feedbackContent = `
        <div class="mt-4 animate-in slide-in-from-bottom-4 fade-in">
          <div class="p-6 rounded-2xl mb-4 text-md font-bold flex items-center gap-3 ${bannerStyle}">
            ${getIcon('Info', { size: 20 })}
            ${isCorrect ? "Jawapan anda betul!" : "Jawapan kurang tepat."}
          </div>
        </div>
      `;
    }

    content.innerHTML = `
    <div class="max-w-6xl w-full"> 
           <!--Progress Bar and Timer-->
           <div class="mb-8 flex items-center gap-4 px-4">
             <div class="flex-1 h-2 bg-[#529FBE]/25 rounded-full overflow-hidden">
               <div 
                 class="h-full bg-[#529FBE] transition-all duration-500 ease-out" 
                 style="width: ${((window.quizCurrentQ + 1) / QUIZ_QUESTIONS.length) * 100}%"
               ></div>
             </div>
             <span class="text-xs font-bold text-gray-400 whitespace-nowrap">
               ${window.quizCurrentQ + 1} / ${QUIZ_QUESTIONS.length}
             </span>
             <div id="quiz-timer-display" class="border-black border-4 px-3 py-1 rounded-full text-2xl font-bold min-w-[3rem] text-center transition-opacity duration-300 ${window.quizShowFeedback ? 'opacity-30 bg-gray-200 text-gray-500' : 'bg-[#F6AE4F] text-black'}">
               ${window.quizTimeLeft}s
             </div>
           </div>

           <div class="bg-white rounded-[2.5rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] border-4 border-black overflow-hidden min-h-[500px] flex flex-col md:flex-row">
              <!-- Left Panel: Question -->
              <div class="w-full md:w-1/3 p-10 bg-[#71B17B] border-r-4 border-black text-white flex flex-col justify-center relative overflow-hidden">
                <div class="absolute top-0 right-0 p-10 opacity-10">
                    ${getIcon('HelpCircle', { size: 200 })}
                </div>
                <span class="text-xs font-black text-black/50 uppercase tracking-[0.2em] mb-4 relative z-10">Soalan ${window.quizCurrentQ + 1}</span>
                <h3 class="text-3xl font-black leading-tight relative z-10">${question.question}</h3>
              </div>

              <!-- Right Panel: Matching Grid -->
              <div class="w-full md:w-2/3 p-10 pt-8 flex flex-col relative bg-white">
                <div class="overflow-x-auto flex-1">
                  <table class="w-full border-collapse">
                    <thead>
                      <tr>
                        <th class="p-4 text-left font-black text-black uppercase tracking-wider w-1/3 border-b-2 border-black/10">Radas Makmal</th>
                        ${question.columns.map(col => `
                          <th class="p-4 text-center font-black text-black uppercase tracking-wider align-top text-xs border-b-2 border-black/10">
                            ${col}
                          </th>
                        `).join('')}
                      </tr>
                    </thead>
                    <tbody>
                      ${question.rows.map((row, rIdx) => `
                        <tr class="hover:bg-gray-50 transition-colors">
                          <td class="p-4 border-b border-black/5 font-bold text-black">${row}</td>
                          ${question.columns.map((col, cIdx) => {
      const isSelected = window.quizMatchingAnswers[rIdx] === cIdx;
      const isCorrectCell = window.quizShowFeedback && question.correctMapping[rIdx] === cIdx;
      const isWrongCell = window.quizShowFeedback && isSelected && !isCorrectCell;

      let cellClass = "rounded-lg border-2";
      if (isCorrectCell) cellClass = "bg-[#71B17B] border-[#71B17B] shadow-sm";
      else if (isWrongCell) cellClass = "bg-[#F06972] border-[#F06972] shadow-sm";
      else if (isSelected) cellClass = "bg-black border-black shadow-md scale-110";
      else cellClass = "bg-gray-50 border-gray-200 hover:border-black hover:bg-white";

      return `
                            <td class="p-4 border-b border-black/5 text-center">
                              <button 
                                data-row="${rIdx}" data-col="${cIdx}"
                                ${window.quizShowFeedback ? 'disabled' : ''}
                                class="w-10 h-10 inline-flex items-center justify-center transition-all duration-200 ${cellClass}"
                              >
                                ${isCorrectCell ? getIcon('Check', { size: 20, className: 'text-white' }) :
          isSelected ? (window.quizShowFeedback && !isCorrectCell ? getIcon('X', { size: 20, className: 'text-white' }) : getIcon('Check', { size: 20, className: 'text-white' })) : ''}
                              </button>
                            </td>
                          `;
    }).join('')}
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>

                <div class="mt-6 flex items-center gap-3 text-xs font-bold text-black/40">
                    <div class="w-4 h-4 rounded-full border-2 border-black/20"></div>
                    <span>Sila tanda <b>(✔)</b> pada fungsi yang betul bagi setiap radas.</span>
                </div>

                <!-- Action Section -->
                <div class="mt-8">
                  ${feedbackContent}

                  ${window.quizShowFeedback ? `
                     <button 
                       id="btn-next"
                       class="w-full py-5 bg-[#F06972] border-4 border-black text-white rounded-2xl font-black text-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-3"
                     >
                       ${window.quizCurrentQ < QUIZ_QUESTIONS.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan'} ${getIcon('ChevronRight', { size: 24 })}
                     </button>
                  ` : `
                     <button 
                       id="btn-check"
                       class="w-full py-5 bg-black border-4 border-black text-white rounded-2xl font-black text-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-3 disabled:opacity-30 disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-none"
                       ${Object.keys(window.quizMatchingAnswers).length < question.rows.length ? 'disabled' : ''}
                     >
                       Semak Jawapan ${getIcon('CheckCircle', { size: 24 })}
                     </button>
                  `}
                </div>
              </div>
           </div>
       </div>
    `;

    // Event listeners
    content.querySelectorAll('button[data-row]').forEach(btn => {
      btn.addEventListener('click', () => handleMatchingSelect(parseInt(btn.dataset.row), parseInt(btn.dataset.col)));
    });

    if (content.querySelector('#btn-check')) {
      content.querySelector('#btn-check').addEventListener('click', submitMatchingAnswer);
    }
    if (content.querySelector('#btn-next')) {
      content.querySelector('#btn-next').addEventListener('click', nextQuestion);
    }
  };

  const renderQuestion = () => {
    const question = QUIZ_QUESTIONS[window.quizCurrentQ];
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-[url('src/bg/bg4.png')] bg-cover bg-center flex items-center justify-center";

    if (question.type === 'matching') {
      renderMatchingQuestion(question, content);
      return content;
    }

    content.innerHTML = `
    <div class="max-w-5xl w-full" >
           <!--Progress Bar and Timer-->
           <div class="mb-8 flex items-center gap-4 px-4">
             <div class="flex-1 h-2 bg-[#529FBE]/25 rounded-full overflow-hidden">
               <div 
                 class="h-full bg-[#529FBE] transition-all duration-500 ease-out" 
                 style="width: ${((window.quizCurrentQ + 1) / QUIZ_QUESTIONS.length) * 100}%"
               ></div>
             </div>
             <span class="text-xs font-bold text-gray-400 whitespace-nowrap">
               ${window.quizCurrentQ + 1} / ${QUIZ_QUESTIONS.length}
             </span>
             <div id="quiz-timer-display" class="border-black border-4 px-3 py-1 rounded-full text-2xl font-bold min-w-[3rem] text-center transition-opacity duration-300 ${window.quizShowFeedback ? 'opacity-30 bg-gray-200 text-gray-500' : 'bg-[#F6AE4F] text-black'}">
               ${window.quizTimeLeft}s
             </div>
           </div>

           <div class="bg-white rounded-[2.5rem] shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] border-4 border-black overflow-hidden flex flex-col md:flex-row min-h-[450px]">
             <!-- Left Panel: Question -->
             <div class="w-full md:w-1/2 p-12 bg-[#71B17B] border-r-4 border-black text-white flex flex-col justify-center relative overflow-hidden">
                <div class="absolute top-0 right-0 p-10 opacity-10">
                    ${getIcon('HelpCircle', { size: 240 })}
                </div>
                <span class="text-xs font-black text-black/50 uppercase tracking-[0.2em] mb-4 relative z-10">Soalan ${window.quizCurrentQ + 1}</span>
                <h3 class="text-3xl md:text-4xl font-black leading-tight relative z-10">
                  ${question.question}
                </h3>
             </div>

             <!-- Right Panel: Options -->
             <div id="options-container" class="w-full md:w-1/2 p-12 flex flex-col justify-center bg-white">
               <div class="space-y-4">
                 ${question.options.map((opt, idx) => {
      let stateStyle = "border-black border-4 hover:bg-gray-50 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]";
      if (window.quizShowFeedback) {
        if (idx === question.correctIndex) stateStyle = "border-[#71B17B] bg-[#71B17B]/10 text-[#71B17B] shadow-sm";
        else if (idx === window.quizSelectedOption) stateStyle = "border-[#F06972] bg-[#F06972]/10 text-[#F06972] shadow-sm";
        else stateStyle = "border-black border-2 text-black opacity-30 shadow-none grayscale";
      }

      return `
                     <button
                       data-idx="${idx}"
                       ${window.quizShowFeedback ? 'disabled' : ''}
                       class="w-full text-left p-6 rounded-2xl border-4 font-black transition-all duration-200 flex items-center justify-between group ${stateStyle}"
                     >
                       <span class="text-xl">${opt}</span>
                       <div class="p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                         ${window.quizShowFeedback && idx === question.correctIndex ? getIcon('Check', { size: 24, className: 'text-[#71B17B]' }) : ''}
                         ${window.quizShowFeedback && idx === window.quizSelectedOption && idx !== question.correctIndex ? getIcon('X', { size: 24, className: 'text-[#F06972]' }) : ''}
                         ${!window.quizShowFeedback ? getIcon('ChevronRight', { size: 24, className: 'text-black/20' }) : ''}
                       </div>
                     </button>
                   `;
    }).join('')}
               </div>

               ${window.quizShowFeedback ? `
                 <div class="mt-8 animate-in slide-in-from-bottom-4 fade-in">
                   <div class="p-6 rounded-2xl mb-6 text-md font-bold flex items-center gap-3 ${window.quizSelectedOption === question.correctIndex ? 'text-[#71B17B] bg-[#71B17B]/10' : 'text-[#F06972] bg-[#F06972]/10'}">
                     ${getIcon('Info', { size: 20 })}
                     ${window.quizSelectedOption === question.correctIndex ? "Jawapan anda betul!" : "Jawapan kurang tepat."}
                   </div>
                    <button 
                      id="btn-next"
                      class="w-full py-5 bg-[#F06972] border-4 border-black text-white rounded-2xl font-black text-xl hover:translate-x-1 hover:translate-y-1 hover:shadow-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center justify-center gap-3"
                    >
                      ${window.quizCurrentQ < QUIZ_QUESTIONS.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan'} ${getIcon('ChevronRight', { size: 24 })}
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

  // Start timer effect if we are rendering a active question
  // We use setTimeout to defer it slightly so it doesn't block rendering or get cleared immediately
  if (window.quizGameState === 'playing' && !window.quizShowFeedback) {
    setTimeout(startTimer, 0);
  }

  return ModernShell({
    children: currentView,
    onHome, onBack,
    canGoBack: window.quizGameState === 'intro' ? false : canGoBack,
    showHome: window.quizGameState === 'intro' ? false : true,
    title: window.quizGameState === 'finished' ? "Keputusan" : "Penilaian Formatif",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    onTitle
  });
};
