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
        <div class="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar pb-48">
          <div class="max-w-[1600px] w-full mx-auto z-10">
            
            <!-- Header Ringkas -->
            <div class="mb-8 flex items-center gap-4">
               <span class="inline-block px-4 py-2 bg-white border border-gray-200 rounded-full text-xs font-bold text-gray-900 uppercase tracking-widest shadow-sm">
                 ${activeSub.number}
               </span>
               <h2 class="h3-subsection text-gray-900 tracking-tight line-clamp-1">${activeSub.desc}</h2>
            </div>

            <!-- Susun Atur Utama -->
            <div class="flex flex-col lg:flex-row gap-8 min-h-0">
              
              <!-- Kiri: Konten Utama -->
              <div class="lg:w-2/3">
                <div class="w-full bg-white rounded-[2.5rem] shadow-2xl border-4 border-white overflow-hidden relative flex items-center justify-center min-h-[450px]">
                   ${currentPage.type === 'video' ? `
                     <div class="w-full aspect-video bg-black relative flex items-center justify-center group cursor-pointer">
                       <div class="absolute inset-0 bg-gray-900/40 flex items-center justify-center">
                         <div class="text-center">
                            <span class="text-white/80 font-black text-2xl tracking-widest block mb-2">VIDEO</span>
                            <span class="text-white/60 font-bold text-sm tracking-widest block">${currentPage.title}</span>
                         </div>
                       </div>
                       <div class="relative w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 border border-white/30">
                         ${getIcon('Play', { size: 40, className: 'text-white fill-white ml-2' })}
                       </div>
                     </div>
                   ` : `
                     <div class="p-12 text-center animate-in fade-in slide-in-from-bottom-4">
                       <h3 class="h2-section mb-8 font-black text-gray-900">${currentPage.title}</h3>
                       <div class="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto font-medium">
                          ${currentPage.content}
                       </div>
                     </div>
                   `}
                </div>
              </div>

              <!-- Kanan: Info & Transkrip -->
              <div class="lg:w-1/3">
                <div class="bg-white rounded-[2.5rem] border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full max-h-[calc(100vh-320px)]">
                  <div class="px-8 py-6 border-b border-gray-100 flex items-center gap-3 bg-gray-50/50 flex-shrink-0">
                     <div class="w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-lg">
                        ${getIcon('FileText', { size: 18, className: 'text-white' })}
                     </div>
                     <div class="flex flex-col">
                        <span class="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Nota & Info</span>
                        <span class="text-xs font-bold text-gray-900 uppercase tracking-widest leading-none">Transkrip Narasi</span>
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

        <!-- Pagination Footer (GLASSMORPHISM) -->
        <div class="absolute bottom-0 left-0 right-0 p-6 z-30 pointer-events-none">
           <div class="max-w-5xl mx-auto flex flex-col gap-4 pointer-events-auto">
              
              <!-- Segmented Progress Bar -->
              <div class="flex gap-2 h-1.5 w-full bg-gray-200/50 rounded-full overflow-hidden">
                 ${contentPages.map((_, i) => `
                   <div class="flex-1 h-full rounded-full transition-all duration-700 ${i <= currentPageIndex ? 'bg-black shadow-[0_0_10px_rgba(0,0,0,0.3)]' : 'bg-gray-300/30'}"></div>
                 `).join('')}
              </div>

              <!-- Control Bar -->
              <div class="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-4 flex items-center justify-between">
                 
                 <!-- Prev Button -->
                 <button id="btn-prev" ${!hasPrevPage ? 'disabled' : ''} class="group flex items-center gap-3 px-6 py-3 rounded-2xl transition-all ${!hasPrevPage ? 'opacity-20 cursor-not-allowed' : 'hover:bg-black hover:text-white'}">
                    <div class="w-8 h-8 rounded-full border border-current flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                       ${getIcon('ChevronLeft', { size: 18 })}
                    </div>
                    <span class="text-sm font-black uppercase tracking-widest">Kembali</span>
                 </button>

                 <!-- Status -->
                 <div class="flex flex-col items-center">
                    <span class="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Progress Topik</span>
                    <span class="text-sm font-black text-black">Halaman ${currentPageIndex + 1} <span class="text-gray-300">/</span> ${contentPages.length}</span>
                 </div>

                 <!-- Next Button -->
                 <button id="btn-next" class="group flex items-center gap-4 px-2 py-2 pl-6 bg-black text-white rounded-2xl hover:scale-[1.02] transition-all shadow-xl">
                    <div class="flex flex-col items-end">
                       <span class="text-[9px] font-black text-white/50 uppercase tracking-widest leading-none mb-1">${hasNextPage ? 'Seterusnya' : 'Tamat'}</span>
                       <span class="text-xs font-black uppercase tracking-wider leading-none">${hasNextPage ? nextPage.title : 'Selesai'}</span>
                    </div>
                    <div class="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center group-hover:translate-x-1 transition-transform">
                       ${hasNextPage ? getIcon('ChevronRight', { size: 24 }) : getIcon('Check', { size: 24 })}
                    </div>
                 </button>

              </div>
           </div>
        </div>
    `;

    content.querySelector('#btn-prev').addEventListener('click', handlePrevPage);
    content.querySelector('#btn-next').addEventListener('click', hasNextPage ? handleNextPage : () => {
      alert("Tahniah! Anda telah selesai topik ini.");
      onHome();
    });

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
