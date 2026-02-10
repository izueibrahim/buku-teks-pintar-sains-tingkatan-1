// --- Data Loader ---
// Fetches courseData.json and hydrates window.* globals for backward compatibility.

window.CourseData = null;

window.loadCourseData = async function (jsonPath) {
    const path = jsonPath || 'data/courseData.json';
    try {
        const response = await fetch(path);
        if (!response.ok) throw new Error(`Failed to load course data: ${response.status}`);
        const data = await response.json();

        // Store the full data object
        window.CourseData = data;

        // Hydrate legacy window.* globals for backward compatibility
        window.CHAPTERS = data.chapters || [];
        window.LEVEL_1_CHAPTERS = data.level1Chapters || [];
        window.LEVEL_2_SUBCHAPTERS = data.level2Subchapters || [];
        window.LEVEL_3_TOPICS = data.level3Topics || [];
        window.OBJECTIVES_LIST = data.objectives?.list || [];
        window.ACTIVITY_DATA = data.activityData || [];
        window.QUIZ_QUESTIONS = data.quizQuestions || [];

        // Dispatch event so app.js knows data is ready
        window.dispatchEvent(new Event('courseDataLoaded'));

        console.log('Course data loaded successfully from:', path);
    } catch (err) {
        console.error('Failed to load course data:', err);
        // Fallback: dispatch event anyway so the app doesn't hang forever
        window.dispatchEvent(new Event('courseDataLoaded'));
    }
};
