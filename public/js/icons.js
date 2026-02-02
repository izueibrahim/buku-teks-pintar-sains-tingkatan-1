/**
 * Custom Icons Dictionary
 * 
 * INSTRUCTIONS:
 * 1. Open your local SVG file in a text editor.
 * 2. Copy the SVG content (e.g., <path ... />).
 * 3. Paste it inside the backticks `` for the corresponding icon below.
 */
window.ICONS = {
    // Navigation
    'ArrowLeft': {
        viewBox: '0 0 24 24',
        content: `<path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    'Home': 'src/icon/home.png',
    'ChevronLeft': 'src/icon/chevron-left.png',
    'ChevronRight': 'src/icon/chevron-right.png',
    'ChevronDown': 'src/icon/chevron-bottom.png',
    'ChevronUp': 'src/icon/chevron-top.png',

    // UI Elements
    'Info': { viewBox: '0 0 24 24', content: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 16v-4M12 8h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` },
    'Check': { viewBox: '0 0 24 24', content: `<path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'X': { viewBox: '0 0 24 24', content: `<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'CheckCircle': { viewBox: '0 0 24 24', content: `<path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 4L12 14.01l-3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'XCircle': { viewBox: '0 0 24 24', content: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Search': { viewBox: '0 0 24 24', content: `<circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },

    // Content types
    'Book': { viewBox: '0 0 24 24', content: `<path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5a2.5 2.5 0 01-2.5-2.5V4.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'List': { viewBox: '0 0 24 24', content: `<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'FileText': {
        viewBox: '0 0 24 24',
        content: `<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    },

    // Activities
    'Gamepad2': { viewBox: '0 0 24 24', content: `<path d="M6 12h4M8 10v4m7-2h.01M18 10h.01M15 12h.01M3 7a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'MousePointerClick': { viewBox: '0 0 24 24', content: `<path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3zM13 13l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Shield': { viewBox: '0 0 24 24', content: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Play': {
        viewBox: '0 0 24 24',
        content: `<path d="M5 3l14 9-14 9V3z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor"/>`
    },

    // Specialized Icons
    'Monitor': { viewBox: '0 0 24 24', content: `<rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="currentColor" stroke-width="2"/><path d="M8 21h8M12 17v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` },
    'Activity': { viewBox: '0 0 24 24', content: `<path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'ClipboardCheck': { viewBox: '0 0 24 24', content: `<path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 14l2 2 4-4M12 2v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'AlertCircle': { viewBox: '0 0 24 24', content: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>` },
    'Award': { viewBox: '0 0 24 24', content: `<circle cx="12" cy="8" r="7" stroke="currentColor" stroke-width="2"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'RotateCcw': { viewBox: '0 0 24 24', content: `<path d="M3 2v6h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 13a9 9 0 1 0 3-7.7L3 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'AlertTriangle': { viewBox: '0 0 24 24', content: `<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Lock': { viewBox: '0 0 24 24', content: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" stroke-width="2"/><path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'BookOpen': { viewBox: '0 0 24 24', content: `<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2zM22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },

    // Sidebar
    'PanelLeftOpen': {
        viewBox: '0 0 24 24',
        content: `<path d="M18 19V5M4 19V5m10 7l-4-4m0 8l4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    'PanelLeftClose': {
        viewBox: '0 0 24 24',
        content: `<path d="M18 19V5M4 19V5m6 7l4-4m0 8l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    'Pause': { viewBox: '0 0 24 24', content: `<rect x="6" y="4" width="4" height="16" stroke="currentColor" stroke-width="2" fill="currentColor"/><rect x="14" y="4" width="4" height="16" stroke="currentColor" stroke-width="2" fill="currentColor"/>` },
    'Lightbulb': { viewBox: '0 0 24 24', content: `<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 008 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5M9 18h6M10 22h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Plus': { viewBox: '0 0 24 24', content: `<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Minus': { viewBox: '0 0 24 24', content: `<path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'RefreshCw': { viewBox: '0 0 24 24', content: `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 3v5h-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 16H3v5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Network': { viewBox: '0 0 24 24', content: `<rect x="9" y="17" width="6" height="5" rx="1" stroke="currentColor" stroke-width="2"/><rect x="9" y="2" width="6" height="5" rx="1" stroke="currentColor" stroke-width="2"/><rect x="2" y="9" width="6" height="5" rx="1" stroke="currentColor" stroke-width="2"/><rect x="16" y="9" width="6" height="5" rx="1" stroke="currentColor" stroke-width="2"/><path d="M12 7v10M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'Volume2': { viewBox: '0 0 24 24', content: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor"/><path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'VolumeX': { viewBox: '0 0 24 24', content: `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="currentColor"/><line x1="23" y1="9" x2="17" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="17" y1="9" x2="23" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` },
    'LogOut': { viewBox: '0 0 24 24', content: `<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` }
};
