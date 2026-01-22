window.ActivitySelectionScreen = function (props) {
  const ModernShell = window.ModernShell;
  const getIcon = window.getIcon;
  const { onNavigate, onHome, onBack, canGoBack } = props;

  const content = document.createElement('div');
  content.className = "flex-1 p-6 md:p-12 bg-white flex flex-col justify-center overflow-y-auto";

  content.innerHTML = `
        <div class="max-w-5xl mx-auto w-full pb-10">
          <div class="text-center mb-10 md:mb-16">
            <h2 class="text-3xl md:text-5xl font-black text-gray-900 mb-4">Pilih Jenis Aktiviti</h2>
            <p class="text-lg md:text-xl text-gray-400 font-medium">Anda ingin bermain atau melakukan simulasi?</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <!-- Game Option -->
            <button id="btn-game"
              class="w-full group relative bg-black rounded-[2.5rem] p-8 md:p-12 text-left overflow-hidden hover:scale-[1.02] transition-all duration-500 shadow-xl"
            >
              <div class="relative z-10 pointer-events-none">
                <div class="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center text-white mb-6 md:mb-8 backdrop-blur-md">
                  ${getIcon('Gamepad2', { size: 32, className: 'md:w-10 md:h-10' })}
                </div>
                <h3 class="text-2xl md:text-3xl font-black text-white mb-2">Permainan</h3>
                <p class="text-gray-400 font-medium mb-6 md:mb-8 text-sm md:text-base">Lab Challenge: Cabaran Makmal</p>
                <div class="inline-flex items-center gap-3 text-white font-bold bg-white/10 px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base">
                  Mula Bermain ${getIcon('ChevronRight', { size: 20 })}
                </div>
              </div>
              <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-white/10 transition-colors pointer-events-none"></div>
            </button>

            <!-- Interactive Option -->
            <button id="btn-interactive"
              class="w-full group relative bg-gray-50 rounded-[2.5rem] p-8 md:p-12 text-left overflow-hidden hover:scale-[1.02] transition-all duration-500 hover:shadow-xl border border-gray-200"
            >
              <div class="relative z-10 pointer-events-none">
                <div class="w-16 h-16 md:w-20 md:h-20 bg-white border border-gray-200 rounded-full flex items-center justify-center text-black mb-6 md:mb-8 shadow-sm">
                  ${getIcon('MousePointerClick', { size: 32, className: 'md:w-10 md:h-10' })}
                </div>
                <h3 class="text-2xl md:text-3xl font-black text-gray-900 mb-2">Interaktif</h3>
                <p class="text-gray-500 font-medium mb-6 md:mb-8 text-sm md:text-base">Simulasi: Bolehkah Ini Dilakukan?</p>
                <div class="inline-flex items-center gap-3 text-black font-bold bg-white border border-gray-200 px-4 py-2 md:px-6 md:py-3 rounded-full shadow-sm text-sm md:text-base">
                  Mula Simulasi ${getIcon('ChevronRight', { size: 20 })}
                </div>
              </div>
              <div class="absolute top-0 right-0 w-64 h-64 bg-gray-200 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-gray-300 transition-colors pointer-events-none"></div>
            </button>
          </div>
        </div>
    `;

  content.querySelector('#btn-game').addEventListener('click', () => onNavigate('game'));
  content.querySelector('#btn-interactive').addEventListener('click', () => onNavigate('interactive'));

  return ModernShell({
    children: content,
    onHome, onBack, canGoBack,
    title: "Pilihan Aktiviti"
  });
}
