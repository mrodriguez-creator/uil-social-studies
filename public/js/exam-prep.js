// UIL Social Studies - Exam Prep Module
// Practice with real meet questions and predicted Regional/State questions

Object.assign(App, {
  examInit: false,
  examState: null,

  initExamPrep() {
    this.examInit = true;
    this.renderExamMenu();
  },

  renderExamMenu() {
    const container = document.getElementById('exam-prep-content');
    if (!container) return;

    container.innerHTML = `
      <div class="exam-menu">
        <div class="exam-section-title">Practice with Real Meet Tests</div>
        <div class="exam-card-grid">
          <div class="exam-card" data-source="meetA">
            <div class="exam-card-badge">45 Qs</div>
            <div class="exam-card-title">Invitational A</div>
            <div class="exam-card-desc">Spring 2026 - Full 45-question test</div>
            <div class="exam-card-parts">
              <span class="parts-key-badge p1">20 x 1pt</span>
              <span class="parts-key-badge p2">15 x 2pt</span>
              <span class="parts-key-badge p3">10 x 3pt</span>
            </div>
          </div>
          <div class="exam-card" data-source="meetB">
            <div class="exam-card-badge">45 Qs</div>
            <div class="exam-card-title">Invitational B</div>
            <div class="exam-card-desc">Spring 2026 - Full 45-question test</div>
            <div class="exam-card-parts">
              <span class="parts-key-badge p1">20 x 1pt</span>
              <span class="parts-key-badge p2">15 x 2pt</span>
              <span class="parts-key-badge p3">10 x 3pt</span>
            </div>
          </div>
          <div class="exam-card" data-source="meetD">
            <div class="exam-card-badge">45 Qs</div>
            <div class="exam-card-title">District</div>
            <div class="exam-card-desc">Spring 2026 - Full 45-question district test</div>
            <div class="exam-card-parts">
              <span class="parts-key-badge p1">20 x 1pt</span>
              <span class="parts-key-badge p2">15 x 2pt</span>
              <span class="parts-key-badge p3">10 x 3pt</span>
            </div>
          </div>
        </div>

        <div class="exam-section-title" style="margin-top:2rem">Predicted Regional/State Questions</div>
        <div class="exam-predicted-info">
          Based on gap analysis of untested study guide content from Meets A, B, and District. These questions target topics most likely to appear at Regional and State.
        </div>
        <div class="exam-card-grid">
          <div class="exam-card predicted" data-source="predicted">
            <div class="exam-card-badge predicted-badge">60 Qs</div>
            <div class="exam-card-title">Regional/State Predicted</div>
            <div class="exam-card-desc">AI-generated from untested study guide content</div>
            <div class="exam-card-parts">
              <span class="parts-key-badge p1">20 x Part I</span>
              <span class="parts-key-badge p2">20 x Part II</span>
              <span class="parts-key-badge p3">20 x Part III</span>
            </div>
          </div>
          <div class="exam-card predicted" data-source="predictedPartI">
            <div class="exam-card-badge predicted-badge">20 Qs</div>
            <div class="exam-card-title">Predicted Part I Only</div>
            <div class="exam-card-desc">General knowledge - untested people & terms</div>
          </div>
          <div class="exam-card predicted" data-source="predictedPartII">
            <div class="exam-card-badge predicted-badge">20 Qs</div>
            <div class="exam-card-title">Predicted Part II Only</div>
            <div class="exam-card-desc">Nuclear Folly - untested book content</div>
          </div>
          <div class="exam-card predicted" data-source="predictedPartIII">
            <div class="exam-card-badge predicted-badge">20 Qs</div>
            <div class="exam-card-title">Predicted Part III Only</div>
            <div class="exam-card-desc">Supplemental sources - untested documents</div>
          </div>
        </div>

        <div class="exam-section-title" style="margin-top:2rem">Custom Mix</div>
        <div class="exam-card-grid">
          <div class="exam-card custom-mix" data-source="allMeets">
            <div class="exam-card-badge">135 Qs</div>
            <div class="exam-card-title">All Meet Questions</div>
            <div class="exam-card-desc">Randomized mix from all 3 meets</div>
          </div>
          <div class="exam-card custom-mix" data-source="everything">
            <div class="exam-card-badge">195+ Qs</div>
            <div class="exam-card-title">Everything</div>
            <div class="exam-card-desc">All meet questions + predicted + original practice</div>
          </div>
        </div>
      </div>

      <div id="exam-setup-options" class="exam-setup-options hidden">
        <div class="exam-setup-title" id="exam-setup-title">Test Setup</div>
        <div class="quiz-option-group">
          <label>Number of Questions</label>
          <div class="quiz-options" id="exam-count-opts">
            <button class="quiz-opt-btn" data-value="10">10</button>
            <button class="quiz-opt-btn" data-value="20">20</button>
            <button class="quiz-opt-btn selected" data-value="45">Full Test</button>
            <button class="quiz-opt-btn" data-value="0">All</button>
          </div>
        </div>
        <div class="quiz-option-group">
          <label>Timed?</label>
          <div class="quiz-options" id="exam-timer-opts">
            <button class="quiz-opt-btn selected" data-value="no">Untimed</button>
            <button class="quiz-opt-btn" data-value="yes">Timed</button>
          </div>
        </div>
        <div style="display:flex;gap:0.5rem;justify-content:center;margin-top:1rem;">
          <button class="start-quiz-btn" id="exam-start-btn">Start Test</button>
          <button class="quiz-next-btn" id="exam-back-btn">Back</button>
        </div>
      </div>
    `;

    // Bind exam cards
    container.querySelectorAll('.exam-card').forEach(card => {
      card.addEventListener('click', () => {
        const source = card.dataset.source;
        this.showExamSetup(source);
      });
    });
  },

  showExamSetup(source) {
    this.examSource = source;
    document.querySelector('.exam-menu').classList.add('hidden');
    const setup = document.getElementById('exam-setup-options');
    setup.classList.remove('hidden');

    const titles = {
      meetA: 'Invitational A - Spring 2026',
      meetB: 'Invitational B - Spring 2026',
      meetD: 'District - Spring 2026',
      predicted: 'Predicted Regional/State Questions',
      predictedPartI: 'Predicted Part I Questions',
      predictedPartII: 'Predicted Part II Questions',
      predictedPartIII: 'Predicted Part III Questions',
      allMeets: 'All Meet Questions (Randomized)',
      everything: 'Complete Question Bank'
    };
    document.getElementById('exam-setup-title').textContent = titles[source] || 'Exam Prep';

    let selectedCount = 45;
    let timed = false;

    setup.querySelectorAll('#exam-count-opts .quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setup.querySelectorAll('#exam-count-opts .quiz-opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedCount = parseInt(btn.dataset.value);
      });
    });

    setup.querySelectorAll('#exam-timer-opts .quiz-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setup.querySelectorAll('#exam-timer-opts .quiz-opt-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        timed = btn.dataset.value === 'yes';
      });
    });

    document.getElementById('exam-start-btn').onclick = () => {
      this.startExamQuiz(source, selectedCount, timed);
    };

    document.getElementById('exam-back-btn').onclick = () => {
      setup.classList.add('hidden');
      document.querySelector('.exam-menu').classList.remove('hidden');
    };
  },

  getExamPool(source) {
    let pool = [];
    const addMeet = (meetKey) => {
      const m = MEET_QUESTIONS[meetKey];
      if (!m) return;
      pool = pool.concat(m.partI.map(q => ({ ...q, part: 'Part I - General Knowledge (1 pt)' })));
      pool = pool.concat(m.partII.map(q => ({ ...q, part: 'Part II - Nuclear Folly (2 pts)' })));
      pool = pool.concat(m.partIII.map(q => ({ ...q, part: 'Part III - Supplemental (3 pts)' })));
    };
    const addPredicted = (parts) => {
      parts.forEach(p => {
        const label = p === 'partI' ? 'Part I - Predicted (1 pt)' :
                      p === 'partII' ? 'Part II - Predicted (2 pts)' :
                      'Part III - Predicted (3 pts)';
        pool = pool.concat(PREDICTED_QUESTIONS[p].map(q => ({ ...q, part: label })));
      });
    };

    switch (source) {
      case 'meetA': addMeet('meetA'); break;
      case 'meetB': addMeet('meetB'); break;
      case 'meetD': addMeet('meetD'); break;
      case 'predicted': addPredicted(['partI', 'partII', 'partIII']); break;
      case 'predictedPartI': addPredicted(['partI']); break;
      case 'predictedPartII': addPredicted(['partII']); break;
      case 'predictedPartIII': addPredicted(['partIII']); break;
      case 'allMeets':
        addMeet('meetA'); addMeet('meetB'); addMeet('meetD');
        break;
      case 'everything':
        addMeet('meetA'); addMeet('meetB'); addMeet('meetD');
        addPredicted(['partI', 'partII', 'partIII']);
        // Also add original practice questions
        if (DATA.quizQuestions) {
          pool = pool.concat(DATA.quizQuestions.partI.map(q => ({ ...q, part: 'Part I - Practice (1 pt)' })));
          pool = pool.concat(DATA.quizQuestions.partII.map(q => ({ ...q, part: 'Part II - Practice (2 pts)' })));
          pool = pool.concat(DATA.quizQuestions.partIII.map(q => ({ ...q, part: 'Part III - Practice (3 pts)' })));
        }
        break;
    }
    return pool;
  },

  startExamQuiz(source, count, timed) {
    let pool = this.getExamPool(source);

    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    if (count > 0) {
      pool = pool.slice(0, Math.min(count, pool.length));
    }

    // Use the existing quiz system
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

    // Switch to quiz section
    this.showSection('quiz');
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
  }
});
