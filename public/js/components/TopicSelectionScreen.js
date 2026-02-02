window.TopicSelectionScreen = function ({ onSelectTopic, onHome, onBack, canGoBack, breadcrumbs, onTitle }) {
  const ModernShell = window.ModernShell;
  const LEVEL_3_TOPICS = window.LEVEL_3_TOPICS;
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center overflow-y-auto ";
    content.style.backgroundImage = "url('src/bg/bg3.png')";
    content.style.backgroundSize = "cover";
    content.style.backgroundPosition = "center";
    content.style.backgroundRepeat = "no-repeat";


    const THEME_COLOR = '#71B17B';
    const THEME_COLOR_2 = '#F16B72';

    content.innerHTML = `
        <div class="w-full max-w-6xl">
          <div class="text-center mb-24 animate-in fade-in slide-in-from-bottom-4">
            <span class="text-xs font-bold text-black uppercase tracking-widest mb-4 block">Indeks Bab 1</span>
            <h2 class="text-4xl md:text-5xl font-black text-[#F6AE4F] mb-6">Pilih Topik Pembelajaran</h2>
            <div class="h-1 w-20 bg-[#F06972] mx-auto"></div>
          </div>

          <div id="topics-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${LEVEL_3_TOPICS.map((topic) => `
              <button
                data-id="${topic.id}"
                class="group relative flex flex-col p-8 rounded-[2rem] transition-all duration-500 overflow-hidden text-left bg-white border-4 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                style="min-height: 240px; border-color: ${THEME_COLOR}; color: ${THEME_COLOR}"
              >
                <!-- Watermark Number -->
                <span class="absolute bottom-4 right-2 text-8xl font-black tracking-tighter select-none pointer-events-none text-black opacity-[0.05] group-hover:opacity-[0.10] scale-110 group-hover:scale-125 transition-all duration-700">
                  ${topic.number} 
                </span>

                <!-- Header: Badge & Status -->
                <div class="flex justify-between items-start mb-6 relative z-10">
                  <span class="px-2.5 py-1 rounded-md text-[10px] font-black tracking-widest uppercase text-white" style="background-color: ${THEME_COLOR_2}">
                    TOPIK ${topic.number}
                  </span>
                  <div class="flex items-center gap-1.5">
                    <span class="relative flex h-2 w-2">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style="background-color: ${THEME_COLOR}"></span>
                      <span class="relative inline-flex rounded-full h-2 w-2" style="background-color: ${THEME_COLOR}"></span>
                    </span>
                  </div>
                </div>

                <!-- Title -->
                <h3 class="text-xl font-black leading-tight relative z-10 pr-4 text-gray-900 group-hover:text-black transition-colors">
                  ${topic.title}
                </h3>

                <!-- Focus Area (Mini) -->
                <div class="mt-4 space-y-1 relative z-10 opacity-60 group-hover:opacity-100 transition-opacity">
                   <p class="text-[9px] text-gray-500 uppercase font-black tracking-wider">Fokus Utama:</p>
                   <p class="text-[10px] text-gray-600 font-bold leading-tight line-clamp-1 italic">Pengenalan & Aplikasi Praktikal</p>
                </div>

                <!-- Action Footer -->
                <div class="mt-auto pt-4 flex items-center gap-2 text-[10px] font-black transition-all relative z-10 uppercase group-hover:gap-4 text-gray-900">
                  Mula Belajar <span class="rotate-180 transition-transform inline-block group-hover:-translate-x-1">${getIcon('ChevronLeft', { size: 20 })}</span>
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
    title: "Pilih Topik",
    breadcrumbs: breadcrumbs,
    showSidebar: true, // Uses global sidebar state
    showSidebar: true, // Uses global sidebar state
    onSelectTopic,
    onTitle
  });
};
