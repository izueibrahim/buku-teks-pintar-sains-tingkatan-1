window.TitleScreen = function ({ onStart }) {
  const getIcon = window.getIcon;
  const meta = DataService.meta;
  const container = document.createElement('div');
  container.className = "h-screen flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden";
  container.style.backgroundImage = `url('${meta.titleBackground || 'src/bg/bg.png'}')`;
  container.style.backgroundSize = "cover";
  container.style.backgroundPosition = "center";
  container.style.backgroundRepeat = "no-repeat";

  container.innerHTML = `
      <div class="absolute inset-0 bg-white/10 z-0"></div>
      
      <!-- Top Right: Audio Control -->
      <div class="absolute top-6 right-8 z-50">
        <button id="btn-audio-toggle" 
          class="w-14 h-14 rounded-full bg-[#F16B72] border-4 border-black flex items-center justify-center text-black transition-all hover:scale-110 active:scale-95 shadow-xl"
          title="${window.LanguageService.t('title.audio_toggle')}"
        >
          ${getIcon('Volume2', { size: 30 })}
        </button>
      </div>

      <audio id="title-audio" src="${meta.titleAudio || 'src/audio/audio.wav'}" autoplay loop></audio>

      <div class="z-10 text-center max-w-5xl px-6 flex flex-col items-center animate-in fade-in zoom-in duration-1000">
        <div class="mb-12 animate-in fade-in zoom-in duration-1000 delay-200">
          <img src="${meta.titleImage || 'src/bg/title.png'}" alt="${meta.titleImageAlt || ''}" class="max-w-xl w-full h-auto drop-shadow-2xl" />
        </div>
      
        <button id="start-btn"
          class="group relative inline-flex items-center justify-center px-10 py-4 bg-[#F16B72] text-center text-black text-lg border border-black border-4 font-bold tracking-wide rounded-full overflow-hidden transition-all hover:scale-105 shadow-xl hover:shadow-2xl">

          <span class="relative z-10 flex items-center gap-3">
            ${window.LanguageService.t('common.btn_start')} ${getIcon('ChevronRight', { size: 32 })}
          </span>
        </button>
      </div>
    `;

  const startBtn = container.querySelector('#start-btn');
  const audioToggle = container.querySelector('#btn-audio-toggle');
  const titleAudio = container.querySelector('#title-audio');
  let isPlaying = true; // Set to true as we're attempting autoplay

  // Force play in case autoplay attribute is blocked (chrome/safari)
  titleAudio.play().catch(err => {
    console.log("Autoplay blocked, waiting for interaction");
    isPlaying = false;
    audioToggle.innerHTML = getIcon('Volume2', { size: 30 });
  });

  startBtn.addEventListener('click', () => {
    if (titleAudio) {
      titleAudio.pause();
    }
    onStart();
  });

  audioToggle.addEventListener('click', () => {
    if (isPlaying) {
      titleAudio.pause();
      audioToggle.innerHTML = getIcon('Volume2', { size: 30 });
    } else {
      titleAudio.play().catch(err => console.log("Audio play failed:", err));
      audioToggle.innerHTML = getIcon('VolumeX', { size: 30 });
    }
    isPlaying = !isPlaying;
  });

  return container;
}
