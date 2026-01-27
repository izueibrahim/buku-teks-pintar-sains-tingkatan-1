window.TitleScreen = function ({ onStart, onBack }) {
  const getIcon = window.getIcon;
  const container = document.createElement('div');
  container.className = "h-screen flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden";
  container.style.backgroundImage = "url('src/bg/bg.png')";
  container.style.backgroundSize = "cover";
  container.style.backgroundPosition = "center";
  container.style.backgroundRepeat = "no-repeat";

  container.innerHTML = `
      <div class="absolute inset-0 bg-white/10 z-0"></div>
      <div class="absolute top-6 left-8 z-50">  ${onBack ? `
          <button id="btn-back"
            class="p-3 rounded-full hover:bg-white transition-colors border border-transparent hover:border-gray-200 text-gray-900 bg-white/80 backdrop-blur-sm"
            title="Kembali"
          >
            ${getIcon('ArrowLeft', { size: 24 })}
          </button>
        ` : ''}
      </div>

      <div class="z-10 text-center max-w-5xl px-6 flex flex-col items-center animate-in fade-in zoom-in duration-1000">
        <div class="mb-12 animate-in fade-in zoom-in duration-1000 delay-200">
          <img src="src/bg/title.png" alt="Pengenalan Sains Dan Langkah Keselamatan" class="max-w-xl w-full h-auto drop-shadow-2xl" />
        </div>
      
        <button id="start-btn"
          class="group relative inline-flex items-center justify-center px-10 py-4 bg-[#F16B72] text-center text-white text-lg border border-black border-4 font-bold tracking-wide rounded-full overflow-hidden transition-all hover:scale-105 shadow-xl hover:shadow-2xl">

          <span class="relative z-10 flex items-center gap-3">
            Mula ${getIcon('ChevronRight', { size: 32 })}
          </span>
        </button>
      </div>
    `;

  container.querySelector('#start-btn').addEventListener('click', onStart);
  if (onBack) {
    container.querySelector('#btn-back').addEventListener('click', onBack);
  }

  return container;
}
