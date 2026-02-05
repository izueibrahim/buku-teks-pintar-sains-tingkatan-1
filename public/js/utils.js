/**
 * Render an icon using Lucide global object (loaded via script tag)
 * @param {string} iconName - kebab-case or camelCase icon name
 * @param {object} attrs - attributes like size, class
 * @returns {string} - SVG string
 */
/**
 * Render an icon using local Heroicons definitions (SVG strings)
 * @param {string} iconName - Key in window.ICONS
 * @param {object} attrs - attributes like size, className
 * @returns {string} - SVG string
 */
window.getIcon = function (iconName, attrs = {}) {
    const size = attrs.size || 24;
    const className = attrs.className || '';

    // Lookup icon definition from global ICONS object
    const iconDef = window.ICONS && window.ICONS[iconName];

    if (!iconDef) {
        console.warn(`Icon not found: ${iconName}`);
        // Fallback placeholder (Red Circle)
        return `<svg width="${size}" height="${size}" class="${className} text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>`;
    }

    // Handle PNG Icons
    if (typeof iconDef === 'string' && iconDef.toLowerCase().endsWith('.png')) {
        return `<img src="${iconDef}" width="${size}" height="${size}" class="${className} object-contain" alt="${iconName}" />`;
    }

    // Handle SVG Definitions from the new structure
    const viewBox = iconDef.viewBox || '0 0 24 24';
    const content = iconDef.content || '';

    // If the content is empty, return fallback
    if (!content.trim()) {
        return `<svg width="${size}" height="${size}" class="${className} text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>`;
    }

    // Determine if we should apply default stroke/fill 
    // Complex icons usually define their own fill/stroke
    const isComplex = content.includes('fill=') || content.includes('filter=') || content.includes('<defs>');

    return `
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="${viewBox}" 
            ${isComplex ? '' : 'fill="none" stroke="currentColor" stroke-width="1.5"'}
            width="${size}" 
            height="${size}" 
            class="${className}"
            aria-hidden="true"
        >
            ${content}
        </svg>
    `.trim();
}

/**
 * No-op for refreshIcons since we render inline SVGs now.
 * Kept for compatibility if other code calls it.
 */
window.refreshIcons = function () {
    // No operation needed
}

/**
 * Helper to create DOM element from string
 */
window.createElementFromHTML = function (htmlString) {
    const div = document.createElement('div');
    div.innerHTML = htmlString.trim();
    return div.firstChild;
}
