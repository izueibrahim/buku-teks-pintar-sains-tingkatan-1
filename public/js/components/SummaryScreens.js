// 1. Selection Screen
window.SummarySelectionScreen = function ({ onNavigate, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId, onTitle }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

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
            <h3 class="h3-subsection text-black mb-4 text-left">Intipati</h3>
            <p class="text-black font-medium mb-10 flex-1 text-left">Ringkasan padat dan poin utama pembelajaran untuk rujukan cepat anda.</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               Lihat Intipati <span class="rotate-180">${getIcon('ChevronLeft', { size: 16 })}</span>
            </div>
          </button>

          <!-- Glosari Card -->
          <button id="btn-glosari" class="card-interactive-lg group text-left flex flex-col min-h-[400px] border-[#71B17B] border-4 hover:border-[#71B17B]">
            <div class="w-16 h-16 rounded-2xl bg-[#71B17B] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('BookOpen', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-black mb-4">Glosari</h3>
            <p class="text-black font-medium mb-10 flex-1">Definisi dan istilah-istilah sains penting yang perlu anda ketahui dalam bab ini.</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               Lihat Glosari <span class="rotate-180">${getIcon('ChevronLeft', { size: 16 })}</span>
            </div>
          </button>

          <!-- Mindmap Card -->
          <button id="btn-mindmap" class="card-interactive-lg group text-left flex flex-col min-h-[400px] border-[#71B17B] border-4 hover:border-[#71B17B]">
            <div class="w-16 h-16 rounded-2xl bg-[#71B17B] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('Lightbulb', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-black mb-4">Peta Minda</h3>
            <p class="text-black font-medium mb-10 flex-1">Gambaran visual tentang bagaimana topik-topik dalam bab ini saling berkaitan.</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               Lihat Peta Minda <span class="rotate-180">${getIcon('ChevronLeft', { size: 16 })}</span>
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
    title: "Rumusan",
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
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-full mx-auto">
          <div class="mb-12">
            <h2 class="h2-section text-gray-900 mb-4">Intipati</h2>
            <p class="text-lg text-black font-medium leading-relaxed pb-6">Pengenalan kepada Sains dan Langkah Keselamatan</p>
            <div class="h-1 w-20 bg-black"></div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${[
        'Sains mengkaji alam semula jadi melalui pemerhatian dan eksperimen.',
        'Sains penting dalam kehidupan harian dan membantu menyelesaikan masalah.',
        'Makmal sains ialah tempat menjalankan eksperimen menggunakan radas dan bahan kimia.',
        'Peraturan dan langkah keselamatan mesti dipatuhi untuk mengelakkan kemalangan.',
        'Peralatan keselamatan melindungi murid semasa eksperimen dijalankan.',
        'Radas makmal mempunyai fungsi tertentu dan perlu digunakan dengan betul.',
        'Lukisan dan rajah saintifik perlu dilukis mengikut peraturan.',
        'Simbol amaran bahaya memberi amaran tentang risiko di dalam makmal.'

      ].map((text, i) => `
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
    title: "Intipati",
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
  const getIcon = window.getIcon;

  const glossary = [
    { term: 'Bahan berbahaya', def: 'Bahan yang boleh mendatangkan kemudaratan kepada kesihatan atau keselamatan jika tidak dikendalikan dengan betul.' },
    { term: 'Bikar', def: 'Radas makmal yang digunakan untuk mengandungi, mencampur dan memanaskan bahan kimia.' },
    { term: 'Cermin mata keselamatan', def: ' Peralatan perlindungan mata yang digunakan untuk mengelakkan percikan bahan kimia atau serpihan daripada memasuki mata.' },
    { term: 'Garisan label', def: 'Garisan lurus yang digunakan untuk melabel bahagian radas dalam lukisan atau rajah saintifik.' },
    { term: 'Keselamatan makmal', def: 'Langkah-langkah yang diambil untuk mencegah kemalangan semasa menjalankan aktiviti di dalam makmal sains.' },
    { term: 'Lukisan saintifik', def: 'Lukisan radas atau struktur yang dilukis secara dua dimensi mengikut peraturan tertentu.' }

  ];

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-full mx-auto">
          <div class="mb-12">
            <h2 class="h2-section text-gray-900 mb-4">Glosari Istilah</h2>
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
    title: "Glosari",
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

  const level2Data = [
    {
      id: '1.1', text: 'Sains dalam Kehidupan Harian', y: 300, l3: [
        { text: 'Peranan sains dalam kehidupan', yOffset: -80 },
        { text: 'Contoh sains di rumah dan sekolah', yOffset: 0 },
        { text: 'Kepentingan sains kepada manusia', yOffset: 80 }
      ]
    },
    {
      id: '1.2', text: 'Makmal Sains Anda', y: 550, l3: [
        { text: 'Peraturan makmal', yOffset: -160 },
        { text: 'Radas keselamatan', yOffset: -80 },
        { text: 'Simbol bahaya', yOffset: 0 },
        { text: 'Amalan selamat', yOffset: 80 },
        { text: 'Situasi risiko', yOffset: 160 }
      ]
    },
    {
      id: '1.3', text: 'Kuantiti Fizik dan Unit', y: 800, l3: [
        { text: 'Panjang', yOffset: -40 },
        { text: 'Jisim', yOffset: 40 }
      ]
    },
    {
      id: '1.4', text: 'Alat Pengukur dan Ketepatan', y: 1050, l3: [
        { text: 'Alat pengukur', yOffset: -160 },
        { text: 'Ketepatan', yOffset: -80 },
        { text: 'Kejituan', yOffset: 0 },
        { text: 'Ralat pengukuran', yOffset: 80 }
      ]
    },
    {
      id: '1.5', text: 'Ketumpatan', y: 1300, l3: [
        { text: 'Maksud ketumpatan', yOffset: -40 },
        { text: 'Hubungan jisim dan isipadu', yOffset: 40 }
      ]
    },
    {
      id: '1.6', text: 'Penyiasatan Saintifik', y: 1550, l3: [
        { text: 'Pemerhatian', yOffset: -160 },
        { text: 'Hipotesis', yOffset: -80 },
        { text: 'Eksperimen', yOffset: 0 },
        { text: 'Kesimpulan', yOffset: 80 }
      ]
    },
    {
      id: '1.7', text: 'Sikap Saintifik dan Nilai Murni', y: 1800, l3: [
        { text: 'Jujur', yOffset: -160 },
        { text: 'Teliti', yOffset: -80 },
        { text: 'Bertanggungjawab', yOffset: 0 },
      ]
    }
  ];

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
            <text x="160" y="40" text-anchor="middle" class="text-2xl font-bold fill-white uppercase tracking-wider">Bab 1</text>
            <text x="160" y="75" text-anchor="middle" class="text-lg font-medium fill-white">Pengenalan Penyiasatan Saintifik</text>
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
            <h2 class="h2-section text-black mb-4">Peta Minda Interaktif</h2>
            <p class="text-black font-bold">Klik pada ikon <span class="inline-flex items-center justify-center w-5 h-5 rounded-full border border-black text-lg font-bold">+</span><span class="inline-flex items-center justify-center w-5 h-5 rounded-full border border-black text-lg font-bold">-</span> untuk mengembangkan topik. Klik dan seret untuk gerak, gunakan butang zoom untuk melaras saiz.</p>
          </div>

          <div class="flex-1 bg-white rounded-3xl border border-black shadow-sm relative flex items-center justify-center overflow-hidden bg-dot-pattern min-h-[400px]" id="svg-container">
            ${renderSVG()}
            
            <!-- Floating Controls -->
            <div class="absolute bottom-6 right-6 flex flex-col gap-3">
              <button id="zoom-in" class="w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                ${window.getIcon('Plus', { size: 24 })}
              </button>
              <button id="zoom-out" class="w-12 h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                ${window.getIcon('Minus', { size: 24 })}
              </button>
              <button id="reset-view" class="w-12 h-12 rounded-full bg-[#F06972] text-white shadow-lg flex items-center justify-center hover:bg-[#F06972]/80 transition-colors">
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
    title: "Peta Minda",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId,
    onTitle
  });
};
