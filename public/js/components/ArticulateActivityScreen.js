window.ArticulateActivityScreen = function ({ selectedTopic, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic, onTitle }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

  // Check if this is Activity 1.2.4 which uses a custom quiz component
  if (selectedTopic && selectedTopic.number === '1.2.4') {
    return window.Activity124QuizScreen({
      selectedTopic,
      onHome,
      onBack,
      canGoBack,
      breadcrumbs,
      onBack,
      canGoBack,
      breadcrumbs,
      onSelectTopic,
      onTitle
    });
  }

  // Activity details mapping
  const ACTIVITY_DETAILS = {
    '1.2.1': {
      title: 'Selamat atau Tidak Selamat?',
      description: 'Seret setiap pernyataan ke kategori <b>Selamat</b> atau <b>Tidak Selamat</b> berdasarkan <b>peraturan keselamatan makmal</b>.',
      backgroundImage: "bg-[url('src/bg/bg4.png')]"
    },
    '1.2.2': {
      title: 'Peralatan Keselamatan di dalam Makmal Sains',
      description: 'Putar untuk memilih peralatan keselamatan, kemudian pilih fungsi yang betul bagi peralatan tersebut.',
      backgroundImage: "bg-[url('src/bg/bg4.png')]"
    },
    '1.2.3': {
      title: 'Radas Makmal dan Fungsinya',
      description: 'Padankan setiap radas dengan fungsi yang betul.',
      backgroundImage: "bg-[url('src/bg/bg4.png')]"
    },
    '1.2.4': {
      title: 'Rajah Radas Saintifik: Betul atau Salah?',
      description: 'Tentukan sama ada rajah radas saintifik yang ditunjukkan adalah betul atau salah.',
      backgroundImage: "bg-[url('src/bg/bg4.png')]"
    },
    '1.2.5': {
      title: 'Simbol amaran bahaya di dalam makmal',
      description: 'Cari dan klik simbol amaran bahaya yang tersembunyi. Setiap simbol yang diklik akan memaparkan maklumatnya.',
      backgroundImage: "bg-[url('src/bg/bg4.png')]"
    }
  };

  // Initialize state for this activity (keyed by topic number to persist across renders)
  const topicKey = selectedTopic?.number || 'default';
  if (!window.articulateActivityStates) window.articulateActivityStates = {};
  if (window.articulateActivityStates[topicKey] === undefined) {
    window.articulateActivityStates[topicKey] = 'intro'; // 'intro' or 'playing'
  }

  const getActivityDetails = () => {
    if (!selectedTopic || !selectedTopic.number) {
      return { title: 'Aktiviti', description: '' };
    }
    return ACTIVITY_DETAILS[selectedTopic.number] || { title: selectedTopic.title, description: '' };
  };

  // Construct the activity path based on the topic number
  const getActivityPath = () => {
    if (!selectedTopic || !selectedTopic.number) {
      return null;
    }
    return `articulate-activity/Activity-${selectedTopic.number}/index.html`;
  };

  const startActivity = () => {
    window.articulateActivityStates[topicKey] = 'playing';
    window.app.render();
  };

  const renderIntro = () => {
    const details = getActivityDetails();
    const content = document.createElement('div');
    content.className = `flex-1 p-8 ${details.backgroundImage || 'bg-white'} bg-cover bg-center flex flex-col items-center justify-center`;

    content.innerHTML = `
      <div class="text-center max-w-2xl animate-in fade-in slide-in-from-bottom-4">
        <div class="w-24 h-24 bg-[#F6AE4F] border-4 border-black rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl">
          ${getIcon('Activity', { size: 48, className: 'text-white' })}
        </div>
        
        <span class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 block">Aktiviti ${selectedTopic?.number || ''}</span>
        <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-6">${details.title}</h2>
        <p class="text-xl text-black font-medium mb-12 leading-relaxed">
          ${details.description}
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            id="btn-back-to-list"
            class="px-10 py-5 rounded-full border-4 border-black bg-white text-black text-lg font-bold hover:bg-gray-50 flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all"
          >
            ${getIcon('ChevronLeft', { size: 20 })} Kembali ke Senarai
          </button>
          <button 
            id="btn-start-activity"
            class="px-10 py-5 rounded-full bg-[#F06972] border-4 border-black text-white text-lg font-bold hover:bg-[#F06972] flex items-center justify-center gap-3 shadow-xl hover:scale-105 transition-all"
          >
            Mula Aktiviti ${getIcon('ChevronRight', { size: 20 })}
          </button>
        </div>
      </div>
    `;

    content.querySelector('#btn-start-activity').addEventListener('click', startActivity);
    content.querySelector('#btn-back-to-list').addEventListener('click', onBack);
    return content;
  };

  const renderActivity = () => {
    const content = document.createElement('div');
    content.className = "flex-1 bg-gray-50 flex flex-col relative overflow-hidden";

    const activityPath = getActivityPath();
    const details = getActivityDetails();

    if (!activityPath) {
      content.innerHTML = `
        <div class="flex-1 flex flex-col items-center justify-center p-8">
          <div class="text-center">
            <div class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              ${getIcon('AlertCircle', { size: 32, className: 'text-gray-400' })}
            </div>
            <h2 class="text-xl font-bold text-gray-900 mb-2">Aktiviti Tidak Ditemui</h2>
            <p class="text-gray-500">Sila pilih topik untuk memulakan aktiviti.</p>
          </div>
        </div>
      `;
    } else {
      content.innerHTML = `
        <div class="flex-1 overflow-y-auto custom-scrollbar">
          <div class="max-w-[1600px] w-full mx-auto p-8 md:p-12">
            
            <!-- Header with Topic Badge and Title -->
            <div class="mb-8 flex items-center gap-4">
              <span class="inline-block px-4 py-2 bg-[#F06972] border-2 border-black rounded-full text-xs font-bold text-black uppercase tracking-widest shadow-sm">
                ${selectedTopic.number}
              </span>
              <h2 class="h3-subsection text-black tracking-tight line-clamp-1">${details.title}</h2>
            </div>

            <!-- Main Content Area - Styled Container -->
            <div class="w-full flex justify-center">
              <div class="w-full max-w-[1050px] bg-white rounded-[2.5rem] shadow-2xl border-4 border-white overflow-hidden relative min-h-[600px]">
                <iframe 
                  id="activity-iframe"
                  src="${activityPath}" 
                  class="w-full h-full border-0 absolute inset-0"
                  style="min-height: 600px;"
                  allow="fullscreen"
                  allowfullscreen
                  title="Aktiviti ${selectedTopic.number}: ${details.title}"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      `;
    }

    return content;
  };

  // Determine which view to render
  const currentState = window.articulateActivityStates[topicKey];
  const currentView = currentState === 'intro' ? renderIntro() : renderActivity();

  return ModernShell({
    children: currentView,
    onHome,
    onBack,
    canGoBack: currentState === 'intro' ? false : canGoBack,
    showHome: currentState === 'intro' ? false : true,
    title: "Aktiviti",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic: onSelectTopic,
    activeTopicId: selectedTopic?.id,
    onTitle
  });
};
