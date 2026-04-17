class App {
    constructor() {
        this.appElement = document.getElementById('app');
        this.loadState(); // Load state from storage or defaults
        this.init();
    }

    init() {
        this.render();
    }

    saveState() {
        const state = {
            view: this.view,
            selectedTopic: this.selectedTopic,
            watchCurrentPage: this.watchCurrentPage,
            history: this.history,
            nextModule: this.nextModule,
            // Global state persistence
            quizGameState: window.quizGameState,
            quizCurrentQ: window.quizCurrentQ,
            quizScore: window.quizScore,
            quizMatchingAnswers: window.quizMatchingAnswers,
            quizShowFeedback: window.quizShowFeedback,
            currentActivityStep: window.currentActivityStep,
            // Activity 1.2.4 Quiz persistence
            activity124State: window.activity124State,
            activity124CurrentQ: window.activity124CurrentQ,
            activity124Score: window.activity124Score,
            activity124TimeLeft: window.activity124TimeLeft,
            activity124ShowFeedback: window.activity124ShowFeedback
        };
        localStorage.setItem('appState', JSON.stringify(state));
    }

    loadState() {
        const saved = localStorage.getItem('appState');
        if (saved) {
            try {
                const state = JSON.parse(saved);
                this.view = state.view || 'title';
                this.selectedTopic = state.selectedTopic || null;
                this.watchCurrentPage = state.watchCurrentPage || 0;
                this.history = state.history || [];
                this.nextModule = state.nextModule || null;

                // Restore global state
                window.quizGameState = state.quizGameState;
                window.quizCurrentQ = state.quizCurrentQ;
                window.quizScore = state.quizScore;
                window.quizMatchingAnswers = state.quizMatchingAnswers;
                window.quizShowFeedback = state.quizShowFeedback;
                window.currentActivityStep = state.currentActivityStep;

                window.activity124State = state.activity124State;
                window.activity124CurrentQ = state.activity124CurrentQ;
                window.activity124Score = state.activity124Score;
                window.activity124TimeLeft = state.activity124TimeLeft;
                window.activity124ShowFeedback = state.activity124ShowFeedback;
            } catch (e) {
                console.error("Failed to load state", e);
                this.resetState();
            }
        } else {
            this.resetState();
        }
    }

    resetState() {
        this.view = 'title';
        this.selectedTopic = null;
        this.watchCurrentPage = 0;
        this.history = [];
        this.nextModule = null;
    }

    navigate(view, addToHistory = true) {
        if (addToHistory) {
            this.history.push({ view: this.view, selectedTopic: this.selectedTopic, nextModule: this.nextModule });
        }
        if (window.AudioManager) window.AudioManager.stop();
        this.view = view;
        this.render();
        this.saveState(); // Save after render to ensure view-specific cleanup is captured
    }

    goBack() {
        if (this.history.length > 0) {
            const lastState = this.history.pop();
            this.view = lastState.view;
            this.selectedTopic = lastState.selectedTopic;
            this.watchCurrentPage = lastState.watchCurrentPage || 0;
            this.nextModule = lastState.nextModule;
            if (window.AudioManager) window.AudioManager.stop();
            this.saveState();
            this.render();
        }
    }

    goHome() {
        this.history = [];
        this.view = 'menu';
        this.selectedTopic = null;
        this.watchCurrentPage = 0;
        this.nextModule = null;
        if (window.AudioManager) window.AudioManager.stop();
        this.saveState();
        this.render();
    }

    getBreadcrumbs() {
        if (this.view === 'title') return [];
        const t = (key) => window.LanguageService.t(key);

        let crumbs = [];

        if (this.view === 'toc') {
            crumbs = [{ label: t('toc.subheading'), view: 'toc' }];
        } else if (this.view === 'menu') {
            crumbs = [{ label: `${t('toc.badge_bab')} 2`, view: 'toc' }, { label: t('common.btn_home'), view: 'menu' }];
        } else if (this.view === 'objectives') {
            crumbs = [{ label: `${t('toc.badge_bab')} 2`, view: 'toc' }, { label: t('objectives.heading'), view: 'objectives' }];
        } else if (this.view === 'topic_selection') {
            crumbs = [{ label: t('common.btn_home'), view: 'menu' }, { label: t('topic_selection.heading'), view: 'topic_selection' }];
        } else if (this.view === 'watch') {
            crumbs = [{ label: t('common.btn_home'), view: 'menu' }, { label: t('topic_selection.breadcrumb_watch'), view: 'topic_selection' }];
            if (this.selectedTopic) {
                crumbs.push({ label: this.selectedTopic.number, view: 'watch' });
                crumbs.push({ label: `${t('watch.page')} ${this.watchCurrentPage + 1}`, view: 'watch' });
            }
        } else if (this.view === 'activity') {
            crumbs = [{ label: t('common.btn_home'), view: 'menu' }, { label: t('topic_selection.breadcrumb_activity'), view: 'topic_selection' }];
            const stepNum = (window.currentActivityStep || 0) + 1;
            crumbs.push({ label: `${t('activity.question')} ${stepNum}`, view: 'activity' });
        } else if (this.view === 'articulate_activity') {
            crumbs = [{ label: t('common.btn_home'), view: 'menu' }, { label: t('topic_selection.breadcrumb_activity'), view: 'topic_selection' }];
            if (this.selectedTopic) {
                crumbs.push({ label: this.selectedTopic.number, view: 'articulate_activity' });
            }
        } else if (this.view === 'quiz') {
            crumbs = [{ label: t('common.btn_home'), view: 'menu' }, { label: t('quiz.breadcrumb'), view: 'quiz' }];
            const qNum = (window.quizCurrentQ || 0) + 1;
            crumbs.push({ label: `${t('quiz.question')} ${qNum}`, view: 'quiz' });
        } else if (this.view === 'summary_selection' || this.view.startsWith('summary_')) {
            crumbs = [{ label: t('common.btn_home'), view: 'menu' }, { label: t('summary.selection_title'), view: 'summary_selection' }];
            if (this.view === 'summary_intipati') crumbs.push({ label: t('summary.intipati_title'), view: 'summary_intipati' });
            if (this.view === 'summary_glosari') crumbs.push({ label: t('summary.glosari_title'), view: 'summary_glosari' });
            if (this.view === 'summary_mindmap' || this.view === 'summary_petaminda') crumbs.push({ label: t('summary.mindmap_title'), view: 'summary_mindmap' });
        }

        return crumbs;
    }

    handleTopicSelection(topic) {
        // Redundant navigation guard: don't reload if already watching this topic
        if (this.view === 'watch' && this.selectedTopic && this.selectedTopic.id === topic.id) {
            return;
        }

        this.watchCurrentPage = 0; // Reset pagination when topic changes
        this.saveState(); // Save on topic change
        if (this.view === 'topic_selection') {
            // Navigate to articulate_activity when coming from Aktiviti flow
            const targetView = this.nextModule === 'activity' ? 'articulate_activity' : (this.nextModule || 'watch');
            this.selectedTopic = topic; // Set selectedTopic here
            this.navigate(targetView);
        } else {
            this.selectedTopic = topic; // Set selectedTopic here for other views
            this.render();
        }
    }

    render() {
        this.appElement.innerHTML = '';
        let screen;

        // Clear selected topic if on top-level screens so sidebar resets context
        if (this.view === 'title' || this.view === 'toc') {
            this.selectedTopic = null;
        }

        const commonProps = {
            onHome: () => this.goHome(),
            onBack: () => this.goBack(),
            canGoBack: this.history.length > 0,
            selectedTopic: this.selectedTopic,
            watchCurrentPage: this.watchCurrentPage,
            breadcrumbs: this.getBreadcrumbs(),
            onSelectTopic: (topic) => this.handleTopicSelection(topic),
            activeTopicId: this.selectedTopic?.id,
            activeSubChapterId: '1.2', // Default for this POC module
            onTitle: () => this.navigate('title')
        };

        switch (this.view) {
            case 'title':
                screen = window.TitleScreen({
                    onStart: () => this.navigate('toc'),
                    onBack: this.history.length > 0 ? () => this.goBack() : undefined
                });
                break;
            case 'toc':
                screen = window.TocScreen({
                    ...commonProps,
                    activeSubChapterId: null, // Ensure sidebar shows Chapter list, not SubTopics
                    onSelectChapter: (id) => {
                        this.navigate('objectives');
                    }
                });
                break;
            case 'objectives':
                this.selectedTopic = null; // Clear context to reset sidebar
                screen = window.ObjectivesScreen({
                    ...commonProps,
                    onNext: () => this.navigate('video_intro')
                });
                break;
            case 'video_intro':
                screen = window.VideoIntroScreen({
                    onNext: () => this.navigate('menu')
                });
                break;
            case 'menu':
                this.selectedTopic = null; // Clear context to reset sidebar
                screen = window.MenuScreen({
                    ...commonProps,
                    onNavigate: (module) => {
                        if (module === 'watch' || module === 'activity') {
                            this.nextModule = module;
                            this.navigate('topic_selection');
                            if (window.refreshIcons) window.refreshIcons();
                            window.scrollTo(0, 0);
                            this.saveState(); // Save after render to capture general updates
                        } else {
                            this.navigate(module);
                        }
                    }
                });
                break;
            case 'topic_selection':
                screen = window.TopicSelectionScreen({
                    ...commonProps,
                    nextModule: this.nextModule,
                    onSelectTopic: (topic) => this.handleTopicSelection(topic)
                });
                break;
            case 'watch':
                screen = window.WatchScreen({
                    ...commonProps,
                    onTopicChange: (topic) => this.handleTopicSelection(topic)
                });
                break;
            case 'activity':
                screen = window.InteractiveScreen({
                    ...commonProps
                });
                break;
            case 'articulate_activity':
                screen = window.ArticulateActivityScreen({
                    ...commonProps
                });
                break;
            case 'quiz':
                screen = window.QuizScreen({
                    ...commonProps
                });
                break;
            case 'summary_selection':
                screen = window.SummarySelectionScreen({
                    ...commonProps,
                    onNavigate: (module) => this.navigate(module)
                });
                break;
            case 'summary_intipati':
                screen = window.SummaryIntipatiScreen({ ...commonProps });
                break;
            case 'summary_glosari':
                screen = window.SummaryGlosariScreen({ ...commonProps });
                break;
            case 'summary_mindmap':
            case 'summary_petaminda':
                screen = window.SummaryMindmapScreen({ ...commonProps });
                break;
            default:
                screen = document.createElement('div');
                screen.className = "p-10 text-center";
                screen.innerHTML = `<h1 class="text-2xl font-bold">Laman ${this.view} sedang dibangunkan.</h1>`;
        }

        this.appElement.appendChild(screen);
        if (window.refreshIcons) window.refreshIcons();
        window.scrollTo(0, 0);
    }
}

