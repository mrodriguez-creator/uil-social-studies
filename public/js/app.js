// UIL Social Studies Study App - Core Application Logic

const App = {
  currentSection: 'dashboard',
  progress: {},

  init() {
    this.loadProgress();
    this.bindNav();
    this.renderDashboard();
    this.showSection('dashboard');
    this.updateHeaderStats();
  },

  // ===== NAVIGATION =====
  bindNav() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const section = btn.dataset.section;
        this.showSection(section);
      });
    });
  },

  showSection(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const section = document.getElementById(id);
    if (section) {
      section.classList.add('active');
      this.currentSection = id;
    }
    const navBtn = document.querySelector(`.nav-btn[data-section="${id}"]`);
    if (navBtn) navBtn.classList.add('active');

    // Initialize section content on first visit
    if (id === 'flashcards' && !this.flashcardsInit) this.initFlashcards();
    if (id === 'quiz' && !this.quizInit) this.initQuiz();
    if (id === 'timeline' && !this.timelineInit) this.initTimeline();
    if (id === 'confrontations' && !this.confrontInit) this.initConfrontations();
    if (id === 'essay' && !this.essayInit) this.initEssay();
    if (id === 'book-study' && !this.bookInit) this.initBookStudy();
    if (id === 'reference' && !this.refInit) this.initReference();
    if (id === 'media' && !this.mediaInit) this.initMedia();
    if (id === 'book-reader' && !this.readerInit) this.initBookReader();
    if (id === 'study-guide' && !this.guideInit) this.initStudyGuide();
    if (id === 'exam-prep' && !this.examInit) this.initExamPrep();
  },

  // ===== PROGRESS / LOCAL STORAGE =====
  loadProgress() {
    try {
      this.progress = JSON.parse(localStorage.getItem('uil-ss-progress')) || {};
    } catch { this.progress = {}; }
    if (!this.progress.flashcardsKnown) this.progress.flashcardsKnown = [];
    if (!this.progress.quizScores) this.progress.quizScores = [];
    if (!this.progress.totalQuestions) this.progress.totalQuestions = 0;
    if (!this.progress.correctAnswers) this.progress.correctAnswers = 0;
    if (!this.progress.streakDays) this.progress.streakDays = 0;
    if (!this.progress.lastStudy) this.progress.lastStudy = null;
  },

  saveProgress() {
    // Update streak
    const today = new Date().toDateString();
    if (this.progress.lastStudy !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (this.progress.lastStudy === yesterday) {
        this.progress.streakDays++;
      } else if (this.progress.lastStudy !== today) {
        this.progress.streakDays = 1;
      }
      this.progress.lastStudy = today;
    }
    localStorage.setItem('uil-ss-progress', JSON.stringify(this.progress));
    this.updateHeaderStats();
  },

  updateHeaderStats() {
    const totalTerms = DATA.individuals.length + DATA.terms.length;
    const known = this.progress.flashcardsKnown.length;
    const pct = totalTerms > 0 ? Math.round((known / totalTerms) * 100) : 0;
    document.getElementById('stat-mastered').textContent = `${pct}%`;
    document.getElementById('stat-streak').textContent = this.progress.streakDays || 0;
    document.getElementById('stat-questions').textContent = this.progress.totalQuestions || 0;
  },

  // ===== DASHBOARD =====
  renderDashboard() {
    // Bind dashboard cards to sections
    document.querySelectorAll('.dash-card').forEach(card => {
      card.addEventListener('click', () => {
        const target = card.dataset.target;
        if (target) this.showSection(target);
      });
    });
    this.updateDashboardProgress();
  },

  updateDashboardProgress() {
    const totalTerms = DATA.individuals.length + DATA.terms.length;
    const known = this.progress.flashcardsKnown.length;
    const flashPct = totalTerms > 0 ? Math.round((known / totalTerms) * 100) : 0;

    const quizPct = this.progress.totalQuestions > 0
      ? Math.round((this.progress.correctAnswers / this.progress.totalQuestions) * 100)
      : 0;

    this.setProgressBar('flash-progress', flashPct);
    this.setProgressBar('quiz-progress', quizPct);
    this.setProgressBar('overall-progress', Math.round((flashPct + quizPct) / 2));
  },

  setProgressBar(id, pct) {
    const el = document.getElementById(id);
    if (!el) return;
    const fill = el.querySelector('.progress-fill');
    const value = el.querySelector('.progress-value');
    if (fill) fill.style.width = pct + '%';
    if (value) value.textContent = pct + '%';
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
