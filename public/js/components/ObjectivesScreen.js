window.ObjectivesScreen = function ({ onNext, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle, activeSubChapterId }) {
  const ModernShell = window.ModernShell;
  const OBJECTIVES_LIST = window.OBJECTIVES_LIST;
  const getIcon = window.getIcon;
  const objData = window.CourseData?.objectives || {};

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 flex flex-col md:flex-row h-full overflow-hidden";

    content.innerHTML = `
        <!-- Left: Intro / Header -->
        <div class="w-full md:w-[600px] bg-[#529FBE] p-12 flex flex-col justify-center border-b border-t border-black border-4">
          <span class="text-xl font-bold text-white uppercase tracking-widest mb-4">${objData.topicLabel || 'Topik 1.2'}</span>
          <h2 class="h2-section text-white mb-8 leading-none">
            ${(objData.screenTitle || 'Standard\nPembelajaran').replace('\n', '<br/>')}
          </h2>
          <div class="w-16 h-2 bg-[#F06972] border-black border-2 mb-8"></div>
          <p class="text-white text-xl leading-relaxed font-medium">
            ${objData.introText || 'Objektif pembelajaran bagi bab ini merangkumi pengenalan radas, simbol amaran, dan langkah keselamatan.'}
          </p>
        </div>

        <!-- Right: Objectives List -->
        <div class="flex-1 p-12 md:p-12 flex flex-col justify-center relative overflow-y-auto"
          style="background-image: url('src/bg/bg1.png'); background-size: cover; background-position: center; background-repeat: no-repeat;">
          <div class="max-w-3xl space-y-10">
            ${OBJECTIVES_LIST.map((obj, i) => `
              <div class="flex gap-6 items-start group animate-in slide-in-from-right" style="animation-delay: ${i * 100}ms">
                <div class="flex-shrink-0 w-3 h-3 mt-2.5 rounded-full bg-[#71B17B] group-hover:scale-150 transition-transform duration-300"></div>
                <p class="text-xl md:text-xl text-black font-bold leading-tight tracking-tight group-hover:text-black transition-colors">
                  ${obj}
                </p>
              </div>
            `).join('')}
            <div class="pt-8">
              <button id="next-btn"
                class="px-12 py-5 bg-[#F06972] text-black font-bold rounded-full border-black border-4 transition-all flex items-center justify-center gap-3 text-lg shadow-lg hover:translate-x-2 w-full md:w-auto hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Mula Video Intro ${getIcon('ChevronRight', { size: 20 })}
              </button>
            </div>
          </div>
        </div>
    `;

    content.querySelector('#next-btn').addEventListener('click', onNext);

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: "Standard Pembelajaran",
    breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    activeSubChapterId,
    onTitle,
    showHome: false
  });
};
