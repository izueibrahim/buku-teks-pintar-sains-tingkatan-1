window.TocScreen = function ({ onSelectChapter, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId }) {
  const ModernShell = window.ModernShell;
  const CHAPTERS = window.CHAPTERS;
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center";

    content.innerHTML = `
        <div class="w-full max-w-6xl">
          <div class="text-center mb-12 animate-in fade-in slide-in-from-bottom-4">
            <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 block">Kandungan Buku Pintar</span>
            <h2 class="h2-section text-gray-900 mb-6">Pilih Bab Pembelajaran</h2>
            <div class="h-1 w-20 bg-black mx-auto"></div>
          </div>

          <div id="chapters-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${CHAPTERS.map((chap) => `
              <button
                data-id="${chap.id}"
                ${chap.locked ? 'disabled' : ''}
                class="card-interactive-md group ${chap.locked ? 'opacity-60 cursor-not-allowed !bg-gray-50' : ''}"
              >
                <div class="flex justify-between items-start w-full">
                  <span class="text-xs font-black uppercase tracking-wider px-2 py-1 rounded-md ${chap.locked ? 'bg-gray-200 text-gray-500' : 'bg-black text-white'}">
                    BAB ${chap.number}
                  </span>
                  ${chap.locked ? getIcon('Lock', { size: 16, className: 'text-gray-300' }) : ''}
                </div>
                
                <h3 class="h3-subsection mt-3 text-left ${chap.locked ? 'text-gray-400' : 'text-gray-900'}">
                  ${chap.title}
                </h3>
                
                ${!chap.locked ? `
                  <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span class="rotate-180 inline-block text-black">${getIcon('ArrowLeft', { size: 18 })}</span>
                  </div>
                ` : ''}
              </button>
            `).join('')}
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
    activeTopicId
  });
};
