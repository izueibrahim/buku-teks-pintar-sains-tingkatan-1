window.TocScreen = function ({ onSelectChapter, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const CHAPTERS = DataService.chapters;
  const getIcon = window.getIcon;

  // Slider state: page 0 = first 8 cards (Bab 1-8), page 1 = last page (Bab 9+)
  const CARDS_PER_PAGE = 8; // 2 rows × 4 columns
  if (window.tocSliderPage === undefined) window.tocSliderPage = 0;

  const totalPages = Math.ceil(CHAPTERS.length / CARDS_PER_PAGE);

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center";
    content.style.backgroundImage = "url('src/bg/bg3.png')";
    content.style.backgroundSize = "cover";
    content.style.backgroundPosition = "center";
    content.style.backgroundRepeat = "no-repeat";

    const currentPage = window.tocSliderPage;
    const startIdx = currentPage * CARDS_PER_PAGE;
    const pageChapters = CHAPTERS.slice(startIdx, startIdx + CARDS_PER_PAGE);

    const goToPage = (page) => {
      window.tocSliderPage = page;
      // Re-render only the content area to avoid full shell re-render
      const mainContent = document.querySelector('#main-content');
      if (mainContent) {
        mainContent.innerHTML = '';
        mainContent.appendChild(renderContent());
      }
    };

    const hasPrev = currentPage > 0;
    const hasNext = currentPage < totalPages - 1;

    // Build dot indicators
    const dotsHtml = Array.from({ length: totalPages }, (_, i) => `
      <button data-dot="${i}" class="toc-dot w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === currentPage ? 'bg-[#F06972] w-6' : 'bg-gray-300 hover:bg-gray-400'}"></button>
    `).join('');

    content.innerHTML = `
      <div class="w-full max-w-7xl">
        <div class="text-center mb-10 animate-in fade-in slide-in-from-bottom-4">
          <span class="text-xs font-bold text-2xl text-black uppercase tracking-widest mb-4 block">Kandungan Buku Pintar</span>
          <h2 class="text-4xl md:text-5xl font-black text-[#F6AE4F] mb-6">Pilih Bab</h2>
          <div class="h-1 w-20 bg-[#F06972] mx-auto"></div>
        </div>

        <!-- Slider wrapper -->
        <div class="relative">
          <!-- Prev Arrow -->
          <button id="toc-prev" class="absolute -left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white border-2 border-black shadow-md hover:bg-black hover:text-white transition-all ${hasPrev ? '' : 'opacity-30 cursor-not-allowed'}">
            ${getIcon('ChevronLeft', { size: 22 })}
          </button>

          <!-- Grid: 2 rows × 4 cols -->
          <div id="chapters-grid" class="grid grid-cols-4 grid-rows-2 gap-5 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${pageChapters.map((chap) => {
      const isLocked = chap.locked;
      const chapterNum = chap.number || chap.id;
      return `
                <button
                  data-id="${chap.id}"
                  ${isLocked ? 'disabled' : ''}
                  class="group relative flex flex-col p-6 rounded-2xl transition-all duration-300 overflow-hidden text-left ${isLocked ? 'bg-gray-50/50 border border-black-50 opacity-60 cursor-not-allowed' : 'bg-white border border-[#71B17B] border-4 text-[#71B17B] hover:border-[#71B17B] hover:shadow-xl hover:-translate-y-1 cursor-pointer'}"
                  style="min-height: 160px"
                >
                  <!-- Watermark Number -->
                  <span class="absolute bottom-4 right-2 text-9xl font-black tracking-tighter select-none pointer-events-none ${isLocked ? 'text-black opacity-[0.03]' : 'text-[#F06972] opacity-[0.20]'}">
                    ${chapterNum}
                  </span>

                  <!-- Header: Badge & Status -->
                  <div class="flex justify-between items-start mb-4 relative z-10">
                    <span class="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-widest uppercase ${isLocked ? 'bg-gray-200 text-gray-500' : 'bg-[#F06972] text-white'}">
                      Bab ${chapterNum}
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

          <!-- Next Arrow -->
          <button id="toc-next" class="absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-white border-2 border-black shadow-md hover:bg-black hover:text-white transition-all ${hasNext ? '' : 'opacity-30 cursor-not-allowed'}">
            ${getIcon('ChevronRight', { size: 22 })}
          </button>
        </div>

        <!-- Dot Pagination -->
        <div class="flex justify-center items-center gap-2 mt-8">
          ${dotsHtml}
        </div>
      </div>
    `;

    // Chapter card click listeners
    content.querySelectorAll('button[data-id]').forEach(btn => {
      const id = btn.getAttribute('data-id');
      const chapter = CHAPTERS.find(c => c.id === id);
      if (chapter && !chapter.locked) {
        btn.addEventListener('click', () => onSelectChapter(id));
      }
    });

    // Prev / Next arrow listeners
    const prevBtn = content.querySelector('#toc-prev');
    const nextBtn = content.querySelector('#toc-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (hasPrev) goToPage(currentPage - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (hasNext) goToPage(currentPage + 1);
      });
    }

    // Dot listeners
    content.querySelectorAll('.toc-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        const page = parseInt(dot.getAttribute('data-dot'), 10);
        goToPage(page);
      });
    });

    return content;
  };

  return ModernShell({
    children: renderContent(),
    showHome: false,
    onHome, onBack, canGoBack,
    breadcrumbs,
    showSidebar: false,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};
