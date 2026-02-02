window.WatchScreen = function ({ selectedTopic, onHome, onBack, canGoBack, onTopicChange, breadcrumbs, activeTopicId, onSelectTopic, watchCurrentPage, onTitle }) {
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
                ${currentPage.audioSrc ? `
                  <button id="btn-audio-control" class="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-all active:scale-95" title="Play/Stop Audio">
                    ${getIcon('Volume2', { size: 18 })}
                  </button>
                ` : ''}
                <button id="btn-toggle-transcript" class="w-10 h-10 rounded-xl border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-all active:scale-95" title="Toggle Transcript">
                  ${getIcon('FileText', { size: 18 })}
                </button>
              </div>
            </div>

            <!-- Main Content Area -->
            <div class="flex flex-col lg:flex-row gap-8 min-h-0 relative">
              
              <!-- Content Display -->
              <div class="transition-all duration-500 ease-in-out relative" id="main-content-wrapper" style="width: 66.666667%;">
                <div id="main-content-target" class="w-full bg-white rounded-[2.5rem] shadow-2xl border-4 border-white overflow-hidden relative flex items-center justify-center min-h-[500px]">
                   <!-- Content loaded by ContentRenderer -->
                </div>

                <!-- Next Page Overlay (Hidden by default) -->
                <div id="next-overlay" class="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-[2.5rem] hidden animate-in fade-in duration-500">
                  <button id="btn-next-overlay" class="group flex items-center gap-4 px-10 py-5 bg-[#F06972] border-4 border-black rounded-full shadow-[0_0_50px_rgba(240,105,114,0.4)] hover:scale-110 active:scale-95 transition-all">
                    <span class="text-2xl font-black text-black uppercase tracking-widest">Seterusnya</span>
                    <div class="w-10 h-10 rounded-full flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                      ${getIcon('ChevronRight', { size: 24 })}
                    </div>
                  </button>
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

     <!-- Completion Modal (Hidden by default) -->
     <div id="completion-modal" class="absolute inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm hidden animate-in fade-in duration-300">
       <div class="bg-white rounded-[2rem] p-8 max-w-lg w-full mx-4 shadow-2xl border-4 border-black text-center transform transition-all scale-100">
          <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            ${getIcon('Check', { size: 40, className: 'text-green-600' })}
          </div>
          <h3 class="text-2xl font-black text-gray-900 mb-2">Tahniah!</h3>
          <p class="text-gray-500 font-medium mb-8">Anda telah selesai mempelajari topik ini.</p>

          <div class="flex flex-col gap-3">
            <button id="btn-modal-next-topic" class="w-full py-4 bg-[#F06972] border-2 border-black rounded-xl text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg flex items-center justify-center gap-2">
              Topik Seterusnya
              ${getIcon('ChevronRight', { size: 20 })}
            </button>
            <button id="btn-modal-home" class="w-full py-4 bg-[#F6AE4F] border-2 border-black rounded-xl text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg flex items-center justify-center gap-2">
              ${getIcon('Home', { size: 20 })} Kembali ke Menu
            </button>
            <button id="btn-modal-logout" class="w-full py-4 bg-white border-2 border-black rounded-xl text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg flex items-center justify-center gap-2">
              ${getIcon('LogOut', { size: 20 })} Keluar ke Mula
            </button>
          </div>
        </div>
      </div>
    `;

    // Logic to find next topic
    const currentTopicIndex = LEVEL_3_TOPICS.findIndex(t => t.id === activeSub.id);
    const nextTopic = currentTopicIndex !== -1 && currentTopicIndex < LEVEL_3_TOPICS.length - 1
      ? LEVEL_3_TOPICS[currentTopicIndex + 1]
      : null;

    content.querySelector('#btn-prev').addEventListener('click', handlePrevPage);

    // Wire up pagination Next button
    content.querySelector('#btn-next').addEventListener('click', () => {
      if (hasNextPage) {
        handleNextPage();
      } else {
        // Show completion modal
        const modal = content.querySelector('#completion-modal');
        if (modal) {
          const btnNextTopic = modal.querySelector('#btn-modal-next-topic');

          // If no next topic, hide the "Next Topic" button or change behavior
          if (!nextTopic) {
            if (btnNextTopic) btnNextTopic.style.display = 'none';
          }

          modal.classList.remove('hidden');
        }
      }
    });

    // Modal Button Listeners
    const btnModalHome = content.querySelector('#completion-modal #btn-modal-home');
    const btnModalNextTopic = content.querySelector('#completion-modal #btn-modal-next-topic');
    const btnModalLogout = content.querySelector('#completion-modal #btn-modal-logout');

    if (btnModalHome) btnModalHome.addEventListener('click', onHome);
    if (btnModalLogout) btnModalLogout.addEventListener('click', onTitle);

    if (btnModalNextTopic) {
      btnModalNextTopic.addEventListener('click', () => {
        if (nextTopic && onSelectTopic) {
          onSelectTopic(nextTopic);
        } else {
          onHome();
        }
      });
    }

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

    // Use ContentRenderer for modular content
    const contentTarget = content.querySelector('#main-content-target');
    if (contentTarget) {
      contentTarget.appendChild(window.ContentRenderer.render(currentPage));
    }

    // --- Post-Append Logic (Elements now exist in DOM) ---

    // Play/Pause & Ended functionality for videos
    const btnPlayPause = content.querySelector('#btn-play-pause');
    if (btnPlayPause && currentPage.type === 'video') {
      let isPlaying = true; // Initial state for autoplay
      btnPlayPause.innerHTML = getIcon('Pause', { size: 18 });

      const videoElement = content.querySelector('video');
      if (videoElement) {
        // Handle unmuted play (might be blocked)
        videoElement.play().catch(err => {
          console.log("Unmuted autoplay blocked, waiting for interaction:", err);
          isPlaying = false;
          btnPlayPause.innerHTML = getIcon('Play', { size: 18 });
        });

        // Add ended event to show next button overlay
        videoElement.onended = () => {
          console.log("Video style ended, showing next button...");
          const overlay = content.querySelector('#next-overlay');
          if (overlay) {
            overlay.classList.remove('hidden');
          }
        };
      }

      // Next overlay button click listener (already defined in HTML, but specifically for this sub-module logic)
      const btnNextOverlay = content.querySelector('#btn-next-overlay');
      if (btnNextOverlay) {
        btnNextOverlay.addEventListener('click', handleNextPage);
      }

      btnPlayPause.addEventListener('click', () => {
        if (videoElement) {
          if (isPlaying) {
            videoElement.pause();
            btnPlayPause.innerHTML = getIcon('Play', { size: 18 });
          } else {
            videoElement.play().catch(err => console.log("Video play failed:", err));
            btnPlayPause.innerHTML = getIcon('Pause', { size: 18 });
          }
          isPlaying = !isPlaying;
        }
      });
    }

    // Audio control functionality (Post-Append)
    const btnAudioControl = content.querySelector('#btn-audio-control');
    if (btnAudioControl && currentPage.audioSrc) {
      let isAudioPlaying = true; // Set to true for autoplay
      btnAudioControl.innerHTML = getIcon('VolumeX', { size: 18 });

      const triggerPlay = () => {
        const audioElement = content.querySelector('audio');
        if (audioElement) {
          audioElement.play().catch(err => {
            console.log("Audio autoplay failed:", err);
            isAudioPlaying = false;
            btnAudioControl.innerHTML = getIcon('Volume2', { size: 18 });
          });
        }
      };

      // Small delay to ensure DOM is ready
      setTimeout(triggerPlay, 100);

      btnAudioControl.addEventListener('click', () => {
        const audioElement = content.querySelector('audio');
        if (audioElement) {
          if (isAudioPlaying) {
            audioElement.pause();
            audioElement.currentTime = 0;
            btnAudioControl.innerHTML = getIcon('Volume2', { size: 18 });
          } else {
            audioElement.play();
            btnAudioControl.innerHTML = getIcon('VolumeX', { size: 18 });
          }
          isAudioPlaying = !isAudioPlaying;
        }
      });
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
    activeTopicId: activeSub.id,
    onTitle
  });
};
