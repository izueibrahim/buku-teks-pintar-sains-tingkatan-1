window.InteractiveScreen = function ({ onHome, onBack, canGoBack, selectedTopic, onSelectTopic, breadcrumbs, onTitle }) {
  const ModernShell = window.ModernShell;
  const ACTIVITY_DATA = DataService.activityData;
  const getIcon = window.getIcon;
  const t = (key) => window.LanguageService.t(key);

  // Static step for this POC, but could be managed more dynamically
  if (window.currentActivityStep === undefined) {
    window.currentActivityStep = 0;
  }
  if (window.activityFeedback === undefined) {
    window.activityFeedback = null;
  }

  const handleAnswer = (userSaysYes) => {
    const isCorrect = userSaysYes === ACTIVITY_DATA[window.currentActivityStep].correct;
    window.activityFeedback = isCorrect ? 'correct' : 'wrong';
    window.app.render();
  };

  const nextStep = () => {
    window.activityFeedback = null;
    if (window.currentActivityStep < ACTIVITY_DATA.length - 1) {
      window.currentActivityStep++;
    } else {
      alert(t('activity.interactive_finish_alert'));
      window.currentActivityStep = 0;
      onBack();
    }
    window.app.render();
  };

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-gray-50 flex items-center justify-center h-full";

    const currentData = ACTIVITY_DATA[window.currentActivityStep];
    const feedback = window.activityFeedback;

    content.innerHTML = `
        <div class="max-w-4xl w-full bg-white rounded-[3rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
          <div class="w-full md:w-1/2 bg-gray-100 flex items-center justify-center relative p-10">
             <div class="text-gray-300 font-black text-3xl tracking-widest">${t('activity.interactive_placeholder_img')}</div>
             ${feedback ? `
               <div class="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in">
                  <div class="flex flex-col items-center gap-4 ${feedback === 'correct' ? 'text-black' : 'text-gray-400'}">
                    ${feedback === 'correct' ? getIcon('Check', { size: 80 }) : getIcon('X', { size: 80 })}
                    <span class="font-black text-2xl tracking-widest">${feedback === 'correct' ? t('activity.interactive_correct') : t('activity.interactive_wrong')}</span>
                  </div>
               </div>
             ` : ''}
          </div>
          <div class="w-full md:w-1/2 p-10 flex flex-col justify-center">
            <div class="mb-auto"><span class="text-xs font-bold text-gray-400 uppercase tracking-widest">${t('activity.interactive_situation_label')} ${window.currentActivityStep + 1}</span></div>
            <h3 class="h3-subsection text-gray-900 mb-10 leading-tight">"${currentData.question}"</h3>
            ${!feedback ? `
              <div class="grid grid-cols-2 gap-4">
                <button id="btn-yes" class="py-5 rounded-2xl border-2 border-gray-100 hover:border-black hover:bg-black hover:text-white font-bold transition-all">${t('activity.interactive_yes')}</button>
                <button id="btn-no" class="py-5 rounded-2xl border-2 border-gray-100 hover:border-black hover:bg-black hover:text-white font-bold transition-all">${t('activity.interactive_no')}</button>
              </div>
            ` : `
              <div class="animate-in slide-in-from-bottom-4">
                <p class="font-medium text-gray-600 mb-8 bg-gray-50 p-6 rounded-2xl">${currentData.feedback}</p>
                <button id="btn-next" class="w-full py-4 bg-black text-white rounded-2xl font-bold hover:bg-gray-800">${t('common.btn_next')}</button>
              </div>
            `}
          </div>
        </div>
    `;

    if (!feedback) {
      content.querySelector('#btn-yes').addEventListener('click', () => handleAnswer(true));
      content.querySelector('#btn-no').addEventListener('click', () => handleAnswer(false));
    } else {
      content.querySelector('#btn-next').addEventListener('click', nextStep);
    }

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: t('activity.interactive_shell_title'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    showSidebar: true,
    onSelectTopic,
    activeTopicId: selectedTopic?.id,
    onTitle
  });
};

    if (!feedback) {
      content.querySelector('#btn-yes').addEventListener('click', () => handleAnswer(true));
      content.querySelector('#btn-no').addEventListener('click', () => handleAnswer(false));
    } else {
      content.querySelector('#btn-next').addEventListener('click', nextStep);
    }

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: "Aktiviti: Bolehkah Ini Dilakukan?",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    showSidebar: true,
    onSelectTopic,
    activeTopicId: selectedTopic?.id,
    onTitle
  });
};
