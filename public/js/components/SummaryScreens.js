// 1. Selection Screen
window.SummarySelectionScreen = function ({ onNavigate, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-gray-50 flex items-center justify-center h-full";

    content.innerHTML = `
        <div class="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Intipati Card -->
          <button id="btn-intipati" class="card-interactive-lg group">
            <div class="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('FileText', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-gray-900 mb-4">Intipati</h3>
            <p class="text-gray-400 font-medium mb-10 flex-1">Ringkasan padat dan poin utama pembelajaran untuk rujukan cepat anda.</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               Lihat Intipati <span class="rotate-180">${getIcon('ArrowLeft', { size: 16 })}</span>
            </div>
          </button>

          <!-- Glosari Card -->
          <button id="btn-glosari" class="card-interactive-lg group text-left flex flex-col min-h-[400px]">
            <div class="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              ${getIcon('BookOpen', { size: 32 })}
            </div>
            <h3 class="h3-subsection text-gray-900 mb-4">Glosari</h3>
            <p class="text-gray-400 font-medium mb-10 flex-1">Definisi dan istilah-istilah sains penting yang perlu anda ketahui dalam bab ini.</p>
            <div class="flex items-center gap-2 text-black font-bold group-hover:gap-4 transition-all">
               Lihat Glosari <span class="rotate-180">${getIcon('ArrowLeft', { size: 16 })}</span>
            </div>
          </button>
        </div>
    `;

    content.querySelector('#btn-intipati').addEventListener('click', () => onNavigate('summary_intipati'));
    content.querySelector('#btn-glosari').addEventListener('click', () => onNavigate('summary_glosari'));

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: "Rumusan",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic,
    activeTopicId
  });
};

// 2. Intipati Screen
window.SummaryIntipatiScreen = function ({ onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-4xl mx-auto">
          <div class="mb-12">
            <h2 class="h2-section text-gray-900 mb-4">Intipati Pembelajaran</h2>
            <div class="h-1 w-20 bg-black"></div>
          </div>
          
          <div class="space-y-6">
            ${[
        'Sains merupakan disiplin ilmu yang melibatkan pemerhatian dan eksperimen yang sistematik terhadap fenomena alam semula jadi.',
        'Makmal sains adalah tempat untuk melakukan penyiasatan saintifik yang dilengkapi dengan pelbagai radas.',
        'Simbol amaran pada label botol bahan kimia perlu difahami untuk mengelakkan kemalangan.',
        'Peraturan dan langkah keselamatan dalam makmal mesti sentiasa dipatuhi demi keselamatan semua.'
      ].map((text, i) => `
              <div class="card-info animate-in slide-in-from-bottom-4" style="animation-delay: ${i * 100}ms">
                <div class="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold flex-shrink-0">${i + 1}</div>
                <p class="text-lg text-gray-700 font-medium leading-relaxed">${text}</p>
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
    activeTopicId
  });
};

// 3. Glosari Screen
window.SummaryGlosariScreen = function ({ onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, activeTopicId }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  const glossary = [
    { term: 'Sains', def: 'Disiplin ilmu yang melibatkan pemerhatian dan eksperimen yang sistematik.' },
    { term: 'Fenomena', def: 'Suatu kejadian atau peristiwa yang dapat diperhatikan.' },
    { term: 'Radas', def: 'Alat-alat yang digunakan dalam eksperimen sains di makmal.' },
    { term: 'Simbol Amaran', def: 'Tanda pada label bahan kimia yang menunjukkan sifat bahayanya.' }
  ];

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 p-8 md:p-12 bg-white overflow-y-auto";

    content.innerHTML = `
        <div class="max-w-4xl mx-auto">
          <div class="mb-12">
            <h2 class="h2-section text-gray-900 mb-4">Glosari Istilah</h2>
            <div class="h-1 w-20 bg-black"></div>
          </div>
          
          <div class="grid grid-cols-1 gap-4">
            ${glossary.map((item, i) => `
              <div class="card-info !block animate-in slide-in-from-bottom-4" style="animation-delay: ${i * 50}ms">
                <h4 class="h4-card text-gray-900 mb-2 group-hover:text-black">${item.term}</h4>
                <p class="text-gray-500 font-medium">${item.def}</p>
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
    activeTopicId
  });
};
