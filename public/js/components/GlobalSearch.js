// --- Global Search Component ---
window.GlobalSearch = function () {
    const getIcon = window.getIcon;
    const t = (key) => window.LanguageService.t(key);
    
    // Build search index
    let searchIndex = [];
    
    const buildIndex = () => {
        searchIndex = [];
        const strings = DataService.strings;
        if (!strings || !strings.ms || !strings.en) return;
        
        const langs = ['ms', 'en'];

        // 1. Tajuk Bab (Chapters)
        for (let i = 1; i <= 9; i++) {
            const key = `chapters.c${i}`;
            langs.forEach(lang => {
                if (strings[lang].chapters && strings[lang].chapters[`c${i}`]) {
                    searchIndex.push({
                        text: strings[lang].chapters[`c${i}`],
                        type: 'Tajuk Bab',
                        action: () => {
                            if(window.app) {
                                window.app.state = { ...window.app.state, activeLevel1: `${i}.0` };
                                window.app.navigate('toc');
                            }
                        },
                        searchStr: strings[lang].chapters[`c${i}`].toLowerCase(),
                        lang: lang,
                        badgeInfo: `Bab ${i}`
                    });
                }
            });
        }

        // 2. Sub-topik (e.g. s1_1 to s1_2_5)
        const subTopikKeys = ['s1_1', 's1_2', 's1_2_1', 's1_2_2', 's1_2_3', 's1_2_4', 's1_2_5'];
        subTopikKeys.forEach(k => {
            langs.forEach(lang => {
                if (strings[lang].chapters && strings[lang].chapters[k]) {
                    const numberStr = k.replace('s', '').replace(/_/g, '.');
                    searchIndex.push({
                        text: strings[lang].chapters[k],
                        type: 'Sub-topik',
                        action: () => {
                            if(window.app) window.app.navigate('topic_selection');
                        },
                        searchStr: strings[lang].chapters[k].toLowerCase(),
                        lang: lang,
                        badgeInfo: `Topik ${numberStr}`
                    });
                }
            });
        });

        // 3. Standard Pembelajaran (Objectives)
        langs.forEach(lang => {
            if (strings[lang].objectives && Array.isArray(strings[lang].objectives.list)) {
                strings[lang].objectives.list.forEach((obj, idx) => {
                    searchIndex.push({
                        text: obj,
                        type: 'Standard Pembelajaran',
                        action: () => {
                            if(window.app) window.app.navigate('objectives');
                        },
                        searchStr: obj.toLowerCase(),
                        lang: lang,
                        badgeInfo: strings[lang].objectives.badge || 'Objektif'
                    });
                });
            }
        });

        // 4. Glosari
        langs.forEach(lang => {
            if (strings[lang].summary && Array.isArray(strings[lang].summary.glossary)) {
                strings[lang].summary.glossary.forEach(item => {
                    // Match term or definition
                    searchIndex.push({
                        text: `<b>${item.term}</b>: ${item.def}`,
                        type: 'Istilah Glosari',
                        action: () => {
                            if(window.app) window.app.navigate('summary_glosari');
                        },
                        searchStr: `${item.term.toLowerCase()} ${item.def.toLowerCase()}`,
                        lang: lang,
                        badgeInfo: 'Glosari'
                    });
                });
            }
        });
        
        // Additional Tagging/Keywords mapping
        const explicitTags = [
            { tag: "eksperimen", action: () => { if(window.app) window.app.navigate('activity'); }, text: "Aktiviti Eksperimen", badgeInfo: "Kandungan" },
            { tag: "latihan", action: () => { if(window.app) window.app.navigate('quiz'); }, text: "Latihan & Kuiz", badgeInfo: "Penilaian"},
            { tag: "video", action: () => { if(window.app) window.app.navigate('watch'); }, text: "Sesi Video", badgeInfo: "Tonton"}
        ];
        
        explicitTags.forEach(tInfo => {
            searchIndex.push({
                text: tInfo.text,
                type: 'Pautan Khas (Tag)',
                action: tInfo.action,
                searchStr: tInfo.tag.toLowerCase(),
                lang: 'ms',
                badgeInfo: tInfo.badgeInfo
            });
        });
    };

    let isOpen = false;
    let query = '';

    const container = document.createElement('div');
    container.className = "relative flex-shrink-0 z-[100] font-sans";

    const updateRender = () => {
        container.innerHTML = '';

        const searchWrapper = document.createElement('div');
        searchWrapper.className = `flex items-center bg-white border-2 border-black rounded-full overflow-visible w-[300px] max-w-[80vw]`;

        const iconContainer = document.createElement('button');
        iconContainer.className = "p-2 w-12 h-11 flex items-center justify-center text-black flex-shrink-0 z-10 bg-transparent rounded-full focus:outline-none pointer-events-none";
        iconContainer.innerHTML = getIcon('Search', { size: 20 });
        
        const input = document.createElement('input');
        input.type = "text";
        const placeholderText = t('nav.search');
        input.placeholder = placeholderText === 'nav.search' ? (window.LanguageService.getLanguage() === 'ms' ? 'Cari topik, glosari...' : 'Search topics, glossary...') : placeholderText;
        input.className = `bg-transparent border-none outline-none text-sm font-bold text-black h-11 pr-4 pl-0 absolute left-10 right-0 w-[260px] opacity-100 pointer-events-auto`;
        input.value = query;

        // Ensure index is built before search
        if (searchIndex.length === 0) buildIndex();

        // Handle typing
        input.addEventListener('input', (e) => {
            query = e.target.value;
            renderResultsDropdown(query.toLowerCase());
        });

        // Ensure closing when clicked outside
        const handleOutsideClick = (evt) => {
            if (!container.contains(evt.target)) {
                closeSearch();
            }
        };

        // Opening search results dropdown
        const openSearch = () => {
            isOpen = true;
            document.addEventListener('mousedown', handleOutsideClick);
            if(query) renderResultsDropdown(query.toLowerCase());
        };

        const closeSearch = () => {
            isOpen = false;
            document.removeEventListener('mousedown', handleOutsideClick);
            renderResultsDropdown('');
        };

        input.addEventListener('focus', () => {
            if (query) openSearch();
        });

        searchWrapper.appendChild(iconContainer);
        searchWrapper.appendChild(input);
        
        // Result dropdown container
        const dropdown = document.createElement('div');
        dropdown.id = "search-dropdown";
        dropdown.className = `absolute top-14 right-0 w-[400px] max-w-[90vw] bg-white border-4 border-black rounded-xl shadow-[8px_8px_0_0_#000] overflow-hidden transition-all transform origin-top-right ${isOpen && query.length > 0 ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-95 opacity-0 pointer-events-none'}`;
        
        const renderResultsDropdown = (q) => {
            if (!q) {
                dropdown.innerHTML = '';
                dropdown.classList.remove('scale-100', 'opacity-100', 'pointer-events-auto');
                dropdown.classList.add('scale-95', 'opacity-0', 'pointer-events-none');
                return;
            }
            
            const results = searchIndex.filter(item => item.searchStr.includes(q)).slice(0, 10);
            
            dropdown.classList.add('scale-100', 'opacity-100', 'pointer-events-auto');
            dropdown.classList.remove('scale-95', 'opacity-0', 'pointer-events-none');
            
            if (results.length === 0) {
                dropdown.innerHTML = `<div class="p-4 text-center font-bold text-gray-500 text-sm">Tiada hasil ditemui untuk "${query}"</div>`;
                return;
            }

            let html = `<div class="bg-[#F6AE4F] px-4 py-2 border-b-4 border-black font-black text-xs uppercase tracking-widest text-black">Live Results</div>`;
            html += `<div class="max-h-[350px] overflow-y-auto custom-scrollbar">`;
            
            results.forEach((r, idx) => {
                // Different styling logic by type
                let typeColor = "bg-gray-200";
                if (r.type === 'Tajuk Bab' || r.type === 'Sub-topik') typeColor = "bg-[#71B17B] text-white";
                else if (r.type === 'Standard Pembelajaran') typeColor = "bg-[#6A88E1] text-white";
                else if (r.type === 'Istilah Glosari') typeColor = "bg-[#F06972] text-white";

                html += `
                    <button id="search-res-${idx}" class="w-full text-left p-4 border-b border-black/10 hover:bg-gray-50 transition-colors focus:bg-gray-100 block">
                        <div class="flex items-start gap-3">
                            <div class="mt-0.5 whitespace-nowrap text-[8px] font-black uppercase tracking-wider px-2 py-1 rounded border border-black ${typeColor}">
                                ${r.type}
                            </div>
                            <div class="flex-1">
                                <div class="text-xs text-gray-500 font-bold mb-1 flex justify-between">
                                    <span>${r.badgeInfo}</span>
                                    <span class="uppercase tracking-widest opacity-50">${r.lang}</span>
                                </div>
                                <div class="text-sm font-medium text-black leading-tight">${r.text}</div>
                            </div>
                        </div>
                    </button>
                `;
            });
            
            html += `</div>`;
            dropdown.innerHTML = html;

            // Add click events to results
            results.forEach((r, idx) => {
                const btn = dropdown.querySelector(`#search-res-${idx}`);
                if (btn) {
                    btn.addEventListener('click', () => {
                        closeSearch();
                        r.action();
                    });
                }
            });
        };

        container.appendChild(searchWrapper);
        container.appendChild(dropdown);
        
        // Input logic to trigger render dropdown immediately if already open with query
        if (isOpen && query) {
            setTimeout(() => renderResultsDropdown(query.toLowerCase()), 0);
        }
    };

    updateRender();

    // Listen for language changes or data readiness to rebuild index
    window.addEventListener('languageChanged', buildIndex);
    window.addEventListener('dataServiceReady', buildIndex);

    return container;
};