/**
 * Persistent Audio Manager to handle audio across re-renders
 */
window.AudioManager = {
    audioElement: null,
    currentKey: null,
    isPlaying: false,

    init() {
        if (!this.audioElement) {
            this.audioElement = document.createElement('audio');
            this.audioElement.id = 'persistent-audio-player';
            this.audioElement.style.display = 'none';
            document.body.appendChild(this.audioElement);
        }
    },

    play(src, key) {
        this.init();
        if (this.currentKey === key) {
            console.log("Audio already playing for key:", key);
            return;
        }

        console.log("Starting new audio for key:", key, src);
        this.currentKey = key;
        this.audioElement.src = src;
        this.audioElement.play().catch(err => {
            console.log("Autoplay blocked or failed:", err);
            this.isPlaying = false;
        });
        this.isPlaying = true;
    },

    pause() {
        if (this.audioElement) {
            this.audioElement.pause();
            this.isPlaying = false;
        }
    },

    resume() {
        if (this.audioElement && this.currentKey) {
            this.audioElement.play().catch(err => console.log("Resume failed:", err));
            this.isPlaying = true;
        }
    },

    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.resume();
        }
        return this.isPlaying;
    },

    stop() {
        if (this.audioElement) {
            this.audioElement.pause();
            this.audioElement.currentTime = 0;
            this.currentKey = null;
            this.isPlaying = false;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.AudioManager.init(); // Initialize audio manager

    // Load all data via DataService, then initialize app
    window.addEventListener('dataServiceReady', () => {
        window.app = new App();
    }, { once: true });
    DataService.init(); // Trigger parallel fetch of all split JSON files
});
