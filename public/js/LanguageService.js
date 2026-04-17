window.LanguageService = {
    currentLanguage: 'ms',
    translations: {},

    /**
     * Initialize LanguageService.
     * Loads translations and sets the initial language.
     */
    async init() {
        this.currentLanguage = localStorage.getItem('appLanguage') || 'ms';
        try {
            // Load translations via DataService for consistency
            const data = await DataService.load('translations');
            this.translations = data;
            console.log('LanguageService: Initialized with language:', this.currentLanguage);
        } catch (err) {
            console.error('LanguageService: Failed to load translations —', err);
        }
    },

    /**
     * Change the application language.
     * @param {string} lang - 'ms' or 'en'
     */
    setLanguage(lang) {
        if (lang !== 'ms' && lang !== 'en') return;
        
        this.currentLanguage = lang;
        localStorage.setItem('appLanguage', lang);
        
        console.log('LanguageService: Language changed to:', lang);
        
        // Dispatch global event for components to react if needed
        window.dispatchEvent(new CustomEvent('languageChanged', { 
            detail: { language: lang } 
        }));

        // Re-render the app to apply changes immediately
        if (window.app) {
            window.app.render();
        }
    },

    /**
     * Get the current language code.
     * @returns {string} 'ms' or 'en'
     */
    getLanguage() {
        return this.currentLanguage;
    },

    /**
     * Translate a key using dot notation (e.g., 'menu.heading').
     * @param {string} key - The translation key path.
     * @param {Object} params - Dynamic parameters to inject into the translation.
     * @returns {string} The translated string or the key if not found.
     */
    t(key, params = {}) {
        const lang = this.currentLanguage;
        const langData = this.translations[lang] || this.translations['ms'];
        
        if (!langData) return key;

        // Traverse dot notation
        let value = key.split('.').reduce((obj, k) => (obj && obj[k] !== undefined) ? obj[k] : undefined, langData);
        
        if (value === undefined) {
            // Fallback to BM if English is missing
            if (lang === 'en') {
                const msData = this.translations['ms'];
                value = key.split('.').reduce((obj, k) => (obj && obj[k] !== undefined) ? obj[k] : undefined, msData);
            }
            
            if (value === undefined) {
                console.warn(`LanguageService: Missing translation key "${key}"`);
                return key;
            }
        }

        // Replace placeholders {paramName}
        let result = value;
        Object.keys(params).forEach(p => {
            result = result.replace(new RegExp(`{${p}}`, 'g'), params[p]);
        });

        return result;
    }
};
