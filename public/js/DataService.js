// --- DataService ---
// Central data access layer. Fetches split JSON files from data/ and caches them.
// Replaces the old dataLoader.js + data.js pattern.

const DataService = {
    _cache: {},
    _basePath: 'data/',

    /**
     * Load a JSON file by key (relative to data/ without .json extension).
     * Returns cached data on subsequent calls.
     */
    async load(key) {
        if (this._cache[key]) return this._cache[key];
        const res = await fetch(`${this._basePath}${key}.json`);
        if (!res.ok) throw new Error(`DataService: failed to load "${key}" (${res.status})`);
        this._cache[key] = await res.json();
        return this._cache[key];
    },

    // --- Convenience accessors ---

    async getCourseMeta() { return this.load('course-meta'); },
    async getChapters() { return this.load('chapters'); },
    async getQuizQuestions() { return this.load('quiz-questions'); },
    async getObjectives() { return this.load('objectives'); },
    async getMenuCards() { return this.load('menu-cards'); },
    async getActivityData() { return this.load('activities/activity-data'); },
    async getActivityDetails() { return this.load('activities/activity-details'); },
    async getUIStrings() { return this.load('ui-strings'); },

    // Summary sub-files
    async getIntipati() { return this.load('summary/intipati'); },
    async getGlossary() { return this.load('summary/glossary'); },
    async getMindmap() { return this.load('summary/mindmap'); },

    // --- Synchronous getters for cached data (use after init) ---

    get meta() { return this._cache['course-meta'] || {}; },
    get chapters() { return (this._cache['chapters'] || {}).chapters || []; },
    get level1Chapters() { return (this._cache['chapters'] || {}).level1Chapters || []; },
    get level2Subchapters() { return (this._cache['chapters'] || {}).level2Subchapters || []; },
    get level3Topics() { return (this._cache['chapters'] || {}).level3Topics || []; },
    get objectives() { return this._cache['objectives'] || {}; },
    get objectivesList() { return (this._cache['objectives'] || {}).list || []; },
    get menuCards() { return this._cache['menu-cards'] || []; },
    get quizQuestions() { return this._cache['quiz-questions'] || []; },
    get activityData() { return this._cache['activities/activity-data'] || []; },
    get activityDetails() { return this._cache['activities/activity-details'] || {}; },
    get intipati() { return this._cache['summary/intipati'] || {}; },
    get glossary() { return this._cache['summary/glossary'] || []; },
    get mindmap() { return this._cache['summary/mindmap'] || {}; },
    get strings() { return this._cache['ui-strings'] || {}; },

    /**
     * Preload essential data at app startup.
     * Components can then access data synchronously via the getters above.
     */
    async init() {
        try {
            await Promise.all([
                this.load('translations'),
                this.load('course-meta'),
                this.load('chapters'),
                this.load('ui-strings'),
                this.load('objectives'),
                this.load('menu-cards'),
                this.load('quiz-questions'),
                this.load('activities/activity-data'),
                this.load('activities/activity-details'),
                this.load('summary/intipati'),
                this.load('summary/glossary'),
                this.load('summary/mindmap')
            ]);

            // Initialize LanguageService after translations are loaded
            if (window.LanguageService) {
                await window.LanguageService.init();
            }

            console.log('DataService: all data loaded successfully');
        } catch (err) {
            console.error('DataService: init failed —', err);
        }

        // Fire ready event for app.js
        window.dispatchEvent(new Event('dataServiceReady'));
    }
};

window.DataService = DataService;
