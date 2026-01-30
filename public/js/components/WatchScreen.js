window.WatchScreen = function ({ selectedTopic, onHome, onBack, canGoBack, onTopicChange, breadcrumbs, activeTopicId, onSelectTopic, watchCurrentPage }) {
  const ModernShell = window.ModernShell;
  const LEVEL_3_TOPICS = window.LEVEL_3_TOPICS;
  const getIcon = window.getIcon;

  const activeSub = selectedTopic || LEVEL_3_TOPICS[0];
  const contentPages = activeSub.contentPages || [{ type: 'video', title: 'Video Preview', content: 'Video preview content' }];

  const currentPageIndex = watchCurrentPage || 0;
  const currentPage = contentPages[currentPageIndex];
  const nextPage = contentPages[currentPageIndex + 1];
  const hasNextPage = currentPageIndex < contentPages.length - 1;
  const hasPrevPage = currentPageIndex > 0;

  const handleNextPage = () => {
    if (hasNextPage) {
      window.app.watchCurrentPage++;
      window.app.render();
    }
  };

  const handlePrevPage = () => {
    if (hasPrevPage) {
      window.app.watchCurrentPage--;
      window.app.render();
    }
  };

  const renderContent = () => {
    const content = document.createElement('div');
    content.className = "flex-1 bg-gray-50 flex flex-col relative overflow-hidden";

    content.innerHTML = `
        <div class="flex-1 overflow-y-auto custom-scrollbar">
          <div class="max-w-[1600px] w-full mx-auto p-8 md:p-12">
            
            <!-- Header with Controls -->
            <div class="mb-8 flex items-center justify-between gap-6">
              <!-- Left: Original Title -->
              <div class="flex items-center gap-4">
                <span class="inline-block px-4 py-2 bg-[#F06972] border-2 border-black rounded-full text-xs font-bold text-black uppercase tracking-widest shadow-sm">
                  ${activeSub.number}
                </span>
                <h2 class="h3-subsection text-black tracking-tight line-clamp-1">${activeSub.desc}</h2>
              </div>

              <!-- Right: All Controls -->
              <div class="flex items-center gap-3 flex-shrink-0">
                <!-- Pagination Controls -->
                <button id="btn-prev" ${!hasPrevPage ? 'disabled' : ''} class="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center transition-all ${!hasPrevPage ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#F06972] hover:text-black active:scale-95'}">
                  ${getIcon('ChevronLeft', { size: 18 })}
                </button>
                <div class="px-3 py-2 bg-gray-100 rounded-xl border-2 border-black">
                  <span class="text-xs font-black whitespace-nowrap">${currentPageIndex + 1} / ${contentPages.length}</span>
                </div>
                <button id="btn-next" class="w-10 h-10 rounded-xl border-2 border-black bg-[#F06972] text-white flex items-center justify-center hover:bg-[#F06972] hover:text-black active:scale-95">
                  ${hasNextPage ? getIcon('ChevronRight', { size: 18 }) : getIcon('Check', { size: 18 })}
                </button>

                <!-- Divider -->
                <div class="w-px h-8 bg-gray-300"></div>

                <!-- Media & View Controls -->
                ${currentPage.type === 'video' ? `
                  <button id="btn-play-pause" class="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-all active:scale-95" title="Play/Pause">
                    ${getIcon('Play', { size: 18 })}
                  </button>
                ` : ''}
                <button id="btn-toggle-transcript" class="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-all active:scale-95" title="Toggle Transcript">
                  ${getIcon('FileText', { size: 18 })}
                </button>
              </div>
            </div>

            <!-- Main Content Area -->
            <div class="flex flex-col lg:flex-row gap-8 min-h-0">
              
              <!-- Content Display -->
              <div class="transition-all duration-500 ease-in-out" id="main-content-wrapper" style="width: 66.666667%;">
                <div id="main-content-target" class="w-full bg-white rounded-[2.5rem] shadow-2xl border-4 border-white overflow-hidden relative flex items-center justify-center min-h-[500px]">
                   <!-- Content loaded by ContentRenderer -->
                </div>
              </div>

              <!-- Transcript Sidebar -->
              <div class="transition-all duration-500 ease-in-out" id="transcript-wrapper" style="width: 33.333333%;">
                <div class="bg-white rounded-[2.5rem] border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
                  <div class="px-8 py-6 border-b border-gray-100 bg-gray-50/50 flex-shrink-0">
                     <div class="flex items-center gap-3 mb-4">
                        <div class="w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-lg">
                           ${getIcon('FileText', { size: 18, className: 'text-white' })}
                        </div>
                        <div class="flex flex-col">
                           <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Nota & Info</span>
                           <span class="text-xs font-bold text-gray-900 uppercase tracking-widest leading-none">Transkrip Narasi</span>
                        </div>
                     </div>
                  </div>
                  <div class="p-8 overflow-y-auto custom-scrollbar flex-1">
                    <p class="text-lg text-gray-700 leading-relaxed font-semibold mb-6">
                      ${activeSub.transcript}
                    </p>
                    <div class="mt-6 pt-6 border-t border-gray-100 bg-gray-50/50 -mx-8 -mb-8 p-8">
                       <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-3">Ringkasan Halaman ${currentPageIndex + 1}:</span>
                       <div class="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                          <p class="text-sm text-gray-800 font-bold leading-snug">
                            ${currentPage.title}
                          </p>
                          <p class="text-xs text-gray-500 mt-2">
                             ${currentPage.type === 'video' ? 'Kandungan visual animasi' : 'Nota dan rujukan teks'}
                          </p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
    `;

    content.querySelector('#btn-prev').addEventListener('click', handlePrevPage);
    content.querySelector('#btn-next').addEventListener('click', hasNextPage ? handleNextPage : () => {
      alert("Tahniah! Anda telah selesai topik ini.");
      onHome();
    });

    // Transcript toggle functionality
    const transcriptWrapper = content.querySelector('#transcript-wrapper');
    const mainContentWrapper = content.querySelector('#main-content-wrapper');
    const btnToggleTranscript = content.querySelector('#btn-toggle-transcript');
    let isTranscriptVisible = true;

    if (btnToggleTranscript && transcriptWrapper && mainContentWrapper) {
      btnToggleTranscript.addEventListener('click', () => {
        isTranscriptVisible = !isTranscriptVisible;

        if (isTranscriptVisible) {
          transcriptWrapper.style.width = '33.333333%';
          transcriptWrapper.style.opacity = '1';
          mainContentWrapper.style.width = '66.666667%';
          btnToggleTranscript.classList.remove('bg-gray-200');
        } else {
          transcriptWrapper.style.width = '0';
          transcriptWrapper.style.opacity = '0';
          mainContentWrapper.style.width = '100%';
          btnToggleTranscript.classList.add('bg-gray-200');
        }
      });
    }

    // Play/Pause functionality for videos
    const btnPlayPause = content.querySelector('#btn-play-pause');
    if (btnPlayPause && currentPage.type === 'video') {
      let isPlaying = false;
      btnPlayPause.addEventListener('click', () => {
        const videoElement = content.querySelector('video');
        if (videoElement) {
          if (isPlaying) {
            videoElement.pause();
            btnPlayPause.innerHTML = getIcon('Play', { size: 20 });
          } else {
            videoElement.play();
            btnPlayPause.innerHTML = getIcon('Pause', { size: 20 });
          }
          isPlaying = !isPlaying;
        }
      });
    }

    // Use ContentRenderer for modular content
    const contentTarget = content.querySelector('#main-content-target');
    if (contentTarget) {
      contentTarget.appendChild(window.ContentRenderer.render(currentPage));
    }

    return content;
  };

  return ModernShell({
    children: renderContent(),
    onHome, onBack, canGoBack,
    title: "Tonton dan Pelajari",
    breadcrumbs: breadcrumbs,
    showSidebar: true,
    onSelectTopic: onSelectTopic || onTopicChange,
    activeTopicId: activeSub.id
  });
};
