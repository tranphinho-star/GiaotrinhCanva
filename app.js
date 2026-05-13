/* ===== App.js - Main Application Logic with Quiz ===== */
(function () {
    'use strict';
    const TOTAL = 15;
    const chapters = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9, chapter10, chapter11, chapter12, chapter13, chapter14, chapter15];

    const $ = id => document.getElementById(id);
    const sidebar = $('sidebar'), overlay = $('overlay'), menuToggle = $('menuToggle');
    const sidebarNav = $('sidebarNav'), searchInput = $('searchInput'), searchClear = $('searchClear');
    const welcomeScreen = $('welcomeScreen'), welcomeChapters = $('welcomeChapters');
    const chapterView = $('chapterView'), chapterBadge = $('chapterBadge'), chapterTitle = $('chapterTitle');
    const theoryCards = $('theoryCards'), exerciseCards = $('exerciseCards');
    const topbarTitle = $('topbarTitle'), progressFill = $('progressFill'), progressText = $('progressText');
    const btnMarkComplete = $('btnMarkComplete'), btnAddTheory = $('btnAddTheory'), btnAddExercise = $('btnAddExercise');
    const modalOverlay = $('modalOverlay'), modalTitle = $('modalTitle'), modalForm = $('modalForm');
    const modalClose = $('modalClose'), modalCancel = $('modalCancel');
    const exerciseTypeGroup = $('exerciseTypeGroup'), inputTitle = $('inputTitle');
    const inputContent = $('inputContent'), inputType = $('inputType');
    const toast = $('toast');
    const lightboxOverlay = $('lightboxOverlay'), lightboxImg = $('lightboxImg'), lightboxClose = $('lightboxClose');
    const quizCards = $('quizCards'), quizScore = $('quizScore'), scoreNum = $('scoreNum'), quizReset = $('quizReset');

    let currentChapterId = null, modalMode = null, quizAnswered = {};

    /* ===== Authentication ===== */
    const AUTH_KEY = 'canva_tutorial_auth';
    const VALID_USER = 'admin';
    const VALID_PASS = '2810';

    function checkAuth() {
        return sessionStorage.getItem(AUTH_KEY) === 'authenticated';
    }

    function setupLogin() {
        const loginScreen = $('loginScreen');
        const loginForm = $('loginForm');
        const loginError = $('loginError');
        const loginUser = $('loginUser');

        if (checkAuth()) {
            loginScreen.classList.add('hidden');
            init();
            return;
        }

        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const user = $('loginUser').value.trim();
            const pass = $('loginPass').value;

            if (user === VALID_USER && pass === VALID_PASS) {
                sessionStorage.setItem(AUTH_KEY, 'authenticated');
                loginScreen.style.animation = 'fadeOut 0.4s ease forwards';
                setTimeout(() => {
                    loginScreen.classList.add('hidden');
                    init();
                }, 400);
            } else {
                loginError.textContent = '❌ Sai tên đăng nhập hoặc mật khẩu!';
                const card = loginScreen.querySelector('.login-card');
                card.classList.remove('shake');
                card.offsetHeight;
                card.classList.add('shake');
            }
        });

        setTimeout(() => loginUser.focus(), 300);
    }

    function init() {
        renderSidebar(); renderWelcomeChapters(); updateProgress(); bindEvents(); handleHashChange();
    }

    setupLogin();

    function renderSidebar() {
        const completed = Editor.getCompletedChapters();
        sidebarNav.innerHTML = chapters.map(ch => {
            const cls = ['nav-item'];
            if (completed.includes(ch.id)) cls.push('completed');
            return `<a class="${cls.join(' ')}" data-chapter="${ch.id}" href="#chapter-${ch.id}">
                <span class="nav-number">${ch.id}</span><span class="nav-label">${ch.title}</span></a>`;
        }).join('');
    }

    function renderWelcomeChapters() {
        welcomeChapters.innerHTML = chapters.map(ch => {
            const ec = ch.exercises ? ch.exercises.length : 0;
            const qc = ch.quiz ? ch.quiz.length : 0;
            return `<div class="welcome-card" onclick="location.hash='#chapter-${ch.id}'">
                <div class="welcome-card-number">${ch.id}</div>
                <div class="welcome-card-info">
                    <div class="welcome-card-title">${ch.title}</div>
                    <div class="welcome-card-meta">${ch.theory.length} lý thuyết · ${ec} bài tập · ${qc} quiz</div>
                </div></div>`;
        }).join('');
    }

    function renderChapter(chapterId) {
        const ch = chapters.find(c => c.id === chapterId);
        if (!ch) return;
        currentChapterId = chapterId;
        quizAnswered = {};
        welcomeScreen.style.display = 'none';
        chapterView.style.display = 'block';
        chapterView.style.animation = 'none';
        chapterView.offsetHeight;
        chapterView.style.animation = 'fadeInUp 0.5s ease';
        chapterBadge.textContent = `Chương ${ch.id}`;
        chapterTitle.textContent = ch.title;
        topbarTitle.textContent = `Chương ${ch.id}: ${ch.title}`;
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', parseInt(item.dataset.chapter) === chapterId);
        });
        const completed = Editor.getCompletedChapters();
        btnMarkComplete.textContent = completed.includes(chapterId) ? '✅' : '⬜';
        renderTheoryCards(ch);
        renderExerciseCards(ch);
        renderQuiz(ch);
        closeSidebar();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderTheoryCards(ch) {
        const uc = Editor.getChapterContent(ch.id);
        let html = '';
        ch.theory.forEach(item => { html += createTheoryCard(item, false); });
        uc.theory.forEach(item => { html += createTheoryCard(item, true); });
        theoryCards.innerHTML = html || '<p style="color:var(--text-muted);font-size:0.85rem;">Chưa có nội dung lý thuyết.</p>';
    }

    function createTheoryCard(item, isUser) {
        const badge = isUser ? '<span class="card-badge badge-user">Tự bổ sung</span>' : '';
        const del = isUser ? `<button class="card-delete" onclick="App.deleteUserItem(${item.id},'theory')" title="Xóa">🗑</button>` : '';
        const img = item.image ? `<div class="card-image" onclick="App.openLightbox('${item.image}')">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            ${item.imageCaption ? `<div class="card-image-caption">${item.imageCaption}</div>` : ''}</div>` : '';
        return `<div class="content-card ${isUser ? 'user-added' : ''}">${del}
            <div class="card-header"><span class="card-title">${item.title}</span>${badge}</div>
            <div class="card-content">${item.content || ''}</div>${img}</div>`;
    }

    function renderExerciseCards(ch) {
        const uc = Editor.getChapterContent(ch.id);
        let html = '';
        if (ch.exercises) ch.exercises.forEach(item => { html += createExerciseCard(item, false); });
        uc.exercises.forEach(item => { html += createExerciseCard(item, true); });
        exerciseCards.innerHTML = html || '<p style="color:var(--text-muted);font-size:0.85rem;">Chưa có bài tập.</p>';
    }

    function createExerciseCard(item, isUser) {
        const tm = { practice: { l: 'Thực hành', c: 'badge-practice' }, quiz: { l: 'Trắc nghiệm', c: 'badge-quiz' }, real: { l: 'Thực tế', c: 'badge-real' }, exercise: { l: 'Bài tập', c: 'badge-exercise' } };
        const t = tm[item.type] || tm.exercise;
        let badges = `<span class="card-badge ${t.c}">${t.l}</span>`;
        if (isUser) badges += ' <span class="card-badge badge-user">Tự bổ sung</span>';
        const del = isUser ? `<button class="card-delete" onclick="App.deleteUserItem(${item.id},'exercises')" title="Xóa">🗑</button>` : '';
        const img = item.image ? `<div class="card-image" onclick="App.openLightbox('${item.image}')">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            ${item.imageCaption ? `<div class="card-image-caption">${item.imageCaption}</div>` : ''}</div>` : '';
        return `<div class="content-card ${isUser ? 'user-added' : ''}">${del}
            <div class="card-header"><span class="card-title">${item.title}</span><div>${badges}</div></div>
            <div class="card-content">${item.content || ''}</div>${img}</div>`;
    }

    /* ===== Quiz System ===== */
    function renderQuiz(ch) {
        if (!ch.quiz || ch.quiz.length === 0) {
            $('quizSection').style.display = 'none';
            return;
        }
        $('quizSection').style.display = 'block';
        quizScore.style.display = 'none';
        const letters = ['A', 'B', 'C', 'D', 'E'];
        quizCards.innerHTML = ch.quiz.map((q, qi) => {
            return `<div class="quiz-card" id="quiz-${qi}">
                <div class="quiz-question"><span class="q-num">Câu ${qi + 1}.</span><span>${q.question}</span></div>
                <div class="quiz-options">${q.options.map((opt, oi) =>
                    `<div class="quiz-option" data-qi="${qi}" data-oi="${oi}" onclick="App.answerQuiz(${qi},${oi})">
                        <span class="opt-letter">${letters[oi]}</span><span>${opt}</span></div>`
                ).join('')}</div>
                <div class="quiz-explanation" id="explanation-${qi}">${q.explanation || ''}</div>
            </div>`;
        }).join('');
    }

    function answerQuiz(qi, oi) {
        if (quizAnswered[qi] !== undefined) return;
        const ch = chapters.find(c => c.id === currentChapterId);
        if (!ch || !ch.quiz) return;
        const q = ch.quiz[qi];
        quizAnswered[qi] = oi;
        const opts = document.querySelectorAll(`[data-qi="${qi}"]`);
        opts.forEach((el, i) => {
            el.classList.add('disabled');
            if (i === q.answer) el.classList.add('correct');
            if (i === oi && oi !== q.answer) el.classList.add('wrong');
        });
        const expl = $(`explanation-${qi}`);
        if (expl && q.explanation) expl.classList.add('show');

        // Check if all answered
        if (Object.keys(quizAnswered).length === ch.quiz.length) {
            const correct = Object.entries(quizAnswered).filter(([qi, oi]) => ch.quiz[parseInt(qi)].answer === oi).length;
            scoreNum.textContent = `${correct}/${ch.quiz.length}`;
            quizScore.style.display = 'block';
            quizScore.style.animation = 'fadeInUp 0.4s ease';
        }
    }

    function resetQuiz() {
        quizAnswered = {};
        const ch = chapters.find(c => c.id === currentChapterId);
        if (ch) renderQuiz(ch);
    }

    /* ===== Progress ===== */
    function updateProgress() {
        const completed = Editor.getCompletedChapters();
        const pct = Math.round((completed.length / TOTAL) * 100);
        progressFill.style.width = pct + '%';
        progressText.textContent = `${completed.length}/${TOTAL} chương`;
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('completed', completed.includes(parseInt(item.dataset.chapter)));
        });
    }

    function handleSearch() {
        const q = searchInput.value.toLowerCase().trim();
        searchClear.classList.toggle('visible', q.length > 0);
        document.querySelectorAll('.nav-item').forEach(item => {
            const label = item.querySelector('.nav-label').textContent.toLowerCase();
            item.classList.toggle('hidden', q.length > 0 && !label.includes(q));
        });
    }

    function openSidebar() { sidebar.classList.add('open'); overlay.classList.add('active'); }
    function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('active'); }

    function openModal(mode) {
        modalMode = mode;
        modalTitle.textContent = mode === 'theory' ? '📖 Thêm Lý Thuyết' : '📝 Thêm Bài Tập';
        exerciseTypeGroup.style.display = mode === 'exercise' ? 'block' : 'none';
        inputTitle.value = ''; inputContent.value = ''; inputType.value = 'practice';
        modalOverlay.classList.add('active');
        setTimeout(() => inputTitle.focus(), 100);
    }

    function closeModal() { modalOverlay.classList.remove('active'); modalMode = null; }

    function handleFormSubmit(e) {
        e.preventDefault();
        const title = inputTitle.value.trim(), content = inputContent.value.trim();
        if (!title || !content || !currentChapterId) return;
        if (modalMode === 'theory') Editor.addTheory(currentChapterId, title, content);
        else Editor.addExercise(currentChapterId, title, content, inputType.value);
        closeModal();
        renderChapter(currentChapterId);
        showToast(modalMode === 'theory' ? '✅ Đã thêm lý thuyết mới' : '✅ Đã thêm bài tập mới');
    }

    function deleteUserItem(itemId, section) {
        if (!currentChapterId) return;
        Editor.deleteItem(currentChapterId, section, itemId);
        renderChapter(currentChapterId);
        showToast('🗑 Đã xóa nội dung');
    }

    function showToast(msg) { toast.textContent = msg; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2500); }

    function handleHashChange() {
        const match = location.hash.match(/^#chapter-(\d+)$/);
        if (match) {
            const id = parseInt(match[1]);
            if (id >= 1 && id <= TOTAL) renderChapter(id);
        } else {
            currentChapterId = null;
            welcomeScreen.style.display = 'block';
            chapterView.style.display = 'none';
            topbarTitle.textContent = 'Giáo Trình Canva';
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        }
    }

    function openLightbox(src) { lightboxImg.src = src; lightboxOverlay.classList.add('active'); }
    function closeLightbox() { lightboxOverlay.classList.remove('active'); lightboxImg.src = ''; }

    function bindEvents() {
        window.addEventListener('hashchange', handleHashChange);
        menuToggle.addEventListener('click', () => { sidebar.classList.contains('open') ? closeSidebar() : openSidebar(); });
        overlay.addEventListener('click', closeSidebar);
        searchInput.addEventListener('input', handleSearch);
        searchClear.addEventListener('click', () => { searchInput.value = ''; handleSearch(); searchInput.focus(); });
        btnMarkComplete.addEventListener('click', () => {
            if (!currentChapterId) return;
            const completed = Editor.toggleChapterComplete(currentChapterId);
            btnMarkComplete.textContent = completed.includes(currentChapterId) ? '✅' : '⬜';
            updateProgress(); renderSidebar();
            document.querySelectorAll('.nav-item').forEach(item => {
                item.classList.toggle('active', parseInt(item.dataset.chapter) === currentChapterId);
            });
            showToast(completed.includes(currentChapterId) ? '🎉 Đã hoàn thành chương!' : 'Đã bỏ đánh dấu');
        });
        btnAddTheory.addEventListener('click', () => openModal('theory'));
        btnAddExercise.addEventListener('click', () => openModal('exercise'));
        modalClose.addEventListener('click', closeModal);
        modalCancel.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
        modalForm.addEventListener('submit', handleFormSubmit);
        document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeLightbox(); } });
        lightboxClose.addEventListener('click', closeLightbox);
        lightboxOverlay.addEventListener('click', e => { if (e.target === lightboxOverlay) closeLightbox(); });
        quizReset.addEventListener('click', resetQuiz);
    }

    window.App = { deleteUserItem, openLightbox, answerQuiz };
})();
