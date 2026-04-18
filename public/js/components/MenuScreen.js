window.MenuScreen = function ({ selectedTopic, onNavigate, onHome, onBack, canGoBack, onSelectTopic, breadcrumbs, onTitle, activeSubChapterId }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  const menuCards = DataService.menuCards;

  const renderContent = () => {
    const t = (key) => window.LanguageService.t(key);
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white flex flex-col items-center justify-center overflow-y-auto";
    content.style.backgroundImage = "url('src/bg/bg3.png')";
    content.style.backgroundSize = "cover";
    content.style.backgroundPosition = "center";
    content.style.backgroundRepeat = "no-repeat";

    content.innerHTML = `
        <div class="max-w-[1400px] mx-auto">
          <div class="text-center mb-16 animate-in fade-in slide-in-from-bottom-4">
            <span class="text-xs font-bold text-2xl text-black uppercase tracking-widest mb-4 block">${t('menu.heading')}</span>
            <h2 class="text-4xl md:text-5xl font-black text-[#F6AE4F] mb-6">${t('menu.subheading')}</h2>
            <div class="h-1 w-20 bg-[#F06972] mx-auto"></div>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-8 delay-100">
            ${menuCards.map((card) => `
              <button
                data-nav="${card.id}"
                class="group relative flex flex-col p-10 rounded-[2.5rem] transition-all duration-500 overflow-hidden text-left bg-white border-4 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                style="min-height: 340px; border-color: ${card.color}; color: ${card.color}"
              >
                <!-- Watermark Icon -->
                <div class="absolute -bottom-8 -right-8 opacity-[0.08] group-hover:opacity-[0.15] scale-[2.5] group-hover:scale-[3] transition-all duration-700 pointer-events-none">
                  ${getIcon(card.icon, { size: 64 })}
                </div>

                <!-- Header: Badge & Icon -->
                <div class="flex justify-between items-start mb-6 relative z-10 w-full">
                  <div class="flex flex-col gap-1.5">
                    ${card.items.map((item) => `
                      <span class="inline-block px-2.5 py-1 rounded-md text-[10px] font-black tracking-widest uppercase text-white" style="background-color: ${card.color}">
                        ${item === 'Kandungan' ? t('menu.item_content') : 
                          item === 'Interaktif' ? t('menu.item_interactive') : 
                          item === 'Latihan' ? t('menu.item_practice') : 
                          item === 'Kuiz' ? t('menu.item_quiz') : 
                          item === 'Intipati' ? t('menu.item_summary') :
                          item === 'Glosari' ? t('menu.item_glossary') :
                          item === 'Peta Minda' ? t('menu.item_mindmap') : item}
                      </span>
                    `).join('')}
                  </div>
                  <div class="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-900 shadow-sm border border-gray-100 group-hover:scale-110 transition-transform duration-500">
                    ${getIcon(card.icon, { size: 20 })}
                  </div>
                </div>

                <!-- Content -->
                <div class="relative z-10 mt-auto">
                  <h3 class="text-2xl font-black mb-3 leading-tight text-gray-900 group-hover:text-black transition-colors">
                    ${t(`menu.card_${card.id}`) === `menu.card_${card.id}` ? card.title : t(`menu.card_${card.id}`)}
                  </h3>
                  <p class="text-gray-500 text-xs font-medium leading-relaxed max-w-[200px]">
                    ${t(`menu.card_${card.id}_desc`) === `menu.card_${card.id}_desc` ? card.desc : t(`menu.card_${card.id}_desc`)}
                  </p>
                </div>

                <!-- Action Footer -->
                <div class="mt-8 pt-4 border-t border-gray-100 flex items-center gap-2 text-[10px] font-black transition-all relative z-10 uppercase group-hover:gap-4 text-gray-900">
                  ${t(`menu.action_${card.id}`) === `menu.action_${card.id}` ? card.actionText : t(`menu.action_${card.id}`)} <span class="rotate-180 transition-transform inline-block group-hover:-translate-x-1">${getIcon('ChevronLeft', { size: 20 })}</span>
                </div>
              </button>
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
    title: window.LanguageService.t('common.btn_home'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId: null,
    activeSubChapterId,
    onTitle,
    showHome: false
  });
};
