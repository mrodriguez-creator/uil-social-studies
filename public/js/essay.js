// UIL Social Studies - Essay Lab Module (with AI Grading)

Object.assign(App, {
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
    this.currentEssayIdx = idx;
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
        <button class="essay-action-btn primary" onclick="App.gradeEssay()" id="grade-essay-btn">Get AI Feedback</button>
      </div>
      <div class="essay-timer" id="essay-timer-display">7:00</div>
      <div class="key-points-box hidden" id="essay-key-points">
        <h3>Key Points to Cover</h3>
        <ul>${e.keyPoints.map(p => `<li>${p}</li>`).join('')}</ul>
      </div>
      <textarea class="essay-textarea" id="essay-text-input" placeholder="Write your essay here... Focus on being concise and covering as many relevant points as possible."></textarea>
      <div id="essay-feedback" class="hidden"></div>
    `;
  },

  toggleEssayKeyPoints() {
    const el = document.getElementById('essay-key-points');
    if (el) el.classList.toggle('hidden');
  },

  startEssayTimer() {
    this.stopEssayTimer();
    this.essaySeconds = 7 * 60;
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

  // ===== AI ESSAY GRADING =====
  async gradeEssay() {
    const textarea = document.getElementById('essay-text-input');
    const feedbackEl = document.getElementById('essay-feedback');
    const btn = document.getElementById('grade-essay-btn');
    const essay = textarea ? textarea.value.trim() : '';

    if (!essay) {
      alert('Please write your essay before requesting feedback.');
      return;
    }

    if (essay.split(/\s+/).length < 20) {
      alert('Your essay seems very short. Write at least a few sentences before getting feedback.');
      return;
    }

    const e = DATA.essayPrompts[this.currentEssayIdx];

    // Show loading state
    btn.disabled = true;
    btn.textContent = 'Grading...';
    feedbackEl.classList.remove('hidden');
    feedbackEl.innerHTML = `
      <div class="feedback-loading">
        <div class="feedback-spinner"></div>
        <p>AI is reading and grading your essay...</p>
      </div>
    `;

    try {
      const res = await fetch('/api/grade-essay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          essay,
          prompt: e.prompt,
          keyPoints: e.keyPoints
        })
      });

      if (!res.ok) {
        let msg = 'Failed to grade essay';
        try { const err = await res.json(); msg = err.error || msg; } catch (_) {}
        throw new Error(msg);
      }

      const feedback = await res.json();
      this.renderEssayFeedback(feedback, feedbackEl);
    } catch (err) {
      feedbackEl.innerHTML = `
        <div class="feedback-error">
          <h3>Grading Error</h3>
          <p>${err.message}</p>
        </div>
      `;
    } finally {
      btn.disabled = false;
      btn.textContent = 'Get AI Feedback';
    }
  },

  renderEssayFeedback(fb, container) {
    const scoreClass = fb.score >= 7 ? 'score-high' : fb.score >= 4 ? 'score-mid' : 'score-low';

    container.innerHTML = `
      <div class="feedback-panel">
        <div class="feedback-header">
          <h3>AI Essay Feedback</h3>
          <div class="feedback-score ${scoreClass}">${fb.score}<span>/10</span></div>
        </div>
        <p class="feedback-summary">${fb.summary}</p>

        <div class="feedback-section">
          <h4>Strengths</h4>
          <ul class="feedback-list strengths">
            ${fb.strengths.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <div class="feedback-section">
          <h4>Areas to Improve</h4>
          <ul class="feedback-list improvements">
            ${fb.improvements.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>

        <div class="feedback-columns">
          <div class="feedback-section">
            <h4>Key Points Covered</h4>
            <ul class="feedback-list covered">
              ${fb.keyPointsCovered.map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
          <div class="feedback-section">
            <h4>Key Points Missed</h4>
            <ul class="feedback-list missed">
              ${fb.keyPointsMissed.map(s => `<li>${s}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="feedback-section">
          <h4>Suggestions</h4>
          <p class="feedback-suggestions">${fb.suggestions}</p>
        </div>
      </div>
    `;
  }
});
