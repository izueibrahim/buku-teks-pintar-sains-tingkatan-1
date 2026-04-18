window.TopicSelectionScreen = function ({ onSelectTopic, onHome, onBack, canGoBack, breadcrumbs, onTitle, activeSubChapterId, nextModule }) {
  const ModernShell = window.ModernShell;
  const LEVEL_3_TOPICS = DataService.level3Topics;
  const getIcon = window.getIcon;
  const t = (key) => window.LanguageService.t(key);

  // ... (rest of renderContent)

  const renderContent = () => {
    // ... existing implementation ...
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center overflow-y-auto ";
    content.style.backgroundImage = "url('src/bg/bg3.png')";
    content.style.backgroundSize = "cover";
    content.style.backgroundPosition = "center";
    content.style.backgroundRepeat = "no-repeat";

    const getLocalizedTopicTitle = (topic) => {
      const key = `chapters.s${topic.id.replace(/\./g, '_')}`;
      const trans = t(key);
      return trans !== key ? trans : topic.title;
    };

    const THEME_COLOR = '#71B28C'; // Green border from image
    const THEME_COLOR_2 = '#F16B72'; // Pink badge from image

    content.innerHTML = `
        <div class="w-full max-w-6xl">
          <div class="text-center mb-24 animate-in fade-in slide-in-from-bottom-4">
            <span class="text-xs font-bold text-black uppercase tracking-widest mb-4 block">
              ${nextModule === 'activity' ? t('topic_selection.breadcrumb_activity') : t('topic_selection.breadcrumb_watch')} BAB 2
            </span>
            <h2 class="text-4xl md:text-5xl font-black text-[#F6AE4F] mb-6">${t('topic_selection.heading')}</h2>
            <div class="h-1 w-20 bg-[#F06972] mx-auto"></div>
          </div>

          <div id="topics-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${LEVEL_3_TOPICS.map((topic) => `
              <button
                data-id="${topic.id}"
                class="group relative flex flex-col p-8 rounded-[2.5rem] transition-all duration-500 overflow-hidden text-left bg-white border-[3px] hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                style="min-height: 260px; border-color: ${THEME_COLOR}; color: ${THEME_COLOR}"
              >
                <!-- Watermark Number -->
                <span class="absolute bottom-2 right-2 text-8xl font-black tracking-tighter select-none pointer-events-none text-black opacity-[0.03] group-hover:opacity-[0.05] transition-all duration-700">
                  ${topic.number} 
                </span>

                <div class="flex justify-between items-start mb-6 relative z-10">
                  <span class="px-4 py-1.5 rounded-lg text-xs font-black tracking-widest uppercase text-white shadow-sm" style="background-color: ${THEME_COLOR_2}">
                    ${t('toc.badge_topik')} ${topic.number}
                  </span>
                  <div class="flex items-center gap-1.5">
                    <span class="relative flex h-3 w-3">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-20" style="background-color: ${THEME_COLOR}"></span>
                      <span class="relative inline-flex rounded-full h-3 w-3" style="background-color: ${THEME_COLOR}"></span>
                    </span>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="text-xl font-black leading-tight relative z-10 pr-4 text-gray-900 group-hover:text-black transition-colors">
                  ${getLocalizedTopicTitle(topic)}
                </h3>

                <!-- Action Footer -->
                <div class="mt-auto pt-4 flex items-center gap-2 text-[11px] font-black transition-all relative z-10 uppercase group-hover:gap-3 text-black">
                  ${nextModule === 'activity' ? t('menu.action_activity') : t('menu.action_watch')} 
                  <span class="transition-transform inline-block group-hover:translate-x-1">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
    `;

    content.querySelectorAll('button[data-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = LEVEL_3_TOPICS.find(t => t.id === btn.dataset.id);
        onSelectTopic(topic);
      });
    });

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: t('topic_selection.heading'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    activeTopicId: null, // Force cleanup of active state
    activeSubChapterId, // Pass context
    onSelectTopic,
    onTitle
  });
};
