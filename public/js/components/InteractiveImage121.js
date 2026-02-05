window.InteractiveImage121 = function (props = {}) {
  const getIcon = window.getIcon;
  const markers = [
    {
      id: 1,
      x: 21, y: 30,
      type: 'safe',
      title: 'Memakai Cermin Mata Keselamatan',
      desc: 'Perbuatan ini melindungi mata daripada percikan bahan kimia.'
    },
    {
      id: 2,
      x: 30, y: 55,
      type: 'safe',
      title: 'Jauhkan Bahan Mudah Terbakar',
      desc: 'Perbuatan ini mengurangkan risiko kebakaran di dalam makmal.'
    },
    {
      id: 3,
      x: 30, y: 35,
      type: 'unsafe',
      title: 'Mengahalakan Hujung Tabung Uji Ke Arah Rakan',
      desc: 'Perbuatan ini boleh menyebabkan kecederaan kepada orang lain.'
    },
    {
      id: 4,
      x: 80, y: 30,
      type: 'unsafe',
      title: 'Menghidu Bahan Kimia Secara Terus',
      desc: 'Perbuatan ini boleh membahayakan kesihatan.'
    },
    {
      id: 5,
      x: 63, y: 55,
      type: 'unsafe',
      title: 'Makan atau Minum di Dalam Makmal',
      desc: 'Perbuatan ini boleh menyebabkan pencemaran dan keracunan.'
    },
    {
      id: 6,
      x: 59, y: 23,
      type: 'unsafe',
      title: 'Meletakan Bahan Mudah Terbakar Berdekatan Dengan Api',
      desc: 'Perbuatan ini boleh menyebabkan kebakaran atau letupan.'
    }
  ];

  // Internal state management
  if (window.activeMarkerId121 === undefined) window.activeMarkerId121 = null;
  const activeMarker = markers.find(m => m.id === window.activeMarkerId121);

  const container = document.createElement('div');
  container.className = "w-full h-full relative bg-gray-100 overflow-hidden";

  container.innerHTML = `
    <!-- Image Backdrop -->
    <div class="absolute inset-0 bg-cover bg-center" style="background-image: url('src/img/content1.png'); opacity: 0.9;"></div>
    <div class="absolute inset-0 bg-white/10 backdrop-brightness-110"></div>

    <!-- Markers -->
    ${markers.map(m => `
      <button
        data-marker-id="${m.id}"
        style="top: ${m.y}%; left: ${m.x}%;"
        class="absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center shadow-2xl transform transition-all hover:scale-125 z-10
          ${m.type === 'safe' ? 'bg-[#71B17B] text-white animate-pulse' : 'bg-[#F06972] text-white animate-bounce-slow'}
        "
      >
        ${m.type === 'safe' ? getIcon('Check', { size: 20 }) : getIcon('AlertTriangle', { size: 20 })}
      </button>
    `).join('')}

    <!-- Pop-up Overlay -->
    ${activeMarker ? `
      <div class="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-md p-6 animate-in fade-in duration-300">
        <div class="bg-white rounded-[2.5rem] p-8 max-w-md w-full shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] relative border border-black border-2">
          
          <button id="close-marker-popup" class="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors">
            ${getIcon('X', { size: 24, className: 'text-gray-400' })}
          </button>
          
          <div class="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${activeMarker.type === 'safe' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}">
            ${activeMarker.type === 'safe' ? getIcon('Check', { size: 32 }) : getIcon('AlertTriangle', { size: 32 })}
          </div>

          <h4 class="text-2xl font-black text-gray-900 mb-3 tracking-tight">${activeMarker.title}</h4>
          <p class="text-gray-500 text-lg leading-relaxed mb-8 font-medium">
            ${activeMarker.desc}
          </p>
          
          <button id="faham-marker-btn" class="w-full py-5 bg-[#F06972] border-2 border-black text-white rounded-2xl font-black text-sm hover:bg-[#F06972] transition-all hover:scale-[1.02] active:scale-95 shadow-lg uppercase tracking-widest">
            Faham
          </button>
        </div>
      </div>
    ` : ''}

    <!-- Helper text -->
    <div class="w-full absolute top-8 left-1/4 pointer-events-none transition-opacity ${activeMarker ? 'opacity-0' : 'opacity-100'}">
      <span class="bg-[#F6AE4F] text-black px-6 py-3 rounded-full text-xs font-black backdrop-blur-xl border border-black border-2 shadow-2xl -translate-x-1/2 -translate-y-1/2 tracking-[0.2em] uppercase">
        Klik pada ikon untuk mengetahui lebih lanjut
      </span>
    </div>
  `;

  // Event Listeners
  container.querySelectorAll('[data-marker-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.activeMarkerId121 = parseInt(btn.dataset.markerId);
      window.app.render();
    });
  });

  if (activeMarker) {
    const handleClose = () => {
      window.activeMarkerId121 = null;
      window.app.render();
    };
    container.querySelector('#close-marker-popup').addEventListener('click', handleClose);
    container.querySelector('#faham-marker-btn').addEventListener('click', handleClose);
  }

  return container;
};
