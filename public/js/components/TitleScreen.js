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
      <div class="absolute top-6 left-8 z-50">
        ${onBack ? `
          <button id="btn-back"
            class="p-3 rounded-full hover:bg-white transition-colors border border-transparent hover:border-gray-200 text-gray-900 bg-white/80 backdrop-blur-sm"
            title="Kembali"
          >
            ${getIcon('ArrowLeft', { size: 24 })}
          </button>
        ` : ''}
      </div>

      <div class="z-10 text-center max-w-5xl px-6 flex flex-col items-center animate-in fade-in zoom-in duration-1000">
        <span class="inline-block py-2 px-6 border border-gray-200 rounded-full text-xs font-bold tracking-[0.2em] text-gray-500 mb-10 uppercase bg-white/90 backdrop-blur-sm shadow-sm">
          Sains Tingkatan 1
        </span>
        <div class="flex flex-col items-center gap-2 mb-8">
            <span class="h1-section font-black uppercase tracking-wider px-3 py-1 rounded-md bg-black text-white self-center">BAB 1.0</span>
            <h1 class="h2-section text-gray-900 leading-tight">
              PENGENALAN SAINS<br />
              <span class="text-gray-400">DAN LANGKAH</span><br />
              KESELAMATAN
            </h1>
        </div>
        <div class="h-1.5 w-32 bg-black mt-4 mb-16"></div>
        <button id="start-btn"
          class="group relative inline-flex items-center justify-center px-12 py-6 bg-black text-white text-lg font-bold tracking-wide rounded-full overflow-hidden transition-all hover:scale-105 shadow-xl hover:shadow-2xl"
        >
          <span class="relative z-10 flex items-center gap-3">
            Mula Sekarang ${getIcon('ChevronRight', { size: 20 })}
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
