// 1. Selection Screen
window.SummarySelectionScreen = function ({ onNavigate, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;
  const t = (key) => window.LanguageService.t(key);

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-gray-50 flex items-center justify-center h-full";

    content.innerHTML = `
        <div class="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Intipati Card -->
          <button id="btn-intipati" class="card-interactive-lg group border-[#71B17B] border-4 hover:border-[#71B17B]">
            <div class="w-16 h-16 rounded-2xl bg-[#71B17B] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('FileText', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-black mb-4 text-left">${t('summary.intipati_title')}</h3>
            <p class="text-black font-medium mb-10 flex-1 text-left">${t('menu.card_summary_desc')}</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               ${t('menu.action_summary')} <span class="rotate-180">${getIcon('ChevronLeft', { size: 16 })}</span>
            </div>
          </button>

          <!-- Glosari Card -->
          <button id="btn-glosari" class="card-interactive-lg group text-left flex flex-col min-h-[400px] border-[#71B17B] border-4 hover:border-[#71B17B]">
            <div class="w-16 h-16 rounded-2xl bg-[#71B17B] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('BookOpen', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-black mb-4">${t('summary.glosari_title')}</h3>
            <p class="text-black font-medium mb-10 flex-1">${t('menu.card_summary_desc')}</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               ${t('menu.action_summary')} <span class="rotate-180">${getIcon('ChevronLeft', { size: 16 })}</span>
            </div>
          </button>

          <!-- Mindmap Card -->
          <button id="btn-mindmap" class="card-interactive-lg group text-left flex flex-col min-h-[400px] border-[#71B17B] border-4 hover:border-[#71B17B]">
            <div class="w-16 h-16 rounded-2xl bg-[#71B17B] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('Lightbulb', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-black mb-4">${t('summary.mindmap_title')}</h3>
            <p class="text-black font-medium mb-10 flex-1">${t('menu.card_summary_desc')}</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               ${t('menu.action_summary')} <span class="rotate-180">${getIcon('ChevronLeft', { size: 16 })}</span>
            </div>
          </button>
        </div>
    `;

    content.querySelector('#btn-intipati').addEventListener('click', () => onNavigate('summary_intipati'));
    content.querySelector('#btn-glosari').addEventListener('click', () => onNavigate('summary_glosari'));
    content.querySelector('#btn-mindmap').addEventListener('click', () => onNavigate('summary_mindmap'));

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: t('summary.selection_title'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};

// 2. Intipati Screen
window.SummaryIntipatiScreen = function ({ onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const t = (key) => window.LanguageService.t(key);
  
  // Fetch from translations if available, else fallback to DataService
  const tSubtitle = t('summary.intipati.subtitle');
  const tPoints = t('summary.intipati.points');
  
  const subtitle = (tSubtitle && !tSubtitle.includes('summary.intipati')) ? tSubtitle : (DataService.intipati.subtitle || '');
  const points = (Array.isArray(tPoints)) ? tPoints : (DataService.intipati.points || []);

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-full mx-auto">
          <div class="mb-12">
            <h2 class="h2-section text-gray-900 mb-4">${t('summary.intipati_title')}</h2>
            <p class="text-lg text-black font-medium leading-relaxed pb-6">${subtitle}</p>
            <div class="h-1 w-20 bg-black"></div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${points.map((text, i) => `
              <div class="card-info animate-in slide-in-from-bottom-4 flex gap-2 p-5 border-2 border-black rounded-2xl h-full shadow-sm" style="animation-delay: ${i * 100}ms">
                <div class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">${i + 1}</div>
                <p class="text-md text-black font-medium leading-relaxed">${text}</p>
              </div>
            `).join('')}
          </div>
        </div>
    `;

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: t('summary.intipati_title'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};

// 3. Glosari Screen
window.SummaryGlosariScreen = function ({ onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const t = (key) => window.LanguageService.t(key);

  const tGlossary = t('summary.glossary');
  const glossary = (Array.isArray(tGlossary)) ? tGlossary : DataService.glossary;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-full mx-auto">
          <div class="mb-12">
            <h2 class="h2-section text-gray-900 mb-4">${t('summary.glosari_title')}</h2>
            <div class="h-1 w-20 bg-black"></div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${glossary.map((item, i) => `
              <div class="card-info !block animate-in slide-in-from-bottom-4 p-6 border-2 border-black rounded-2xl h-full shadow-sm" style="animation-delay: ${i * 50}ms">
                <h4 class="h4-card text-black font-black mb-2 group-hover:text-black">${item.term}</h4>
                <p class="text-black font-medium leading-relaxed">${item.def}</p>
              </div>
            `).join('')}
          </div>
        </div>
    `;

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: t('summary.glosari_title'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};

// 4. Mindmap Screen
window.SummaryMindmapScreen = function ({ onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const t = (key) => window.LanguageService.t(key);

  // Local State
  const state = {
    l2Expanded: false,
    expandedL2Nodes: {
      '1.1': false,
      '1.2': false,
      '1.3': false,
      '1.4': false,
      '1.5': false,
      '1.6': false,
      '1.7': false
    },
    // Viewport State
    scale: 2.5,
    translateX: -1100,
    translateY: -1550,
    isDragging: false,
    startX: 0,
    startY: 0
  };

  const mindmapData = DataService.mindmap;
  
  // Translated titles
  const rootTitle = t('summary.mindmap.rootTitle') || mindmapData.rootTitle || 'Bab 1';
  const rootSubtitle = t('summary.mindmap.rootSubtitle') || mindmapData.rootSubtitle || 'Pengenalan Penyiasatan Saintifik';

  const level2Data = (mindmapData.level2Data || []).map(node => {
     const tText = t(`summary.mindmap.l2.${node.id}`);
     return {
       ...node,
       text: (tText && !tText.includes('summary.mindmap.l2')) ? tText : node.text,
       l3: node.l3.map((l3Node, index) => {
         // Using a constructed key like p1_1 (p[node.id]_[index+1])
         const pKey = `p${node.id.replace('.', '_')}_${index + 1}`;
         const tL3Text = t(`summary.mindmap.l3.${pKey}`);
         return {
           ...l3Node,
           text: (tL3Text && !tL3Text.includes('summary.mindmap.l3')) ? tL3Text : l3Node.text
         };
       })
     };
  });

  const renderSVG = () => {
    return `
      <svg viewBox="0 0 1600 2200" class="w-full h-full transition-[cursor] duration-200 ${state.isDragging ? 'cursor-grabbing' : 'cursor-grab'}" preserveAspectRatio="xMidYMid meet" id="mindmap-svg">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.1" />
          </filter>
        </defs>

        <g transform="translate(${state.translateX}, ${state.translateY}) scale(${state.scale})" style="${state.isDragging ? '' : 'transition: transform 0.4s ease-in-out;'}">
          <!-- Links Level 1 to 2 -->
          <g class="links" style="stroke: #71B17B; stroke-width: 3; fill: none; transition: opacity 0.3s ease;">
            ${state.l2Expanded ? level2Data.map(node => `
              <path d="M 360 1050 C 400 1050, 420 ${node.y}, 450 ${node.y}" style="opacity: ${state.l2Expanded ? 1 : 0}; transition: opacity 0.3s;" />
            `).join('') : ''}
          </g>

          <!-- CENTER NODE (Level 1) -->
          <g transform="translate(40, 1005)" filter="url(#shadow)" class="cursor-pointer group" id="root-node">
            <rect rx="16" ry="16" width="320" height="100" class="border-2 border-black fill-[#71B17B] group-hover:fill-[#71B17B] transition-colors"></rect>
            <text x="160" y="40" text-anchor="middle" class="text-2xl font-bold fill-white uppercase tracking-wider">${rootTitle}</text>
            <text x="160" y="75" text-anchor="middle" class="text-lg font-medium fill-white">${rootSubtitle}</text>
            <g class="expand-trigger" id="toggle-l2" style="cursor: pointer;">
              <circle r="14" cx="320" cy="50" class="fill-white stroke-black stroke-2 shadow-sm"></circle>
              <text x="320" y="50" text-anchor="middle" dominant-baseline="middle" class="text-base font-bold fill-black pointer-events-none">${state.l2Expanded ? '−' : '+'}</text>
            </g>
          </g>

          <!-- LEVEL 2 NODES -->
          ${state.l2Expanded ? level2Data.map(node => `
            <g transform="translate(450, ${node.y - 35})" filter="url(#shadow)">
              <!-- Links Level 2 to 3 -->
              <g class="links-sub" style="stroke: #F6AE4F; stroke-width: 2; fill: none; stroke-dasharray: 6 4;">
                ${state.expandedL2Nodes[node.id] ? node.l3.map(l3Node => `
                  <path d="M 360 35 C 400 35, 420 ${35 + l3Node.yOffset}, 450 ${35 + l3Node.yOffset}" />
                `).join('') : ''}
              </g>

              <g class="group">
                <rect rx="12" ry="12" width="360" height="70" class="border-2 border-black fill-[#F6AE4F] group-hover:fill-[#F6AE4F] transition-colors"></rect>
                <text x="20" y="40" class="text-lg font-bold fill-white">${node.text}</text>
                ${node.l3.length > 0 ? `
                  <g class="expand-trigger-l3" data-id="${node.id}" style="cursor: pointer;">
                    <circle r="12" cx="360" cy="35" class="fill-white stroke-black stroke-2"></circle>
                    <text x="360" y="35" text-anchor="middle" dominant-baseline="middle" class="text-lg font-bold fill-black pointer-events-none">${state.expandedL2Nodes[node.id] ? '−' : '+'}</text>
                  </g>
                ` : ''}
              </g>

              <!-- LEVEL 3 NODES -->
              <g transform="translate(450, 0)">
                ${state.expandedL2Nodes[node.id] ? node.l3.map(l3Node => `
                  <g transform="translate(0, ${35 + l3Node.yOffset - 30})" filter="url(#shadow)" class="group">
                    <rect rx="10" ry="10" width="400" height="60" class="fill-[#529FBE] group-hover:fill-[#529FBE] overflow-hidden transition-colors"></rect>
                    <text x="20" y="35" class="text-lg font-bold fill-white">${l3Node.text}</text>
                  </g>
                `).join('') : ''}
              </g>
            </g>
          `).join('') : ''}
        </g>
      </svg>
    `;
  };

  const renderContent = () => {
    const container = document.createElement('div');
    container.className = "flex-1 p-8 md:p-12 bg-gray-50 overflow-hidden flex items-center justify-center relative";

    container.innerHTML = `
        <div class="max-w-7xl w-full h-full flex flex-col">
          <div class="mb-8">
            <h2 class="h2-section text-black mb-4">${t('summary.mindmap_title')}</h2>
            <p class="text-black font-bold">${t(window.LanguageService.currentLanguage === 'en' ? 'summary.mindmap_instruction_en' : 'summary.mindmap_instruction')}</p>
          </div>

          <div class="flex-1 bg-white rounded-3xl border border-black shadow-sm relative flex items-center justify-center overflow-hidden bg-dot-pattern min-h-[400px]" id="svg-container">
            ${renderSVG()}
            
            <!-- Floating Controls -->
            <div class="absolute bottom-6 right-6 flex flex-col gap-3">
              <button id="zoom-in" class="w-12 h-12 rounded-full bg-white shadow-lg border-2 border-black flex items-center justify-center hover:bg-gray-50 transition-colors">
                ${window.getIcon('Plus', { size: 24 })}
              </button>
              <button id="zoom-out" class="w-12 h-12 rounded-full bg-white shadow-lg border-2 border-black flex items-center justify-center hover:bg-gray-50 transition-colors">
                ${window.getIcon('Minus', { size: 24 })}
              </button>
              <button id="reset-view" class="w-12 h-12 rounded-full bg-[#F06972] border-2 border-black text-white shadow-lg flex items-center justify-center hover:bg-[#F06972]/80 transition-colors">
                ${window.getIcon('RefreshCw', { size: 20 })}
              </button>
            </div>
          </div>
        </div>
    `;

    const attachListeners = (root) => {
      const svgCont = root.querySelector('#svg-container');

      const refreshUI = () => {
        svgCont.innerHTML = `
          ${renderSVG()}
          <!-- Floating Controls -->
          <div class="absolute bottom-6 right-6 flex flex-col  gap-3">
            <button id="zoom-in" class="w-12 h-12 rounded-full bg-white shadow-lg border-2 border-black flex items-center justify-center hover:bg-gray-50 transition-colors transition-all hover:scale-105 shadow-xl hover:shadow-2xl">
              ${window.getIcon('Plus', { size: 24 })}
            </button>
            <button id="zoom-out" class="w-12 h-12 rounded-full bg-white shadow-lg border-2 border-black flex items-center justify-center hover:bg-gray-50 transition-colors transition-all hover:scale-105 shadow-xl hover:shadow-2xl">
              ${window.getIcon('Minus', { size: 24 })}
            </button>
            <button id="reset-view" class="w-12 h-12 rounded-full bg-[#F06972] border-2 border-black text-white shadow-lg flex items-center justify-center hover:bg-[#F06972]/80 transition-colors transition-all hover:scale-105 shadow-xl hover:shadow-2xl">
              ${window.getIcon('RefreshCw', { size: 20 })}
            </button>
          </div>
        `;

        // Re-attach dynamic listeners (Expansion & Zoom)
        const toggleL2 = root.querySelector('#toggle-l2');
        if (toggleL2) {
          toggleL2.addEventListener('click', (e) => {
            e.stopPropagation();
            state.l2Expanded = !state.l2Expanded;
            // Removed auto-zoom logic to maintain constant size
            if (!state.l2Expanded) {
              // Reset L3 nodes when collapsing L2
              Object.keys(state.expandedL2Nodes).forEach(k => state.expandedL2Nodes[k] = false);
            }
            refreshUI();
          });
        }

        root.querySelectorAll('.expand-trigger-l3').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.getAttribute('data-id');
            state.expandedL2Nodes[id] = !state.expandedL2Nodes[id];
            // Removed auto-zoom logic to maintain constant size
            refreshUI();
          });
        });

        root.querySelector('#zoom-in').addEventListener('click', () => {
          state.scale = Math.min(state.scale + 0.1, 4);
          refreshUI();
        });
        root.querySelector('#zoom-out').addEventListener('click', () => {
          state.scale = Math.max(state.scale - 0.1, 0.1);
          refreshUI();
        });
        root.querySelector('#reset-view').addEventListener('click', () => {
          state.scale = 2.5;
          state.translateX = 50;
          state.translateY = -1500;
          state.l2Expanded = false;
          Object.keys(state.expandedL2Nodes).forEach(k => state.expandedL2Nodes[k] = false);
          refreshUI();
        });
      };

      // Pan Listeners (Attached once to root)
      const handleStart = (e) => {
        if (e.target.closest('.expand-trigger, .expand-trigger-l3, button')) return;
        state.isDragging = true;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        state.startX = clientX - state.translateX;
        state.startY = clientY - state.translateY;
        const svg = root.querySelector('#mindmap-svg');
        if (svg) svg.style.cursor = 'grabbing';
      };

      const handleMove = (e) => {
        if (!state.isDragging) return;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        state.translateX = clientX - state.startX;
        state.translateY = clientY - state.startY;

        const g = root.querySelector('#mindmap-svg g');
        if (g) g.setAttribute('transform', `translate(${state.translateX}, ${state.translateY}) scale(${state.scale})`);
      };

      const handleEnd = () => {
        if (state.isDragging) {
          state.isDragging = false;
          const svg = root.querySelector('#mindmap-svg');
          if (svg) svg.style.cursor = 'grab';
        }
      };

      root.addEventListener('mousedown', handleStart);
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleEnd);
      root.addEventListener('touchstart', handleStart);
      window.addEventListener('touchmove', handleMove, { passive: false });
      window.addEventListener('touchend', handleEnd);

      refreshUI();
    };

    setTimeout(() => attachListeners(container), 0);
    return container;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: t('summary.mindmap_title'),
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};
