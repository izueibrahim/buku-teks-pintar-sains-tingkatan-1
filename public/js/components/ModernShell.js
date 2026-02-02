window.ModernShell = function ({
  children, showHome = true, onHome, onBack, canGoBack, title, breadcrumbs = [],
  showSidebar = true, onSelectTopic, activeTopicId, onTitle
}) {
  const getIcon = window.getIcon;
  const LEVEL_1_CHAPTERS = window.LEVEL_1_CHAPTERS;
  const LEVEL_2_SUBCHAPTERS = window.LEVEL_2_SUBCHAPTERS;
  const LEVEL_3_TOPICS = window.LEVEL_3_TOPICS;

  // Persist sidebar state globally or locally within the session
  if (window.isSidebarCollapsed === undefined) {
    window.isSidebarCollapsed = true; // Default to collapsed
  }

  // Persist expanded states
  if (!window.expandedL1) window.expandedL1 = ['1.0'];
  if (!window.expandedL2) window.expandedL2 = ['1.2'];

  const toggleCollapse = () => {
    window.isSidebarCollapsed = !window.isSidebarCollapsed;
    window.app.render(); // Re-render from app instance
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
      <div class="p-4 bg-[#F6AE4F] border-4 border-r border-t border-l border-black flex items-center h-16 ${isCollapsed ? 'justify-center' : 'justify-between'}">
         ${!isCollapsed ? `<h3 class="font-bold text-black text-xs tracking-widest uppercase whitespace-nowrap pl-2">Senarai Topik</h3>` : ''}
         <button id="toggle-sidebar" class="p-2 hover:bg-[#F6AE4F]rounded-lg text-black transition-colors">
           ${isCollapsed ? getIcon('ChevronRight', { size: 24 }) : getIcon('ChevronLeft', { size: 24 })}
         </button>    
      </div>
      
      <div class="flex-1 overflow-y-auto custom-scrollbar">
    `;

    if (!isCollapsed) {
      LEVEL_1_CHAPTERS.forEach(l1 => {
        const isExp1 = window.expandedL1.includes(l1.id);
        innerHTML += `
          <div>
            <button data-l1="${l1.id}" class="w-full text-left p-4 hover:bg-gray-50 flex justify-between items-center font-bold text-sm text-black border-b border-gray-50">
              ${l1.title}
              <div class="transition-transform ${isExp1 ? 'rotate-180' : ''}">${getIcon('ChevronDown', { size: 16 })}</div>
            </button>
            ${isExp1 ? `
              <div class="bg-white">
                ${LEVEL_2_SUBCHAPTERS.filter(l2 => l2.parentId === l1.id).map(l2 => {
          const isExp2 = window.expandedL2.includes(l2.id);
          return `
                    <div key="${l2.id}">
                      <button data-l2="${l2.id}" class="w-full text-left p-3 pl-8 hover:bg-[#F6AE4F] flex justify-between items-center text-xs font-semibold text-black border-b border-black">
                         <span>${l2.id} ${l2.title}</span>
                         <div class="transition-transform ${isExp2 ? 'rotate-180' : ''}">${getIcon('ChevronDown', { size: 14 })}</div>
                      </button>
                      ${isExp2 ? `
                        <div>
                          ${LEVEL_3_TOPICS.filter(l3 => l3.parentId === l2.id).map(l3 => `
                            <button data-l3-id="${l3.id}" class="w-full text-left p-3 pl-12 text-xs font-medium border-l-4 transition-all
                              ${activeTopicId === l3.id ? 'bg-black text-white border-black' : 'text-black border-transparent hover:bg-[#F6AE4F]'}
                            ">
                              ${l3.number} ${l3.title}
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
      LEVEL_3_TOPICS.forEach(l3 => {
        innerHTML += `
           <button data-l3-id="${l3.id}" class="w-full text-center p-4 hover:bg-[#F6AE4F] text-xs font-bold ${activeTopicId === l3.id ? 'bg-black text-white' : 'text-black'}" title="${l3.title}">
             ${l3.number}
           </button>
        `;
      });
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
          <span class="text-xs font-bold tracking-widest text-black uppercase mb-1">Pengenalan Sains Dan Langkah Keselamatan </span>
          <h1 class="text-xl font-black tracking-tight text-black">${title || ''}</h1>
        </div>
      </div>
      
      <div class="flex items-center gap-3">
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
      <span>Kembali ke Menu Utama</span>
    `;
    homeBtn.addEventListener('click', onHome);
    container.querySelector('#nav-home-container').appendChild(homeBtn);
  }

  // Inject Title Button
  if (onTitle) {
    const titleBtn = document.createElement('button');
    titleBtn.className = "group flex items-center gap-2 px-5 py-2.5 rounded-full border-gray-200 border-2 hover:border-black hover:bg-black hover:text-white transition-all text-sm font-bold text-gray-500";
    titleBtn.title = "Keluar ke Mula";
    titleBtn.innerHTML = `
      ${getIcon('LogOut', { size: 24 })}
      <span>Keluar</span>
    `;
    titleBtn.addEventListener('click', onTitle);
    container.querySelector('#nav-title-container').appendChild(titleBtn);
  }

  // Inject Breadcrumbs
  if (breadcrumbs.length > 0) {
    const bcContainer = container.querySelector('#breadcrumbs-container');
    bcContainer.className = "px-8 py-3 bg-[#71B17B] border-2 border-black flex items-center gap-2 text-xs font-medium text-white overflow-x-auto";

    const homeCrumb = document.createElement('span');
    homeCrumb.className = "flex items-center gap-1 hover:text-black cursor-pointer transition-colors";
    homeCrumb.textContent = "Mula";
    homeCrumb.addEventListener('click', onTitle);
    bcContainer.appendChild(homeCrumb);

    breadcrumbs.forEach((crumb, index) => {
      const sep = document.createElement('div');
      sep.className = "flex items-center gap-2";
      sep.innerHTML = `<div class="text-gray-400">${getIcon('ChevronRight', { size: 12 })}</div>`;
      bcContainer.appendChild(sep);

      const span = document.createElement('span');
      // Current page is last index, other pages are clickable
      const isLast = index === breadcrumbs.length - 1;
      span.className = `whitespace-nowrap ${isLast ? 'text-black font-bold' : 'hover:text-black cursor-pointer transition-colors'}`;
      span.textContent = crumb.label;

      if (!isLast && crumb.view) {
        span.addEventListener('click', () => {
          // Access app instance from window to navigate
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
