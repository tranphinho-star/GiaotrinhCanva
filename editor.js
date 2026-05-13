/* ===== Editor Module - Bổ sung lý thuyết / bài tập ===== */
const Editor = (() => {
    const STORAGE_KEY = 'canva_tutorial_user_content';

    function getUserContent() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : {};
        } catch { return {}; }
    }

    function saveUserContent(content) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    }

    function getChapterContent(chapterId) {
        const all = getUserContent();
        return all[chapterId] || { theory: [], exercises: [] };
    }

    function addTheory(chapterId, title, content) {
        const all = getUserContent();
        if (!all[chapterId]) all[chapterId] = { theory: [], exercises: [] };
        all[chapterId].theory.push({ id: Date.now(), title, content, addedAt: new Date().toISOString() });
        saveUserContent(all);
    }

    function addExercise(chapterId, title, content, type) {
        const all = getUserContent();
        if (!all[chapterId]) all[chapterId] = { theory: [], exercises: [] };
        all[chapterId].exercises.push({ id: Date.now(), title, content, type: type || 'practice', addedAt: new Date().toISOString() });
        saveUserContent(all);
    }

    function deleteItem(chapterId, section, itemId) {
        const all = getUserContent();
        if (all[chapterId] && all[chapterId][section]) {
            all[chapterId][section] = all[chapterId][section].filter(item => item.id !== itemId);
            saveUserContent(all);
        }
    }

    function getCompletedChapters() {
        try {
            const data = localStorage.getItem('canva_tutorial_completed');
            return data ? JSON.parse(data) : [];
        } catch { return []; }
    }

    function toggleChapterComplete(chapterId) {
        let completed = getCompletedChapters();
        if (completed.includes(chapterId)) {
            completed = completed.filter(id => id !== chapterId);
        } else {
            completed.push(chapterId);
        }
        localStorage.setItem('canva_tutorial_completed', JSON.stringify(completed));
        return completed;
    }

    return { getChapterContent, addTheory, addExercise, deleteItem, getCompletedChapters, toggleChapterComplete };
})();
