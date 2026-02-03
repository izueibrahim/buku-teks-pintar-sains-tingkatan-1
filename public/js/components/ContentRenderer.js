window.ContentRenderer = {
  /**
   * Renders the content for a single page in the WatchScreen.
   * @param {Object} page - The page data from data.js
   * @returns {HTMLElement} The rendered content element
   */
  render(page) {
    const getIcon = window.getIcon;
    const container = document.createElement('div');
    container.className = "w-full h-full flex items-center justify-center relative bg-white overflow-hidden rounded-[2rem]";

    switch (page.type) {
      case 'video':
        if (page.videoSrc) {
          // Render actual video player
          container.innerHTML = `
            <div class="w-full h-full aspect-video bg-black relative flex items-center justify-center">
              <video 
                class="w-full h-full object-contain"
                controls
                playsinline
                autoplay
              >
                <source src="${page.videoSrc}" type="video/mp4">
                Your browser does not support the video tag.
              </video>
            </div>
          `;
        } else {
          // Fallback placeholder if no video source
          container.innerHTML = `
            <div class="w-full h-full aspect-video bg-black relative flex items-center justify-center group cursor-pointer">
              <div class="absolute inset-0 bg-gray-900/40 flex items-center justify-center">
                <div class="text-center">
                   <span class="text-white/80 font-black text-2xl tracking-widest block mb-2">VIDEO</span>
                   <span class="text-white/60 font-bold text-sm tracking-widest block">${page.title}</span>
                </div>
              </div>
              <div class="relative w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 border border-white/30">
                ${getIcon('Play', { size: 40, className: 'text-white fill-white ml-2' })}
              </div>
            </div>
          `;
        }
        break;

      case 'text':
        container.innerHTML = `
          <div class="p-12 text-center animate-in fade-in slide-in-from-bottom-4">
            <h3 class="h2-section mb-8 font-black text-gray-900">${page.title}</h3>
            <div class="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto font-medium">
               ${page.content}
            </div>
          </div>
        `;
        break;

      case 'interactive':
        // Host for interactive components
        if (typeof window[page.component] === 'function') {
          const interactiveNode = window[page.component](page.data || {});
          interactiveNode.className += " w-full h-full aspect-video";
          container.appendChild(interactiveNode);
        } else {
          container.innerHTML = `
            <div class="p-8 text-center text-red-500">
               Komponen interaktif "${page.component}" tidak dijumpai.
            </div>
          `;
        }
        break;

      case 'component':
        // Generic component fallback
        if (typeof window[page.component] === 'function') {
          container.appendChild(window[page.component](page.props || {}));
        } else {
          container.innerHTML = `<div class="p-8 text-center text-red-500">Komponen "${page.component}" tidak dijumpai.</div>`;
        }
        break;

      case 'iframe':
        // Render iframe for external content like Articulate
        if (page.iframeSrc) {
          container.innerHTML = `
            <div class="w-full h-full aspect-video relative bg-gray-100">
              <iframe 
                src="${page.iframeSrc}" 
                class="w-full h-full border-0 absolute inset-0 z-0"
                allow="fullscreen"
                allowfullscreen
                title="${page.title || 'External Content'}"
              ></iframe>

              ${page.instruction ? `
              <div class="w-full absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none z-10 flex justify-center">
                <span class="bg-[#F6AE4F] text-black px-6 py-3 rounded-full text-xs font-black backdrop-blur-xl border border-black border-2 shadow-2xl tracking-[0.2em] uppercase whitespace-nowrap animate-in fade-in slide-in-from-top-4 duration-700">
                  ${page.instruction}
                </span>
              </div>
              ` : ''}
            </div>
          `;
        } else {
          container.innerHTML = `<div class="p-8 text-center text-red-500">Sumber iframe tidak ditetapkan.</div>`;
        }
        break;

      default:
        container.innerHTML = `<div class="p-8 text-center text-gray-400 font-bold italic">Tiada kandungan untuk jenis ini.</div>`;
    }

    return container;
  }
};
