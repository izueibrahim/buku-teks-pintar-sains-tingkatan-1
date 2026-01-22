window.VideoIntroScreen = function ({ onNext }) {
  const getIcon = window.getIcon;
  const container = document.createElement('div');
  container.className = "h-screen w-full bg-black flex flex-col items-center justify-center relative overflow-hidden";

  container.innerHTML = `
    <!-- Mock Video UI -->
    <div class="absolute inset-0 flex items-center justify-center">
      <div class="w-full h-full bg-gray-900 flex items-center justify-center relative">
         <span class="opacity-50 animate-pulse">${getIcon('PlayCircle', { size: 80, className: 'text-white' })}</span>
         <span class="absolute bottom-10 text-white text-sm font-bold tracking-widest uppercase">Memainkan Video Pengenalan...</span>
      </div>
      
      <!-- Skip Button -->
      <button 
        id="btn-skip"
        class="absolute bottom-8 right-8 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-bold transition-all z-20"
      >
        Langkau Video (Skip)
      </button>
    `;

  // Auto navigate timer
  const timer = setTimeout(() => {
    onNext();
  }, 5000);

  // Listeners
  container.querySelector('#btn-skip').addEventListener('click', () => {
    clearTimeout(timer);
    onNext();
  });

  return container;
};
