window.VideoIntroScreen = function ({ onNext }) {
  const getIcon = window.getIcon;
  const meta = DataService.meta;
  const container = document.createElement('div');
  container.className = "h-screen w-full bg-black flex flex-col items-center justify-center relative overflow-hidden";

  container.innerHTML = `
    <!-- Video Player -->
    <div class="absolute inset-0 flex items-center justify-center bg-black">
      <video 
        id="intro-video"
        class="w-full h-full object-cover"
        autoplay
        playsinline
      >
        <source src="${meta.introVideoSrc || './src/video/video1.mp4'}" type="video/mp4">
        Your browser does not support the video tag.
      </video>
    </div>
    
    <!-- Skip Button -->
    <button 
      id="btn-skip"
      class="absolute bottom-8 right-8 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white text-sm font-bold transition-all z-20"
    >
      ${window.LanguageService.t('common.btn_skip')}
    </button>
  `;

  // // Auto navigate timer
  // const timer = setTimeout(() => {
  //   onNext();
  // }, 15000);

  // Get video element and ensure it plays
  const videoElement = container.querySelector('video');
  if (videoElement) {
    // Attempt to play the video
    videoElement.play().catch(err => {
      console.log('Video autoplay prevented:', err);
    });

    // Click to unmute and show controls
    videoElement.addEventListener('click', () => {
      videoElement.muted = false;
      videoElement.controls = true;
    });

    // Auto-advance when video ends
    videoElement.addEventListener('ended', () => {
      onNext();
    });
  }

  // Listeners
  container.querySelector('#btn-skip').addEventListener('click', () => {
    // Pause video if playing
    if (videoElement) {
      videoElement.pause();
    }
    onNext();
  });

  return container;
};
