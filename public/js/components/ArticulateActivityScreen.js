window.ArticulateActivityScreen = function ({ selectedTopic, onHome, onBack, canGoBack, breadcrumbs }) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;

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
        <div class="flex-1 relative">
          <iframe 
            id="activity-iframe"
            src="${activityPath}" 
            class="w-full h-full border-0"
            allow="fullscreen"
            allowfullscreen
            title="Aktiviti ${selectedTopic.number}: ${selectedTopic.title}"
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
    title: selectedTopic ? `Aktiviti: ${selectedTopic.title}` : "Aktiviti",
    breadcrumbs: breadcrumbs,
    showSidebar: false
  });
};
