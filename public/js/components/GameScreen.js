window.GameScreen = function (props) {
    const ModernShell = window.ModernShell;
    const GAME_DATA = window.GAME_DATA;
    const getIcon = window.getIcon;
    const t = (key) => window.LanguageService.t(key);
    const { onHome, onBack, canGoBack } = props;

    // Internal State
    let score = 0;
    let currentRound = 0;
    let gameStatus = 'playing';

    const renderGame = () => {
        const content = document.createElement('div');
        content.className = "flex-1 bg-gray-50 p-6 md:p-8 flex flex-col items-center justify-center relative overflow-hidden w-full";

        if (gameStatus === 'playing') {
            content.innerHTML = `
                <div class="w-full max-w-5xl flex flex-col md:flex-row items-center gap-8 md:gap-12 z-10 animate-in zoom-in duration-500">
                    <!-- Card Thrower -->
                    <div class="flex-1 flex flex-col items-center w-full">
                    <div class="w-64 h-80 md:w-72 md:h-96 bg-white rounded-[2rem] shadow-2xl transform md:-rotate-3 flex flex-col items-center justify-center p-6 md:p-8 text-center border border-gray-100 relative">
                        <div class="w-16 h-16 md:w-20 md:h-20 bg-black rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-lg">
                        ${getIcon('Info', { size: 32, className: 'text-white md:w-9 md:h-9' })}
                        </div>
                        <h3 class="text-xl md:text-2xl font-black text-gray-900 leading-tight">${GAME_DATA[currentRound].text}</h3>
                        <p class="text-xs md:text-sm text-gray-400 mt-4 font-bold uppercase tracking-widest">${t('activity.game_activity_label')} ${currentRound + 1}</p>
                    </div>
                    
                    <div class="flex gap-3 md:gap-4 mt-8 md:mt-10">
                        <button id="btn-allow"
                        class="px-6 py-3 md:px-8 md:py-4 bg-black text-white rounded-full font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2 border border-black text-sm md:text-base"
                        >
                        ${getIcon('Check', { size: 18 })} ${t('activity.game_btn_allow')}
                        </button>
                        <button id="btn-block"
                        class="px-6 py-3 md:px-8 md:py-4 bg-white text-black rounded-full font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2 border-2 border-gray-200 hover:border-black text-sm md:text-base"
                        >
                        ${getIcon('X', { size: 18 })} ${t('activity.game_btn_block')}
                        </button>
                    </div>
                    </div>

                    <!-- Lab Gate -->
                    <div class="flex-1 flex justify-center w-full">
                    <div class="w-64 h-80 md:w-72 md:h-96 border-4 border-dashed border-gray-300 rounded-[2rem] flex items-center justify-center relative bg-gray-100/50">
                        <div class="text-center opacity-50">
                        ${getIcon('Shield', { size: 50, className: 'text-gray-400 mx-auto mb-4 md:w-16 md:h-16' })}
                        <span class="text-gray-400 font-black text-lg md:text-xl uppercase tracking-widest">${t('activity.game_gate_label')}</span>
                        </div>
                        <div class="absolute -top-12 md:-top-16 left-0 right-0 text-center">
                        <span class="text-5xl md:text-6xl font-black text-black">${score}</span>
                        <span class="text-[10px] md:text-xs text-gray-400 block uppercase font-bold tracking-widest mt-1 md:mt-2">${t('activity.game_score_label')}</span>
                        </div>
                    </div>
                    </div>
                </div>
            `;

            // Attach interactions
            content.querySelector('#btn-allow').addEventListener('click', () => handleDecision('allow'));
            content.querySelector('#btn-block').addEventListener('click', () => handleDecision('block'));

        } else {
            // Win State
            content.innerHTML = `
                <div class="text-center text-black z-10 animate-in zoom-in">
                    <h2 class="text-6xl font-black mb-6">${t('activity.game_win_heading')}</h2>
                    <p class="text-2xl mb-10 text-gray-500 font-medium">${t('activity.game_win_desc')}</p>
                    <button id="btn-finish" class="px-10 py-4 bg-black text-white rounded-full font-bold hover:bg-gray-800 shadow-xl">${t('common.btn_home')}</button>
                </div>
            `;
            content.querySelector('#btn-finish').addEventListener('click', onHome);
        }

        return content;
    };

    const containerWrapper = document.createElement('div');
    containerWrapper.className = "w-full h-full flex flex-col";

    function updateView() {
        containerWrapper.innerHTML = '';
        containerWrapper.appendChild(renderGame());

        if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
    }

    const handleDecision = (type) => {
        const correctType = GAME_DATA[currentRound].type;
        if (type === correctType) {
            score++;
            if (currentRound < GAME_DATA.length - 1) {
                currentRound++;
            } else {
                gameStatus = 'win';
            }
            updateView();
        } else {
            alert(t('activity.game_wrong_alert'));
        }
    };

    updateView();

    return ModernShell({
        children: containerWrapper,
        onHome, onBack, canGoBack,
        title: t('activity.game_shell_title')
    });
}
