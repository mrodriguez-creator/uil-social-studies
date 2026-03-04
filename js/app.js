// UIL Social Studies Study App - Application Logic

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
  },

  // ===== FLASHCARDS =====
  flashcardsInit: false,
  flashDeck: [],
  flashIndex: 0,
  flashMode: 'all', // 'individuals', 'terms', 'all'

  initFlashcards() {
    this.flashcardsInit = true;
    this.buildFlashDeck('all');
    this.bindFlashControls();
  },

  buildFlashDeck(mode) {
    this.flashMode = mode;
    let items = [];
    if (mode === 'all' || mode === 'individuals') {
      items = items.concat(DATA.individuals.map(i => ({ type: 'individual', name: i.name, desc: i.desc, category: i.category })));
    }
    if (mode === 'all' || mode === 'terms') {
      items = items.concat(DATA.terms.map(t => ({ type: 'term', name: t.term, desc: t.desc, category: t.category })));
    }
    this.flashDeck = items;
    this.flashIndex = 0;
    this.renderFlashcard();
    this.updateFlashCounter();
  },

  shuffleDeck() {
    for (let i = this.flashDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.flashDeck[i], this.flashDeck[j]] = [this.flashDeck[j], this.flashDeck[i]];
    }
    this.flashIndex = 0;
    this.renderFlashcard();
    this.updateFlashCounter();
  },

  bindFlashControls() {
    document.querySelectorAll('#flashcards .filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#flashcards .filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.buildFlashDeck(btn.dataset.mode);
      });
    });

    document.getElementById('flash-prev')?.addEventListener('click', () => this.flashPrev());
    document.getElementById('flash-next')?.addEventListener('click', () => this.flashNext());
    document.getElementById('flash-shuffle')?.addEventListener('click', () => this.shuffleDeck());
    document.getElementById('flash-know')?.addEventListener('click', () => this.markFlashcard(true));
    document.getElementById('flash-dunno')?.addEventListener('click', () => this.markFlashcard(false));

    const card = document.getElementById('flashcard');
    if (card) card.addEventListener('click', () => card.classList.toggle('flipped'));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (this.currentSection !== 'flashcards') return;
      if (e.key === 'ArrowRight') this.flashNext();
      if (e.key === 'ArrowLeft') this.flashPrev();
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('flashcard')?.classList.toggle('flipped');
      }
    });
  },

  renderFlashcard() {
    const card = document.getElementById('flashcard');
    if (!card || this.flashDeck.length === 0) return;
    card.classList.remove('flipped');
    const item = this.flashDeck[this.flashIndex];
    document.getElementById('flash-type').textContent = item.type === 'individual' ? 'Key Individual' : 'Key Term';
    document.getElementById('flash-name').textContent = item.name;
    document.getElementById('flash-desc').textContent = item.desc;
    document.getElementById('flash-category').textContent = item.category;
  },

  flashNext() {
    if (this.flashIndex < this.flashDeck.length - 1) {
      this.flashIndex++;
      this.renderFlashcard();
      this.updateFlashCounter();
    }
  },

  flashPrev() {
    if (this.flashIndex > 0) {
      this.flashIndex--;
      this.renderFlashcard();
      this.updateFlashCounter();
    }
  },

  updateFlashCounter() {
    const el = document.getElementById('flash-count');
    if (el) el.textContent = `${this.flashIndex + 1} / ${this.flashDeck.length}`;
  },

  markFlashcard(known) {
    const item = this.flashDeck[this.flashIndex];
    const key = item.name;
    if (known) {
      if (!this.progress.flashcardsKnown.includes(key)) {
        this.progress.flashcardsKnown.push(key);
      }
    } else {
      this.progress.flashcardsKnown = this.progress.flashcardsKnown.filter(k => k !== key);
    }
    this.saveProgress();
    this.flashNext();
  },

  // ===== QUIZ =====
  quizInit: false,
  quizState: null,

  initQuiz() {
    this.quizInit = true;
    this.showQuizSetup();
  },

  showQuizSetup() {
    document.getElementById('quiz-setup').classList.remove('hidden');
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.add('hidden');

    let selectedPart = 'mixed';
    let selectedCount = 20;
    let timed = false;

    document.querySelectorAll('#quiz-parts .quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#quiz-parts .quiz-opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedPart = btn.dataset.value;
      });
    });

    document.querySelectorAll('#quiz-count .quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#quiz-count .quiz-opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedCount = parseInt(btn.dataset.value);
      });
    });

    document.querySelectorAll('#quiz-timer-opts .quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#quiz-timer-opts .quiz-opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        timed = btn.dataset.value === 'yes';
      });
    });

    document.getElementById('start-quiz')?.addEventListener('click', () => {
      this.startQuiz(selectedPart, selectedCount, timed);
    });
  },

  startQuiz(part, count, timed) {
    let pool = [];
    if (part === 'partI' || part === 'mixed') {
      pool = pool.concat(DATA.quizQuestions.partI.map(q => ({ ...q, part: 'Part I - General Knowledge (1 pt)' })));
    }
    if (part === 'partII' || part === 'mixed') {
      pool = pool.concat(DATA.quizQuestions.partII.map(q => ({ ...q, part: 'Part II - Nuclear Folly (2 pts)' })));
    }
    if (part === 'partIII' || part === 'mixed') {
      pool = pool.concat(DATA.quizQuestions.partIII.map(q => ({ ...q, part: 'Part III - Advanced (3 pts)' })));
    }

    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    pool = pool.slice(0, Math.min(count, pool.length));

    this.quizState = {
      questions: pool,
      current: 0,
      score: 0,
      correct: 0,
      incorrect: 0,
      answers: [],
      timed,
      startTime: Date.now(),
      elapsed: 0,
      timerInterval: null
    };

    document.getElementById('quiz-setup').classList.add('hidden');
    document.getElementById('quiz-active').classList.remove('hidden');
    document.getElementById('quiz-results').classList.add('hidden');

    if (timed) {
      this.quizState.timerInterval = setInterval(() => {
        this.quizState.elapsed = Math.floor((Date.now() - this.quizState.startTime) / 1000);
        this.updateQuizTimer();
      }, 1000);
    }

    this.renderQuizQuestion();
  },

  updateQuizTimer() {
    const el = document.getElementById('quiz-timer');
    if (!el) return;
    const s = this.quizState.elapsed;
    const min = Math.floor(s / 60);
    const sec = s % 60;
    el.textContent = `${min}:${sec.toString().padStart(2, '0')}`;
  },

  renderQuizQuestion() {
    const qs = this.quizState;
    const q = qs.questions[qs.current];
    const total = qs.questions.length;

    document.getElementById('quiz-progress-text').textContent = `Question ${qs.current + 1} of ${total}`;
    document.getElementById('quiz-progress-fill').style.width = `${((qs.current) / total) * 100}%`;

    document.getElementById('quiz-part-label').textContent = q.part;
    document.getElementById('quiz-q-text').textContent = q.q;

    const answersContainer = document.getElementById('quiz-answers');
    answersContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-answer-btn';
      btn.innerHTML = `<span class="letter">${letters[i]}.</span><span>${opt}</span>`;
      btn.addEventListener('click', () => this.selectAnswer(i));
      answersContainer.appendChild(btn);
    });

    document.getElementById('quiz-feedback').classList.remove('show');
    document.getElementById('quiz-feedback').className = 'quiz-feedback';
    document.getElementById('quiz-next').classList.add('hidden');
  },

  selectAnswer(idx) {
    const qs = this.quizState;
    const q = qs.questions[qs.current];
    const buttons = document.querySelectorAll('.quiz-answer-btn');
    const feedback = document.getElementById('quiz-feedback');

    // Disable all buttons
    buttons.forEach(b => b.classList.add('disabled'));

    // Show correct/incorrect
    buttons[q.answer].classList.add('correct');
    if (idx !== q.answer) {
      buttons[idx].classList.add('incorrect');
    }

    const isCorrect = idx === q.answer;
    if (isCorrect) {
      qs.correct++;
      let pts = 1;
      if (q.part.includes('Part II')) pts = 2;
      if (q.part.includes('Part III')) pts = 3;
      qs.score += pts;
      feedback.className = 'quiz-feedback correct-fb show';
      feedback.textContent = `Correct! ${q.page ? '(' + q.page + ')' : ''}`;
    } else {
      qs.incorrect++;
      feedback.className = 'quiz-feedback incorrect-fb show';
      feedback.textContent = `Incorrect. The answer is: ${q.options[q.answer]}. ${q.page ? '(' + q.page + ')' : ''}`;
    }

    qs.answers.push({ question: q.q, selected: idx, correct: q.answer, isCorrect });

    // Update progress
    this.progress.totalQuestions++;
    if (isCorrect) this.progress.correctAnswers++;
    this.saveProgress();

    document.getElementById('quiz-next').classList.remove('hidden');
    document.getElementById('quiz-next').textContent = qs.current >= qs.questions.length - 1 ? 'See Results' : 'Next Question';
    document.getElementById('quiz-next').onclick = () => this.nextQuestion();
  },

  nextQuestion() {
    const qs = this.quizState;
    qs.current++;
    if (qs.current >= qs.questions.length) {
      this.showQuizResults();
    } else {
      this.renderQuizQuestion();
    }
  },

  showQuizResults() {
    if (this.quizState.timerInterval) clearInterval(this.quizState.timerInterval);

    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');

    const qs = this.quizState;
    const total = qs.questions.length;
    const pct = Math.round((qs.correct / total) * 100);

    const scoreEl = document.getElementById('results-score');
    scoreEl.textContent = `${pct}%`;
    scoreEl.className = 'results-score ' + (pct >= 80 ? 'high' : pct >= 60 ? 'mid' : 'low');

    document.getElementById('results-correct').textContent = qs.correct;
    document.getElementById('results-incorrect').textContent = qs.incorrect;
    document.getElementById('results-points').textContent = qs.score;

    const timeStr = qs.timed
      ? `${Math.floor(qs.elapsed / 60)}:${(qs.elapsed % 60).toString().padStart(2, '0')}`
      : 'Untimed';
    document.getElementById('results-time').textContent = timeStr;

    // Save score
    this.progress.quizScores.push({ pct, date: new Date().toISOString() });
    this.saveProgress();
    this.updateDashboardProgress();

    document.getElementById('quiz-retry').onclick = () => {
      document.getElementById('quiz-results').classList.add('hidden');
      this.showQuizSetup();
    };

    document.getElementById('quiz-review').onclick = () => this.showQuizReview();
  },

  showQuizReview() {
    const qs = this.quizState;
    const container = document.getElementById('quiz-review-list');
    if (!container) return;
    container.innerHTML = '';
    container.classList.remove('hidden');

    qs.answers.forEach((a, i) => {
      const q = qs.questions[i];
      const div = document.createElement('div');
      div.className = `quiz-question-card ${a.isCorrect ? '' : 'incorrect-review'}`;
      div.style.borderLeftColor = a.isCorrect ? 'var(--success)' : 'var(--danger)';
      div.style.borderLeftWidth = '3px';
      div.style.marginBottom = '0.75rem';
      const letters = ['A', 'B', 'C', 'D'];
      div.innerHTML = `
        <div class="quiz-part-label">${q.part}</div>
        <div class="quiz-q-text" style="font-size:0.9rem;">${q.q}</div>
        <div style="font-size:0.85rem; color: ${a.isCorrect ? 'var(--success-light)' : 'var(--danger-light)'};">
          Your answer: ${letters[a.selected]}. ${q.options[a.selected]}
          ${!a.isCorrect ? `<br>Correct: ${letters[a.correct]}. ${q.options[a.correct]}` : ''}
          ${q.page ? `<br><span style="color:var(--text-dim)">${q.page}</span>` : ''}
        </div>
      `;
      container.appendChild(div);
    });
  },

  // ===== TIMELINE =====
  timelineInit: false,
  timelineMode: 'browse', // 'browse' or 'drill'

  initTimeline() {
    this.timelineInit = true;
    this.renderTimelineBrowse('all');
    this.bindTimelineControls();
  },

  bindTimelineControls() {
    document.querySelectorAll('.timeline-decade-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.timeline-decade-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const decade = btn.dataset.decade;
        if (decade === 'drill') {
          this.startTimelineDrill();
        } else {
          this.renderTimelineBrowse(decade);
        }
      });
    });
  },

  renderTimelineBrowse(decade) {
    const container = document.getElementById('timeline-browse');
    const drillContainer = document.getElementById('timeline-drill');
    container.classList.remove('hidden');
    drillContainer.classList.add('hidden');

    let events = DATA.timeline;
    if (decade !== 'all') {
      const d = parseInt(decade);
      events = events.filter(e => e.year >= d && e.year < d + 10);
    }

    const list = container.querySelector('.timeline-list');
    list.innerHTML = '';
    events.forEach(e => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.innerHTML = `
        <span class="timeline-year">${e.year}</span>
        <div class="timeline-event">${e.event}</div>
        <div class="timeline-detail">${e.detail}</div>
      `;
      list.appendChild(item);
    });
  },

  startTimelineDrill() {
    const container = document.getElementById('timeline-browse');
    const drillContainer = document.getElementById('timeline-drill');
    container.classList.add('hidden');
    drillContainer.classList.remove('hidden');

    // Pick 8 random events
    const shuffled = [...DATA.timeline].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 8);
    // Sort by year for correct answer
    const correct = [...selected].sort((a, b) => a.year - b.year);
    // Shuffle for display
    const display = [...selected].sort(() => Math.random() - 0.5);

    const list = drillContainer.querySelector('.sortable-list');
    list.innerHTML = '';
    display.forEach((e, i) => {
      const item = document.createElement('div');
      item.className = 'sortable-item';
      item.dataset.year = e.year;
      item.dataset.event = e.event;
      item.draggable = true;
      item.innerHTML = `
        <span class="drag-handle">\u2630</span>
        <span class="event-text">${e.event}</span>
        <span class="year-badge">${e.year}</span>
      `;
      list.appendChild(item);
    });

    this.initDragAndDrop(list, correct);

    const checkBtn = drillContainer.querySelector('.check-order-btn');
    if (checkBtn) {
      checkBtn.onclick = () => this.checkTimelineOrder(list, correct);
    }

    const newDrillBtn = drillContainer.querySelector('.new-drill-btn');
    if (newDrillBtn) {
      newDrillBtn.onclick = () => this.startTimelineDrill();
    }
  },

  initDragAndDrop(list, correct) {
    let draggedItem = null;

    list.querySelectorAll('.sortable-item').forEach(item => {
      item.addEventListener('dragstart', (e) => {
        draggedItem = item;
        item.style.opacity = '0.4';
        e.dataTransfer.effectAllowed = 'move';
      });

      item.addEventListener('dragend', () => {
        item.style.opacity = '1';
        draggedItem = null;
        list.querySelectorAll('.sortable-item').forEach(i => i.style.borderTop = '');
      });

      item.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        item.style.borderTop = '2px solid var(--accent)';
      });

      item.addEventListener('dragleave', () => {
        item.style.borderTop = '';
      });

      item.addEventListener('drop', (e) => {
        e.preventDefault();
        item.style.borderTop = '';
        if (draggedItem && draggedItem !== item) {
          const items = [...list.querySelectorAll('.sortable-item')];
          const dragIdx = items.indexOf(draggedItem);
          const dropIdx = items.indexOf(item);
          if (dragIdx < dropIdx) {
            list.insertBefore(draggedItem, item.nextSibling);
          } else {
            list.insertBefore(draggedItem, item);
          }
        }
      });

      // Touch support
      let touchStartY = 0;
      item.addEventListener('touchstart', (e) => {
        draggedItem = item;
        touchStartY = e.touches[0].clientY;
        item.style.opacity = '0.7';
      }, { passive: true });

      item.addEventListener('touchmove', (e) => {
        if (!draggedItem) return;
        const touch = e.touches[0];
        const elements = document.elementsFromPoint(touch.clientX, touch.clientY);
        const target = elements.find(el => el.classList.contains('sortable-item') && el !== draggedItem);
        if (target) {
          const rect = target.getBoundingClientRect();
          const mid = rect.top + rect.height / 2;
          if (touch.clientY < mid) {
            list.insertBefore(draggedItem, target);
          } else {
            list.insertBefore(draggedItem, target.nextSibling);
          }
        }
      }, { passive: true });

      item.addEventListener('touchend', () => {
        if (draggedItem) draggedItem.style.opacity = '1';
        draggedItem = null;
      });
    });
  },

  checkTimelineOrder(list, correct) {
    const items = list.querySelectorAll('.sortable-item');
    let score = 0;
    items.forEach((item, i) => {
      item.classList.add('show-year');
      if (item.dataset.event === correct[i].event) {
        item.classList.add('correct-pos');
        item.classList.remove('incorrect-pos');
        score++;
      } else {
        item.classList.add('incorrect-pos');
        item.classList.remove('correct-pos');
      }
    });

    const resultEl = document.getElementById('drill-result');
    if (resultEl) {
      resultEl.textContent = `${score} of ${correct.length} in correct position!`;
      resultEl.style.color = score >= 6 ? 'var(--success-light)' : score >= 4 ? 'var(--accent)' : 'var(--danger-light)';
    }
  },

  // ===== CONFRONTATIONS =====
  confrontInit: false,

  initConfrontations() {
    this.confrontInit = true;
    this.renderConfrontationGrid();
  },

  renderConfrontationGrid() {
    const grid = document.getElementById('confrontation-grid');
    const detail = document.getElementById('confrontation-detail');
    grid.classList.remove('hidden');
    detail.classList.add('hidden');

    grid.innerHTML = '';
    DATA.confrontations.forEach((c, i) => {
      const card = document.createElement('div');
      card.className = 'confrontation-card';
      card.innerHTML = `
        <h3>${c.name}</h3>
        <div class="period">${c.period}</div>
        <div class="summary-preview">${c.summary}</div>
      `;
      card.addEventListener('click', () => this.showConfrontationDetail(i));
      grid.appendChild(card);
    });
  },

  showConfrontationDetail(idx) {
    const c = DATA.confrontations[idx];
    const grid = document.getElementById('confrontation-grid');
    const detail = document.getElementById('confrontation-detail');
    grid.classList.add('hidden');
    detail.classList.remove('hidden');

    detail.innerHTML = `
      <button class="back-btn" onclick="App.renderConfrontationGrid()">\u2190 Back to all confrontations</button>
      <h2>${c.name}</h2>
      <div class="period">${c.period}</div>
      <div class="summary">${c.summary}</div>
      <div class="detail-section">
        <h3>Key Events</h3>
        <ul>${c.keyEvents.map(e => `<li>${e}</li>`).join('')}</ul>
      </div>
      <div class="detail-section">
        <h3>Key Figures</h3>
        <ul>${c.keyFigures.map(f => `<li>${f}</li>`).join('')}</ul>
      </div>
    `;
  },

  // ===== ESSAY LAB =====
  essayInit: false,
  essayTimer: null,
  essaySeconds: 0,

  initEssay() {
    this.essayInit = true;
    this.renderEssayList();
  },

  renderEssayList() {
    const list = document.getElementById('essay-list');
    const detail = document.getElementById('essay-detail');
    list.classList.remove('hidden');
    detail.classList.add('hidden');

    list.innerHTML = '';
    DATA.essayPrompts.forEach((e, i) => {
      const card = document.createElement('div');
      card.className = 'essay-card';
      card.innerHTML = `
        <h3>Essay Prompt ${i + 1}</h3>
        <div class="essay-prompt-text">${e.prompt}</div>
      `;
      card.addEventListener('click', () => this.showEssayDetail(i));
      list.appendChild(card);
    });
  },

  showEssayDetail(idx) {
    const e = DATA.essayPrompts[idx];
    const list = document.getElementById('essay-list');
    const detail = document.getElementById('essay-detail');
    list.classList.add('hidden');
    detail.classList.remove('hidden');

    detail.innerHTML = `
      <button class="back-btn" onclick="App.renderEssayList()">\u2190 Back to prompts</button>
      <div class="prompt-box">
        <h3>Essay Prompt</h3>
        <p>${e.prompt}</p>
      </div>
      <div class="essay-actions">
        <button class="essay-action-btn" onclick="App.toggleEssayKeyPoints()">Toggle Key Points</button>
        <button class="essay-action-btn" onclick="App.startEssayTimer()">Start Timer (7 min)</button>
        <button class="essay-action-btn" onclick="App.stopEssayTimer()">Stop Timer</button>
      </div>
      <div class="essay-timer" id="essay-timer-display">7:00</div>
      <div class="key-points-box hidden" id="essay-key-points">
        <h3>Key Points to Cover</h3>
        <ul>${e.keyPoints.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>
      <textarea class="essay-textarea" placeholder="Write your essay here... Focus on being concise and covering as many relevant points as possible."></textarea>
    `;
  },

  toggleEssayKeyPoints() {
    const el = document.getElementById('essay-key-points');
    if (el) el.classList.toggle('hidden');
  },

  startEssayTimer() {
    this.stopEssayTimer();
    this.essaySeconds = 7 * 60; // 7 minutes
    this.updateEssayTimerDisplay();
    this.essayTimer = setInterval(() => {
      this.essaySeconds--;
      this.updateEssayTimerDisplay();
      if (this.essaySeconds <= 0) {
        this.stopEssayTimer();
        const display = document.getElementById('essay-timer-display');
        if (display) { display.textContent = "TIME'S UP!"; display.style.color = 'var(--danger-light)'; }
      }
    }, 1000);
  },

  stopEssayTimer() {
    if (this.essayTimer) { clearInterval(this.essayTimer); this.essayTimer = null; }
  },

  updateEssayTimerDisplay() {
    const display = document.getElementById('essay-timer-display');
    if (!display) return;
    const min = Math.floor(this.essaySeconds / 60);
    const sec = this.essaySeconds % 60;
    display.textContent = `${min}:${sec.toString().padStart(2, '0')}`;
    display.style.color = this.essaySeconds <= 60 ? 'var(--danger-light)' : 'var(--accent)';
  },

  // ===== BOOK STUDY =====
  bookInit: false,

  initBookStudy() {
    this.bookInit = true;
    this.renderBookList();
  },

  renderBookList() {
    const list = document.getElementById('book-study-list');
    const detail = document.getElementById('book-study-detail');
    list.classList.remove('hidden');
    detail.classList.add('hidden');

    list.innerHTML = `
      <div class="section-header">
        <h2>Nuclear Folly - Chapter Study Guide</h2>
        <p>Key topics from the primary book: <em>Nuclear Folly: A History of the Cuban Missile Crisis</em> by Serhii Plokhy</p>
      </div>
    `;

    DATA.bookStudy.forEach((ch, i) => {
      const card = document.createElement('div');
      card.className = 'book-chapter-card';
      card.innerHTML = `
        <h3>${ch.chapter}</h3>
        <div class="theme">${ch.theme}</div>
        <div class="topics-preview">${ch.keyTopics.length} key topics to study</div>
      `;
      card.addEventListener('click', () => this.showBookDetail(i));
      list.appendChild(card);
    });

    // Add button to take Part II quiz
    const quizCard = document.createElement('div');
    quizCard.className = 'book-chapter-card';
    quizCard.style.borderColor = 'var(--accent)';
    quizCard.innerHTML = `
      <h3 style="color:var(--accent)">Take Part II Practice Quiz</h3>
      <div class="theme">Test your knowledge of Nuclear Folly</div>
      <div class="topics-preview">${DATA.quizQuestions.partII.length} questions from the book</div>
    `;
    quizCard.addEventListener('click', () => {
      this.showSection('quiz');
      setTimeout(() => {
        const partIIBtn = document.querySelector('#quiz-parts .quiz-opt-btn[data-value="partII"]');
        if (partIIBtn) partIIBtn.click();
      }, 100);
    });
    list.appendChild(quizCard);
  },

  showBookDetail(idx) {
    const ch = DATA.bookStudy[idx];
    const list = document.getElementById('book-study-list');
    const detail = document.getElementById('book-study-detail');
    list.classList.add('hidden');
    detail.classList.remove('hidden');

    detail.innerHTML = `
      <button class="back-btn" onclick="App.renderBookList()">\u2190 Back to chapters</button>
      <h2>${ch.chapter}</h2>
      <div class="theme" style="color:var(--accent); font-style:italic; margin-bottom:1.5rem;">${ch.theme}</div>
      <div class="book-topics">
        <h3>Key Topics to Master</h3>
        <ul>${ch.keyTopics.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
    `;
  },

  // ===== REFERENCE / STUDY GUIDE =====
  refInit: false,
  refMode: 'individuals',

  initReference() {
    this.refInit = true;
    this.renderReference();
    this.bindRefControls();
  },

  bindRefControls() {
    const searchInput = document.getElementById('ref-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => this.filterReference(searchInput.value));
    }

    document.querySelectorAll('#reference .filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#reference .filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.refMode = btn.dataset.mode;
        this.renderReference();
      });
    });
  },

  renderReference() {
    const grid = document.getElementById('ref-grid');
    if (!grid) return;

    let items = [];
    if (this.refMode === 'individuals') {
      items = DATA.individuals.map(i => ({ name: i.name, desc: i.desc, category: i.category }));
    } else {
      items = DATA.terms.map(t => ({ name: t.term, desc: t.desc, category: t.category }));
    }

    grid.innerHTML = '';
    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'ref-item';
      div.innerHTML = `
        <div class="ref-item-name">${item.name}</div>
        <div class="ref-item-category">${item.category}</div>
        <div class="ref-item-desc">${item.desc}</div>
      `;
      grid.appendChild(div);
    });
  },

  filterReference(query) {
    const items = document.querySelectorAll('#ref-grid .ref-item');
    const q = query.toLowerCase();
    items.forEach(item => {
      const name = item.querySelector('.ref-item-name').textContent.toLowerCase();
      const desc = item.querySelector('.ref-item-desc').textContent.toLowerCase();
      const cat = item.querySelector('.ref-item-category').textContent.toLowerCase();
      item.style.display = (name.includes(q) || desc.includes(q) || cat.includes(q)) ? '' : 'none';
    });
  }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
