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
    window.app.render();
  };

  const startQuiz = () => {
    window.quizGameState = 'playing';
    window.app.render();
  };

  const renderIntro = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 bg-[url('src/bg/bg2.png')] bg-cover bg-center flex flex-col items-center justify-center";

    content.innerHTML = `
              <div class="text-center max-w-2xl animate-in fade-in slide-in-from-bottom-4" >
         <div class="w-24 h-24 bg-[#F06972] border-4 border-black rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl">
           ${getIcon('ClipboardCheck', { size: 48, className: 'text-white' })}
         </div>
         
         <span class="text-xs font-bold text-black uppercase tracking-widest mb-4 block">Modul Penilaian</span>
         <h2 class="h2-section text-black mb-6">Uji Kefahaman Anda</h2>
         <p class="text-xl text-black font-medium mb-12 leading-relaxed">
           Jawab soalan-soalan berikut untuk menguji sejauh mana anda memahami topik ini. Pilih jawapan yang paling tepat.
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
             class="px-10 py-5 rounded-full bg-[#F06972] border-black border-4 text-white text-lg font-bold hover:bg-[#F06972] flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all"
           >
             Mula Penilaian ${getIcon('ChevronRight', { size: 20 })}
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
    content.className = "flex-1 p-8 bg-white flex flex-col items-center justify-center";

    content.innerHTML = `
    <div class="text-center animate-in zoom-in" >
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

  const renderMatchingQuestion = (question, content) => {
    const isCorrect = Object.keys(question.correctMapping).every(rowKey =>
      window.quizMatchingAnswers[rowKey] === question.correctMapping[rowKey]
    );

    let feedbackContent = '';
    if (window.quizShowFeedback) {
      if (isCorrect) {
        feedbackContent = `
    <div class="animate-in slide-in-from-bottom-4 fade-in bg-white p-6 rounded-2xl border-l-4 border-green-500 shadow-sm mt-6" >
             <div class="flex items-center gap-3 mb-4">
                <div class="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                  ${getIcon('Check', { size: 18, className: 'text-white' })}
                </div>
                <h3 class="font-bold text-xl text-green-700">JAWAPAN BETUL</h3>
             </div>
             
             <ul class="space-y-3 mb-6">
               ${question.rows.map((row, idx) => `
                 <li class="flex items-center gap-2 text-lg font-medium text-gray-700">
                   <span class="w-2 h-2 bg-black rounded-full"></span>
                   ${row} &rarr; <span class="font-bold">${question.columns[question.correctMapping[idx]]}</span>
                 </li>
               `).join('')}
             </ul>
         </div>
    `;
      } else {
        feedbackContent = `
    <div class="animate-in slide-in-from-bottom-4 fade-in bg-white p-6 rounded-2xl border-l-4 border-red-500 shadow-sm mt-6" >
             <div class="flex items-center gap-3 mb-4">
                <div class="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                  ${getIcon('X', { size: 18, className: 'text-white' })}
                </div>
                <h3 class="font-bold text-xl text-red-700">Jika SALAH X</h3>
             </div>
             
             <div class="mb-4">
               <h4 class="font-bold text-gray-900 mb-2">Cuba lagi!</h4>
               <p class="text-gray-600 leading-relaxed">
                 Silinder penyukat digunakan untuk mengukur isipadu cecair, penunu Bunsen untuk memanaskan bahan, dan bikar untuk menyimpan bahan semasa eksperimen.
               </p>
             </div>
             
             <div class="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3 items-start">
               ${getIcon('AlertTriangle', { size: 20, className: 'text-yellow-600 mt-1' })}
               <div>
                  <span class="font-bold text-yellow-800 block italic">Nota:</span>
                  <p class="text-yellow-900 text-sm">Murid <span class="font-bold">tidak perlu menjawab semula</span>, hanya klik <span class="font-bold">NEXT</span>.</p>
               </div>
             </div>
         </div>
    `;
      }
    }

    content.innerHTML = `
    <div class="max-w-4xl w-full" >
           <!--Progress Bar and Timer-->
           <div class="mb-8 flex items-center gap-4">
             <div class="flex-1 h-2 bg-black rounded-full overflow-hidden">
               <div 
                 class="h-full bg-black transition-all duration-500 ease-out" 
                 style="width: ${((window.quizCurrentQ + 1) / QUIZ_QUESTIONS.length) * 100}%"
               ></div>
             </div>
             <span class="text-xs font-bold text-black whitespace-nowrap">
               ${window.quizCurrentQ + 1} / ${QUIZ_QUESTIONS.length}
             </span>
             <div id="quiz-timer-display" class="bg-gray-100 px-3 py-1 rounded-full text-sm font-bold text-black min-w-[3rem] text-center">
               ${window.quizTimeLeft}s
             </div>
           </div>

           <div class="bg-white rounded-[2.5rem] shadow-xl border border-black overflow-hidden min-h-[500px] flex flex-col">
              <!-- Question Header -->
              <div class="p-8 pb-4">
                <h3 class="h3-section text-gray-900 mb-2">${question.question}</h3>
              </div>

              <!-- Matching Grid -->
              <div class="p-8 pt-4 overflow-x-auto">
                <table class="w-full min-w-[600px] border-black border-collapse">
                  <thead>
                    <tr>
                      <th class="p-4 text-left border-b-2 border-black font-bold text-gray-900 w-1/4">Radas Makmal</th>
                      ${question.columns.map(col => `
                        <th class="p-4 text-center border-b-2 border-black font-bold text-gray-900 w-1/4 align-top text-sm uppercase tracking-wide">
                          ${col}
                        </th>
                      `).join('')}
                    </tr>
                  </thead>
                  <tbody>
                    ${question.rows.map((row, rIdx) => `
                      <tr class="hover:bg-gray-100 transition-colors">
                        <td class="p-4 border-b border-gray-100 font-medium text-black">${row}</td>
                        ${question.columns.map((col, cIdx) => {
      const isSelected = window.quizMatchingAnswers[rIdx] === cIdx;
      const isCorrectCell = window.quizShowFeedback && question.correctMapping[rIdx] === cIdx;
      const isWrongCell = window.quizShowFeedback && isSelected && !isCorrectCell;

      let cellClass = "border border-gray-200 rounded lg";
      if (isCorrectCell) cellClass = "bg-green-500 border-green-500";
      else if (isWrongCell) cellClass = "bg-red-200 border-red-300";
      else if (isSelected) cellClass = "bg-black border-black";
      else cellClass = "bg-gray-100 border-gray-200 hover:border-gray-400";

      return `
                            <td class="p-4 border-b border-gray-100 text-center">
                              <button 
                                data-row="${rIdx}" data-col="${cIdx}"
                                ${window.quizShowFeedback ? 'disabled' : ''}
                                class="w-8 h-8 rounded shadow-sm inline-flex items-center justify-center transition-all duration-200 ${cellClass}"
                              >
                                ${isCorrectCell ? getIcon('Check', { size: 16, className: 'text-white' }) :
          isSelected ? (window.quizShowFeedback && !isCorrectCell ? '' : getIcon('Check', { size: 16, className: 'text-white' })) : ''}
                              </button>
                            </td>
                          `;
    }).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
                
                <div class="mt-4 flex gap-4 text-sm text-gray-500">
                  <div class="flex items-center gap-2">
                    <span class="w-4 h-4 rounded-full border-2 border-gray-400"></span> 
                    <span>Murid perlu <b>tanda (✔)</b> pada kotak yang betul</span>
                  </div>
                  <div class="flex items-center gap-2 text-red-500">
                    ${getIcon('X', { size: 14 })} <span>Tiada drag</span>
                  </div>
                   <div class="flex items-center gap-2 text-red-500">
                    ${getIcon('X', { size: 14 })} <span>Tiada auto-submit</span>
                  </div>
                </div>
              </div>

              <!-- Feedback Section -->
              <div class="p-8 bg-gray-50 border-t border-gray-100">
                ${feedbackContent}

                ${window.quizShowFeedback ? `
                   <button 
                     id="btn-next"
                     class="w-full mt-6 py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-lg"
                   >
                     ${window.quizCurrentQ < QUIZ_QUESTIONS.length - 1 ? 'Soalan Seterusnya' : 'Lihat Keputusan'} ${getIcon('ChevronRight', { size: 18 })}
                   </button>
                ` : `
                   <button 
                     id="btn-check"
                     class="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                     ${Object.keys(window.quizMatchingAnswers).length < question.rows.length ? 'disabled' : ''}
                   >
                     Semak Jawapan ${getIcon('CheckCircle', { size: 18 })}
                   </button>
                `}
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
    <div class="max-w-4xl w-full" >
           <!--Progress Bar and Timer-->
           <div class="mb-8 flex items-center gap-4">
             <div class="flex-1 h-2 bg-[#529FBE]/25 rounded-full overflow-hidden">
               <div 
                 class="h-full bg-[#529FBE] transition-all duration-500 ease-out" 
                 style="width: ${((window.quizCurrentQ + 1) / QUIZ_QUESTIONS.length) * 100}%"
               ></div>
             </div>
             <span class="text-xs font-bold text-gray-400 whitespace-nowrap">
               ${window.quizCurrentQ + 1} / ${QUIZ_QUESTIONS.length}
             </span>
             <div id="quiz-timer-display" class="bg-[#F6AE4F] border-black border-4 px-3 py-1 rounded-full text-2xl font-bold text-black min-w-[3rem] text-center">
               ${window.quizTimeLeft}s
             </div>
           </div>

           <div class="bg-white rounded-[2.5rem] shadow-xl border border-black border-4 overflow-hidden flex flex-col md:flex-row min-h-[400px]">
             <div class="w-full md:w-1/2 p-10 bg-[#71B17B] border-r-2 border-black text-white flex flex-col justify-center relative overflow-hidden">
                <span class="text-xs font-bold text-black uppercase tracking-widest mb-4 relative z-10"></span>
                <h3 class="h3-subsection leading-snug relative z-10">
                  ${question.question}
                </h3>
             </div>

             <div id="options-container" class="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
               <div class="space-y-4">
                 ${question.options.map((opt, idx) => {
      let stateStyle = "border-black border-4 hover:border-black hover:bg-[#71B17B]";
      if (window.quizShowFeedback) {
        if (idx === question.correctIndex) stateStyle = "border-[#71B17B] bg-[#71B17B]/10 text-[#71B17B]";
        else if (idx === window.quizSelectedOption) stateStyle = "border-[#F06972] bg-[#F06972]/10 text-[#F06972]";
        else stateStyle = "border-black border-2 text-black opacity-50";
      }

      return `
                     <button
                       data-idx="${idx}"
                       ${window.quizShowFeedback ? 'disabled' : ''}
                       class="w-full text-left p-5 rounded-2xl border-2 font-medium transition-all duration-200 flex items-center justify-between ${stateStyle}"
                     >
                       <span>${opt}</span>
                       ${window.quizShowFeedback && idx === question.correctIndex ? getIcon('Check', { size: 20, className: 'text-[#71B17B]' }) : ''}
                       ${window.quizShowFeedback && idx === window.quizSelectedOption && idx !== question.correctIndex ? getIcon('X', { size: 20, className: 'text-[#F06972]' }) : ''}
                     </button>
                   `;
    }).join('')}
               </div>

               ${window.quizShowFeedback ? `
                 <div class="mt-8 animate-in slide-in-from-bottom-4 fade-in">
                   <div class="p-4 rounded-xl mb-4 text-sm font-medium ${window.quizSelectedOption === question.correctIndex ? 'text-[#71B17B] bg-[#71B17B]/10' : 'text-[#F06972] bg-[#F06972]/10'}">
                     ${window.quizSelectedOption === question.correctIndex ? "Jawapan anda betul!" : "Jawapan kurang tepat."}
                   </div>
                    <button 
                      id="btn-next"
                      class="w-full py-4 bg-white border-black border-4 text-black rounded-xl font-bold hover:bg-[#F06972] hover:scale-105 shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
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
