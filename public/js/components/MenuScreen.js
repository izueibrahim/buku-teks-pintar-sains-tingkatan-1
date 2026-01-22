window.MenuScreen = function ({ selectedTopic, onNavigate, onHome, onBack, canGoBack, onSelectTopic, breadcrumbs }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  const menuCards = [
    { id: 'watch', title: 'Tonton & Pelajari', icon: getIcon('Monitor', { size: 24 }), items: ['Animasi', 'Kandungan'], desc: "Video animasi dan nota kandungan." },
    { id: 'activity', title: 'Aktiviti', icon: getIcon('Activity', { size: 24 }), items: ['Simulasi', 'Latihan'], desc: "Latihan simulasi interaktif." },
    { id: 'quiz', title: 'Penilaian', icon: getIcon('ClipboardCheck', { size: 24 }), items: ['Kuiz'], desc: "Uji kefahaman anda." },
    { id: 'summary_selection', title: 'Rumusan', icon: getIcon('FileText', { size: 24 }), items: ['Intipati', 'Glosari'], desc: "Ringkasan padat dan glosari." }
  ];

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-[1400px] mx-auto">
          <div class="mb-10 max-w-2xl">
            <h2 class="h2-section text-gray-900 mb-4 tracking-tight">Pilih Modul</h2>
            <p className="text-lg text-gray-400 font-medium">Sila pilih modul di bawah untuk memulakan.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${menuCards.map((card) => `
              <div class="card-interactive-lg group">
                <div class="flex justify-between items-start mb-4 relative z-10">
                  <div class="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-900 shadow-sm group-hover:scale-110 transition-transform duration-500">
                    ${card.icon}
                  </div>
                  <div class="flex flex-col items-end gap-1">
                    ${card.items.map((item) => `
                      <span class="text-[8px] font-bold tracking-widest uppercase text-white bg-black px-2 py-1 rounded-full">${item}</span>
                    `).join('')}
                  </div>
                </div>
                <h3 class="h3-subsection text-gray-900 mb-2 relative z-10">${card.title}</h3>
                <p class="text-gray-500 mb-4 leading-relaxed text-[10px] font-medium relative z-10 max-w-md line-clamp-2">${card.desc}</p>
                <div class="mt-auto relative z-10">
                  <button data-nav="${card.id}" class="flex items-center gap-2 text-xs font-bold text-gray-900 group-hover:gap-4 transition-all duration-300">
                    Mula <div class="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">${getIcon('ArrowLeft', { size: 10, className: 'rotate-180' })}</div>
                  </button>
                </div>
                <div class="absolute -bottom-16 -right-16 w-32 h-32 bg-gray-200/50 rounded-full blur-2xl group-hover:bg-gray-200/80 transition-all duration-700"></div>
              </div>
            `).join('')}
          </div>
        </div>
    `;

    content.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => onNavigate(btn.dataset.nav));
    });

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: "Menu Utama",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId: null
  });
};
