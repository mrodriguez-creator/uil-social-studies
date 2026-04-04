// UIL Social Studies - Quiz Module

Object.assign(App, {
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
  }
});
