window.TocScreen = function ({ onSelectChapter, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const CHAPTERS = DataService.chapters;
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center";
    content.style.backgroundImage = "url('src/bg/bg3.png')";
    content.style.backgroundSize = "cover";
    content.style.backgroundPosition = "center";
    content.style.backgroundRepeat = "no-repeat";

    content.innerHTML = `
        <div class="w-full max-w-7xl">
          <div class="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 ">
            <span class="text-xs font-bold text-2xl text-black uppercase tracking-widest mb-4 block">Kandungan Buku Pintar</span>
            <h2 class="text-4xl md:text-5xl font-black text-[#F6AE4F] mb-6">Pilih Topik</h2>
            <div class="h-1 w-20 bg-[#F06972] mx-auto"></div>
          </div>
          
          <div id="chapters-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${CHAPTERS.map((chap) => {
      const isLocked = chap.locked;
      const chapterNum = chap.id.includes('.') ? chap.id.split('.')[1] : chap.id;
      return `
                <button
                  data-id="${chap.id}"
                  ${isLocked ? 'disabled' : ''}
                  class="group relative flex flex-col p-6 rounded-2xl transition-all duration-300 overflow-hidden text-left ${isLocked ? 'bg-gray-50/50 border border-black-50 opacity-60 cursor-not-allowed' : 'bg-white border border-[#71B17B] border-4 text-[#71B17B] hover:border-[#71B17B] hover:shadow-xl hover:-translate-y-1 cursor-pointer'}"
                  style="min-height: 160px"
                >
                  <!-- Watermark Number -->
                  <span class="absolute bottom-4 right-2 text-9xl font-black tracking-tighter select-none pointer-events-none ${isLocked ? 'text-black opacity-[0.03] ' : 'text-[#F06972] opacity-[0.20]'}">
                    ${chapterNum} 
                  </span>

                  <!-- Header: Badge & Status -->
                  <div class="flex justify-between items-start mb-4 relative z-10">
                    <span class="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase ${isLocked ? 'bg-gray-200 text-gray-500' : 'bg-[#F06972] text-white'}">
                      Topik ${chap.id}
                    </span>
                    ${isLocked ?
          getIcon('Lock', { size: 14, className: 'text-gray-400' }) :
          `<div class="flex items-center gap-1.5">
                         <span class="relative flex h-2 w-2">
                           <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                           <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                         </span>
                      </div>`
        }
                  </div>

                  <!-- Title -->
                  <h3 class="text-lg font-bold leading-tight relative z-10 pr-4 ${isLocked ? 'text-gray-400' : 'text-black'}">
                    ${chap.title}
                  </h3>

                  <!-- Action Indicator (Active only) -->
                  ${!isLocked ? `
                    <div class="mt-auto pt-4 flex items-center gap-2 text-[10px] font-bold text-black transition-colors relative z-10 uppercase">
                      AKSES KANDUNGAN <span class="rotate-180 transition-transform inline-block">${getIcon('ArrowLeft', { size: 12 })}</span>
                    </div>
                  ` : ''}
                </button>
              `;
    }).join('')}
          </div>
        </div>
    `;

    content.querySelectorAll('button[data-id]').forEach(btn => {
      const id = btn.getAttribute('data-id');
      const chapter = CHAPTERS.find(c => c.id === id);
      if (!chapter.locked) {
        btn.addEventListener('click', () => onSelectChapter(id));
      }
    });

    return content;
  };

  return ModernShell({
    children: renderContent(),
    showHome: false,
    onHome, onBack, canGoBack,
    breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};
