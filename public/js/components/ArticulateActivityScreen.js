window.ArticulateActivityScreen = function ({ selectedTopic, onHome, onBack, canGoBack, breadcrumbs, onSelectTopic }) {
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
      onSelectTopic
    });
  }

  // Activity titles mapping
  const ACTIVITY_TITLES = {
    '1.2.1': 'Selamat atau Tidak Selamat?',
    '1.2.2': 'Peralatan Keselamatan di dalam Makmal Sains.',
    '1.2.3': 'Radas Makmal dan Fungsinya.',
    '1.2.4': 'Rajah Radas Saintifik: Betul atau Salah?',
    '1.2.5': 'Simbol amaran bahaya di dalam makmal.'
  };

  // Get activity title based on topic number
  const getActivityTitle = () => {
    if (!selectedTopic || !selectedTopic.number) {
      return 'Aktiviti';
    }
    return ACTIVITY_TITLES[selectedTopic.number] || selectedTopic.title;
  };

  // Construct the activity path based on the topic number
  const getActivityPath = () => {
    if (!selectedTopic || !selectedTopic.number) {
      return null;
    }
    // Activity folders are named like Activity-1.2.1, Activity-1.2.2, etc.
    return `articulate-activity/Activity-${selectedTopic.number}/index.html`;
  };

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 flex flex-col bg-white overflow-hidden";

    const activityPath = getActivityPath();
    const activityTitle = getActivityTitle();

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
        <!-- Activity Header -->
        <div class="px-6 py-4 flex items-center gap-4">
          <span class="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-[#F06972] text-white text-sm font-bold border-2 border-black shadow-sm">
            ${selectedTopic.number}
          </span>
          <h2 class="text-black text-xl md:text-2xl font-bold tracking-tight">
            ${activityTitle}
          </h2>
        </div>
        
        <!-- Activity Content iframe -->
        <div class="flex-1 relative bg-white">
          <iframe 
            id="activity-iframe"
            src="${activityPath}" 
            class="w-full h-full border-0"
            allow="fullscreen"
            allowfullscreen
            title="Aktiviti ${selectedTopic.number}: ${activityTitle}"
          ></iframe>
        </div>
      `;
    }

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome,
    onBack,
    canGoBack,
    title: "Aktiviti",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic: onSelectTopic,
    activeTopicId: selectedTopic?.id
  });
};
