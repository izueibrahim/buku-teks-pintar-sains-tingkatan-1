window.TopicSelectionScreen = function ({ onSelectTopic, onHome, onBack, canGoBack, breadcrumbs }) {
  const ModernShell = window.ModernShell;
  const LEVEL_3_TOPICS = window.LEVEL_3_TOPICS;
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center overflow-y-auto";

    content.innerHTML = `
        <div class="w-full max-w-6xl">
          <div class="text-center mb-12 animate-in fade-in slide-in-from-bottom-4">
            <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 block">Indeks Bab 1</span>
            <h2 class="h2-section text-gray-900 mb-6">Pilih Topik Pembelajaran</h2>
            <div class="h-1 w-20 bg-black mx-auto"></div>
          </div>

          <div id="topics-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${LEVEL_3_TOPICS.map((topic) => `
              <button
                data-id="${topic.id}"
                class="card-interactive-md group"
              >
                <div class="relative z-10 flex flex-col h-full w-full justify-between">
                  <div class="mb-4">
                    <span class="text-[10px] font-black text-white bg-black px-2 py-1 rounded mb-2 inline-block">
                      ${topic.number}
                    </span>
                    <h3 class="h3-subsection text-gray-900 leading-tight mt-2 group-hover:text-black">
                      ${topic.title}
                    </h3>
                  </div>
                  
                  <div class="mt-auto space-y-1.5">
                     <div class="h-px w-8 bg-gray-100 mb-3"></div>
                     <p class="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Fokus Utama:</p>
                     <ul class="space-y-1">
                        <li class="text-[11px] text-gray-600 font-medium leading-tight line-clamp-1 flex items-center gap-1.5">
                           <div class="w-1 h-1 bg-gray-300 rounded-full flex-shrink-0"></div>
                           Pengenalan Konsep
                        </li>
                        <li class="text-[11px] text-gray-600 font-medium leading-tight line-clamp-1 flex items-center gap-1.5">
                           <div class="w-1 h-1 bg-gray-300 rounded-full flex-shrink-0"></div>
                           Aplikasi Praktikal
                        </li>
                     </ul>
                  </div>

                  <div class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <span class="rotate-180 inline-block text-black">${getIcon('ArrowLeft', { size: 16 })}</span>
                  </div>
                </div>
                <div class="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-[4rem] -mr-8 -mt-8 z-0 transition-colors group-hover:bg-gray-100"></div>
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
    title: "Pilih Topik",
    breadcrumbs: breadcrumbs,
    showSidebar: true, // Uses global sidebar state
    onSelectTopic
  });
};
