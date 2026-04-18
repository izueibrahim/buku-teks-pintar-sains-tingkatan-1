window.ModernShell = function ({
  children, showHome = true, onHome, onBack, canGoBack, title, breadcrumbs = [],
  showSidebar = true, onSelectTopic, activeTopicId, activeSubChapterId, onTitle
}) {
  const getIcon = window.getIcon;
  const LEVEL_1_CHAPTERS = DataService.level1Chapters;
  const LEVEL_2_SUBCHAPTERS = DataService.level2Subchapters;
  const LEVEL_3_TOPICS = DataService.level3Topics;
  const t = (key) => window.LanguageService.t(key);

  // Localized helpers
  const getChapterTitle = (l1) => {
    const key = `chapters.c${l1.id.split('.')[0]}`;
    return t(key);
  };
  const getSubTitle = (l2) => {
    const key = `chapters.s${l2.id.replace('.', '_')}`;
    return t(key);
  };
  const getTopicTitle = (l3) => {
    const key = `chapters.s${l3.id.replace(/\./g, '_')}`;
    return t(key);
  };

  // Persist sidebar state globally or locally within the session
  if (window.isSidebarCollapsed === undefined) {
    window.isSidebarCollapsed = true; // Default to collapsed
  }

  // Smart Auto-Expansion based on activeTopicId
  // This ensures the sidebar opens to the correct place (user's current location)
  // but doesn't prematurely show subtopics if the user is just browsing chapters
  if (window.expandedL1 === undefined) window.expandedL1 = [];
  if (window.expandedL2 === undefined) window.expandedL2 = [];

  if (activeTopicId) {
    // Find hierarchy for active topic
    const l3 = LEVEL_3_TOPICS.find(t => t.id === activeTopicId);
    if (l3) {
      const l2 = LEVEL_2_SUBCHAPTERS.find(s => s.id === l3.parentId);
      if (l2) {
        const l1 = LEVEL_1_CHAPTERS.find(c => c.id === l2.parentId);
        if (l1) {
          // Auto-expand path to active topic
          if (!window.expandedL1.includes(l1.id)) window.expandedL1.push(l1.id);
          if (!window.expandedL2.includes(l2.id)) window.expandedL2.push(l2.id);
        }
      }
    }
  }

  const toggleCollapse = () => {
    window.isSidebarCollapsed = !window.isSidebarCollapsed;
    const target = document.querySelector('#sidebar-target');
    if (target) {
      target.innerHTML = '';
      target.appendChild(renderSidebar());
    }
  };

  const toggleL1 = (id) => {
    if (window.expandedL1.includes(id)) {
      window.expandedL1 = window.expandedL1.filter(x => x !== id);
    } else {
      window.expandedL1.push(id);
    }
    window.app.render();
  };

  const toggleL2 = (id) => {
    if (window.expandedL2.includes(id)) {
      window.expandedL2 = window.expandedL2.filter(x => x !== id);
    } else {
      window.expandedL2.push(id);
    }
    window.app.render();
  };

  const renderSidebar = () => {
    const isCollapsed = window.isSidebarCollapsed;
    const sidebar = document.createElement('div');
    sidebar.className = `relative flex flex-col border-black border-t border-r border-4 bg-white transition-all duration-300 ease-in-out ${isCollapsed ? 'w-[70px]' : 'w-[320px]'} flex-shrink-0 h-full z-20 shadow-sm`;

    let innerHTML = `
      <div class="h-16 bg-[#F6AE4F] border-b-4 border-black flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-4'}">
         ${!isCollapsed ? `<h3 class="font-black text-black text-[10px] tracking-[0.2em] uppercase whitespace-nowrap">${t('shell.sidebar_title')}</h3>` : ''}
         <button id="toggle-sidebar" class="p-2 transition-transform hover:scale-110 active:scale-95 text-black">
           ${isCollapsed ? getIcon('ChevronRight', { size: 24 }) : getIcon('ChevronLeft', { size: 24 })}
         </button>    
      </div>
      
      <div class="flex-1 overflow-y-auto custom-scrollbar bg-white">
    `;

    if (!isCollapsed) {
      // Calculate active parents for highlighting
      let activeL2Id = null;
      let activeL1Id = null;
      if (activeTopicId) {
        const l3 = LEVEL_3_TOPICS.find(t => t.id === activeTopicId);
        if (l3) {
          activeL2Id = l3.parentId;
          const l2 = LEVEL_2_SUBCHAPTERS.find(s => s.id === activeL2Id);
          if (l2) activeL1Id = l2.parentId;
        }
      }

      LEVEL_1_CHAPTERS.forEach(l1 => {
        const isExp1 = window.expandedL1.includes(l1.id);
        const isL1Active = l1.id === activeL1Id;

        innerHTML += `
          <div>
            <button data-l1="${l1.id}" class="w-full text-left p-5 hover:bg-gray-50 flex justify-between items-center font-black text-xs border-b-4 border-black tracking-widest uppercase ${isL1Active ? 'text-[#F6AE4F]' : 'text-black'}">
              ${getChapterTitle(l1)}
              <div class="transition-transform ${isExp1 ? 'rotate-180' : ''}">${getIcon('ChevronDown', { size: 16 })}</div>
            </button>
            ${isExp1 ? `
              <div class="bg-white">
                ${LEVEL_2_SUBCHAPTERS.filter(l2 => l2.parentId === l1.id).map(l2 => {
          const isExp2 = window.expandedL2.includes(l2.id);
          const isL2Active = l2.id === activeL2Id;

          return `
                    <div key="${l2.id}">
                      <button data-l2="${l2.id}" class="w-full text-left p-4 pl-8 hover:bg-gray-50 flex justify-between items-center text-[10px] font-black tracking-widest uppercase border-b-2 border-black/10 ${isL2Active ? 'text-[#F6AE4F]' : 'text-black'}">
                         <span>${l2.id} ${getSubTitle(l2)}</span>
                         <div class="transition-transform ${isExp2 ? 'rotate-180' : ''}">${getIcon('ChevronDown', { size: 14 })}</div>
                      </button>
                      ${isExp2 ? `
                        <div>
                          ${LEVEL_3_TOPICS.filter(l3 => l3.parentId === l2.id).map(l3 => `
                            <button data-l3-id="${l3.id}" class="w-full text-left p-4 pl-12 text-[10px] font-black uppercase tracking-widest transition-all border-l-4
                              ${activeTopicId === l3.id ? 'bg-black text-white border-black' : 'text-black border-transparent hover:bg-gray-50'}
                            ">
                              Topik ${l3.number} ${getTopicTitle(l3)}
                            </button>
                          `).join('')}
                        </div>
                      ` : ''}
                    </div>
                  `;
        }).join('')}
              </div>
            ` : ''}
          </div>
        `;
      });
    } else {
      // Collapsed View: Context-aware
      const hasContext = activeTopicId || activeSubChapterId;

      if (!hasContext) {
        // If no context at all, show Level 1 Chapters
        LEVEL_1_CHAPTERS.forEach(l1 => {
          const chapterNum = l1.id.split('.')[0];
          innerHTML += `
             <button class="w-full text-center py-6 hover:bg-gray-50 border-b-4 border-black transition-all flex flex-col items-center justify-center gap-1 text-black font-black text-[10px] uppercase tracking-tighter" title="${getChapterTitle(l1)}">
               <span class="opacity-40 text-[8px]">${t('toc.badge_bab')}</span>
               ${chapterNum}
             </button>
           `;
        });
      } else if (activeTopicId) {
        // If INSIDE a specific topic, show relevant Level 3 Subtopics (siblings)
        const current = LEVEL_3_TOPICS.find(t => t.id === activeTopicId);
        const parentId = current ? current.parentId : activeSubChapterId;
        const topicsToShow = LEVEL_3_TOPICS.filter(l3 => l3.parentId === parentId);

        topicsToShow.forEach(l3 => {
          innerHTML += `
             <button data-l3-id="${l3.id}" class="w-full text-center py-6 hover:bg-gray-50 border-b-4 border-black transition-all flex flex-col items-center justify-center gap-1
               ${activeTopicId === l3.id ? 'bg-black text-white' : 'text-black'} font-black text-[10px] uppercase tracking-tighter" title="${getTopicTitle(l3)}">
               <span class="opacity-50 text-[8px]">${t('toc.badge_topik')}</span>
               ${l3.number}
             </button>
          `;
        });
      } else if (activeSubChapterId) {
        // If at SubChapter level (Menu/Objectives/TopicSelection), show sibling SubChapters
        const currentSub = LEVEL_2_SUBCHAPTERS.find(s => s.id === activeSubChapterId);
        if (currentSub) {
          const siblings = LEVEL_2_SUBCHAPTERS.filter(s => s.parentId === currentSub.parentId);
          siblings.forEach(s => {
            innerHTML += `
               <button data-l2-id="${s.id}" class="w-full text-center py-6 hover:bg-gray-50 border-b-4 border-black transition-all flex flex-col items-center justify-center gap-1
                 ${activeSubChapterId === s.id ? 'bg-[#71B17B] text-white' : 'text-black'} font-black text-[10px] uppercase tracking-tighter" title="${getSubTitle(s)}">
                 <span class="opacity-40 text-[8px]">${t('toc.badge_bab')}</span>
                 ${s.id}
               </button>
            `;
          });
        }
      }
    }

    innerHTML += `</div>`;
    sidebar.innerHTML = innerHTML;

    // Listeners
    sidebar.querySelector('#toggle-sidebar').addEventListener('click', toggleCollapse);
    if (!isCollapsed) {
      sidebar.querySelectorAll('[data-l1]').forEach(btn => {
        btn.addEventListener('click', () => toggleL1(btn.dataset.l1));
      });
      sidebar.querySelectorAll('[data-l2]').forEach(btn => {
        btn.addEventListener('click', () => toggleL2(btn.dataset.l2));
      });
    }
    sidebar.querySelectorAll('[data-l3-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = LEVEL_3_TOPICS.find(t => t.id === btn.dataset.l3Id);
        if (onSelectTopic) onSelectTopic(topic);
      });
    });
    sidebar.querySelectorAll('[data-l2-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.l2Id;
        // Broadcast a custom event or use window.app directly for convenience in this POC
        if (id === '1.2' && window.app) {
          window.app.navigate('objectives');
        }
      });
    });

    return sidebar;
  };

  const container = document.createElement('div');
  container.className = "min-h-screen bg-white text-gray-900 font-sans flex flex-col selection:bg-black selection:text-white";

  container.innerHTML = `
    <!-- Bilah Navigasi -->
    <nav class="px-8 py-6 flex justify-between items-center border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
      <div class="flex items-center gap-6">
        <div id="nav-back-container"></div>
        <div class="flex flex-col">
          <span class="text-xs font-bold tracking-widest text-black uppercase mb-1">${t('shell.course_title')}</span>
          <h1 class="text-xl font-black tracking-tight text-black">${title || ''}</h1>
        </div>
      </div>
      
      <div class="flex items-center gap-3">
        <div id="search-container"></div>
        <div id="lang-toggle-container"></div>
        <div id="nav-home-container"></div>
        <div id="nav-title-container"></div>
      </div>
    </nav>

    <!-- Breadcrumbs Section -->
    <div id="breadcrumbs-container"></div>

    <!-- Main Layout Area with Sidebar -->
    <div class="flex-1 flex flex-row relative overflow-hidden h-full">
      <div id="sidebar-target" class="h-full"></div>
      <main id="main-content" class="flex-1 flex flex-col relative overflow-y-auto">
        <!-- Children injected here -->
      </main>
    </div>
  `;

  // Inject Back Button
  if (canGoBack) {
    const backBtn = document.createElement('button');
    backBtn.className = "p-3 rounded-full bg-[#F06972] border-2 border-black transition-colors hover:border-black transition-all hover:scale-105  ";
    backBtn.title = "Kembali (Back)";
    backBtn.innerHTML = getIcon('ChevronLeft', { size: 24 });
    backBtn.addEventListener('click', onBack);
    container.querySelector('#nav-back-container').appendChild(backBtn);
  }

  // Inject Home Button
  if (showHome) {
    const homeBtn = document.createElement('button');
    homeBtn.className = "group flex items-center gap-2 px-5 py-2.5 rounded-full border-black  border-2 hover:border-black hover:bg-black hover:text-white transition-all text-sm font-bold";
    homeBtn.innerHTML = `
      ${getIcon('Home', { size: 24 })}
      <span>${t('common.btn_home')}</span>
    `;
    homeBtn.addEventListener('click', onHome);
    container.querySelector('#nav-home-container').appendChild(homeBtn);
  }

  // Inject Title Button
  if (onTitle) {
    const titleBtn = document.createElement('button');
    titleBtn.className = "group flex items-center gap-2 px-5 py-2.5 rounded-full border-[#F06972] border-2 hover:border-[#F06972] hover:bg-[#F06972]/50 hover:text-white transition-all text-sm font-bold text-[#F06972]";
    titleBtn.title = t('shell.power_title');
    titleBtn.innerHTML = `
      ${getIcon('LogOut', { size: 24 })}
    `;
    titleBtn.addEventListener('click', onTitle);
    container.querySelector('#nav-title-container').appendChild(titleBtn);
  }

  // Inject Language Toggle
  const currentLang = window.LanguageService.getLanguage();
  const langBtn = document.createElement('button');
  langBtn.className = "flex items-center h-[48px] overflow-hidden rounded-full border-2 border-black font-black text-xs transition-all hover:scale-105 active:scale-95";
  langBtn.innerHTML = `
    <div class="px-4 h-full flex items-center justify-center ${currentLang === 'ms' ? 'bg-black text-white' : 'bg-white text-black'}">BM</div>
    <div class="px-4 h-full flex items-center justify-center ${currentLang === 'en' ? 'bg-black text-white' : 'bg-white text-black'}">EN</div>
  `;
  langBtn.addEventListener('click', () => {
    window.LanguageService.setLanguage(currentLang === 'ms' ? 'en' : 'ms');
  });
  container.querySelector('#lang-toggle-container').appendChild(langBtn);

  // Inject Search Toggle
  if (window.GlobalSearch) {
    const searchEl = window.GlobalSearch();
    container.querySelector('#search-container').appendChild(searchEl);
  }

  // Inject Breadcrumbs
  if (breadcrumbs.length > 0) {
    const bcContainer = container.querySelector('#breadcrumbs-container');
    bcContainer.className = "px-8 py-3 bg-[#71B17B] border-t-2 border-b-2 border-black flex items-center gap-2 text-xs font-bold text-white overflow-x-auto selection:bg-white selection:text-black";

    const homeCrumb = document.createElement('span');
    homeCrumb.className = "flex items-center gap-1 hover:text-black/70 cursor-pointer transition-colors whitespace-nowrap";
    homeCrumb.textContent = t('common.btn_start');
    homeCrumb.addEventListener('click', onTitle);
    bcContainer.appendChild(homeCrumb);

    breadcrumbs.forEach((crumb, index) => {
      const sep = document.createElement('div');
      sep.className = "flex items-center px-1";
      sep.innerHTML = `<div class="text-white/80">${getIcon('ChevronRight', { size: 14 })}</div>`;
      bcContainer.appendChild(sep);

      const span = document.createElement('span');
      // Current page is last index, other pages are clickable
      const isLast = index === breadcrumbs.length - 1;
      span.className = `whitespace-nowrap ${isLast ? 'text-white' : 'hover:text-black/70 cursor-pointer transition-colors opacity-90'}`;
      span.textContent = crumb.label;

      if (!isLast && crumb.view) {
        span.addEventListener('click', () => {
          if (window.app) window.app.navigate(crumb.view);
        });
      }
      bcContainer.appendChild(span);
    });
  }

  // Inject Sidebar
  if (showSidebar) {
    container.querySelector('#sidebar-target').appendChild(renderSidebar());
  } else {
    container.querySelector('#sidebar-target').remove();
  }

  // Inject Children
  container.querySelector('#main-content').appendChild(children);

  return container;
};
