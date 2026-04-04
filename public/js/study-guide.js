// UIL Social Studies - Study Guide Module
// Displays official study guide content from the PDF

Object.assign(App, {
  guideInit: false,
  guideSection: 'overview',

  initStudyGuide() {
    this.guideInit = true;
    this.renderStudyGuide();
  },

  renderStudyGuide() {
    const container = document.getElementById('study-guide-content');
    if (!container) return;
    this.renderGuideNav(container);
    this.showGuideSection('overview');
  },

  renderGuideNav(container) {
    // Already in HTML, just bind tabs
    document.querySelectorAll('.guide-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.guide-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.showGuideSection(btn.dataset.tab);
      });
    });
  },

  showGuideSection(tab) {
    this.guideSection = tab;
    const content = document.getElementById('guide-tab-content');
    if (!content) return;

    switch(tab) {
      case 'overview': this.renderGuideOverview(content); break;
      case 'timeline': this.renderGuideTimeline(content); break;
      case 'people': this.renderGuidePeople(content); break;
      case 'terms': this.renderGuideTerms(content); break;
      case 'supplemental': this.renderGuideSupplemental(content); break;
      case 'confrontations': this.renderGuideConfrontations(content); break;
      case 'downloads': this.renderGuideDownloads(content); break;
    }
  },

  renderGuideOverview(el) {
    el.innerHTML = `
      <div class="guide-overview">
        <div class="guide-stats-grid">
          <div class="guide-stat-card">
            <div class="guide-stat-num">${STUDY_GUIDE.timeline.length}</div>
            <div class="guide-stat-label">Timeline Events</div>
          </div>
          <div class="guide-stat-card">
            <div class="guide-stat-num">${STUDY_GUIDE.people.length}</div>
            <div class="guide-stat-label">Key Individuals</div>
          </div>
          <div class="guide-stat-card">
            <div class="guide-stat-num">${STUDY_GUIDE.terms.length}</div>
            <div class="guide-stat-label">Key Terms</div>
          </div>
          <div class="guide-stat-card">
            <div class="guide-stat-num">${STUDY_GUIDE.supplementalReadings.length}</div>
            <div class="guide-stat-label">Supplemental Documents</div>
          </div>
          <div class="guide-stat-card">
            <div class="guide-stat-num">${STUDY_GUIDE.confrontations.length}</div>
            <div class="guide-stat-label">Confrontations</div>
          </div>
          <div class="guide-stat-card">
            <div class="guide-stat-num">132</div>
            <div class="guide-stat-label">PDF Pages</div>
          </div>
        </div>
        <div class="guide-info-box">
          <h3>Contest Format</h3>
          <div class="guide-format-grid">
            <div class="guide-format-item">
              <span class="parts-key-badge p1">1 pt</span>
              <div><strong>Part I</strong> &mdash; 20 general knowledge questions from the terms list</div>
            </div>
            <div class="guide-format-item">
              <span class="parts-key-badge p2">2 pts</span>
              <div><strong>Part II</strong> &mdash; 15 questions from <em>Nuclear Folly</em> by Serhii Plokhy</div>
            </div>
            <div class="guide-format-item">
              <span class="parts-key-badge p3">3 pts</span>
              <div><strong>Part III</strong> &mdash; 10 supplemental source-based questions</div>
            </div>
            <div class="guide-format-item">
              <span class="parts-key-badge" style="background:var(--accent);color:var(--bg-dark)">20 pts</span>
              <div><strong>Essay</strong> &mdash; 1 essay prompt covering any section</div>
            </div>
          </div>
          <p style="margin-top:0.75rem;color:var(--text-dim);font-size:0.85rem;">Total possible: 80 objective + 20 essay = 100 points</p>
        </div>
        <div class="guide-info-box">
          <h3>3-2-1 Study Strategy</h3>
          <p><strong>Start with Section III</strong> (supplemental readings) to build a broad foundation.</p>
          <p><strong>Then Section II</strong> &mdash; read <em>Nuclear Folly</em> with the context you've gained.</p>
          <p><strong>Finally Section I</strong> &mdash; tackle the terms list with confidence from the other sections.</p>
        </div>
      </div>
    `;
  },

  renderGuideTimeline(el) {
    const events = STUDY_GUIDE.timeline;
    let html = '<div class="guide-search-bar"><input type="text" id="guide-timeline-search" placeholder="Search timeline events..."></div>';
    html += '<div class="guide-timeline-list" id="guide-timeline-list">';
    events.forEach((e, i) => {
      html += `<div class="guide-timeline-item" data-idx="${i}">
        <div class="guide-tl-date">${this.escapeHtml(e.date)}</div>
        <div class="guide-tl-event">${this.escapeHtml(e.event)}</div>
      </div>`;
    });
    html += '</div>';
    el.innerHTML = html;

    document.getElementById('guide-timeline-search')?.addEventListener('input', (ev) => {
      const q = ev.target.value.toLowerCase();
      document.querySelectorAll('.guide-timeline-item').forEach(item => {
        const idx = parseInt(item.dataset.idx);
        const e = events[idx];
        const match = !q || e.date.toLowerCase().includes(q) || e.event.toLowerCase().includes(q);
        item.style.display = match ? '' : 'none';
      });
    });
  },

  renderGuidePeople(el) {
    const people = STUDY_GUIDE.people;
    let html = '<div class="guide-search-bar"><input type="text" id="guide-people-search" placeholder="Search individuals..."></div>';
    html += `<div class="guide-count">${people.length} individuals</div>`;
    html += '<div class="guide-list" id="guide-people-list">';
    people.forEach((p, i) => {
      html += `<div class="guide-list-item" data-idx="${i}">
        <div class="guide-item-name">${this.escapeHtml(p.name)}</div>
        <div class="guide-item-desc">${this.escapeHtml(p.desc)}</div>
      </div>`;
    });
    html += '</div>';
    el.innerHTML = html;

    document.getElementById('guide-people-search')?.addEventListener('input', (ev) => {
      const q = ev.target.value.toLowerCase();
      document.querySelectorAll('#guide-people-list .guide-list-item').forEach(item => {
        const idx = parseInt(item.dataset.idx);
        const p = people[idx];
        const match = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
        item.style.display = match ? '' : 'none';
      });
    });
  },

  renderGuideTerms(el) {
    const terms = STUDY_GUIDE.terms;
    let html = '<div class="guide-search-bar"><input type="text" id="guide-terms-search" placeholder="Search terms..."></div>';
    html += `<div class="guide-count">${terms.length} terms</div>`;
    html += '<div class="guide-list" id="guide-terms-list">';
    terms.forEach((t, i) => {
      html += `<div class="guide-list-item" data-idx="${i}">
        <div class="guide-item-name">${this.escapeHtml(t.term)}</div>
        <div class="guide-item-desc">${this.escapeHtml(t.desc)}</div>
      </div>`;
    });
    html += '</div>';
    el.innerHTML = html;

    document.getElementById('guide-terms-search')?.addEventListener('input', (ev) => {
      const q = ev.target.value.toLowerCase();
      document.querySelectorAll('#guide-terms-list .guide-list-item').forEach(item => {
        const idx = parseInt(item.dataset.idx);
        const t = terms[idx];
        const match = !q || t.term.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
        item.style.display = match ? '' : 'none';
      });
    });
  },

  renderGuideSupplemental(el) {
    const docs = STUDY_GUIDE.supplementalReadings;
    let html = '<div class="guide-info-box" style="margin-bottom:1rem"><p>These are summaries of the supplemental documents in Section III of the study guide. Part III questions (3 pts each) come from these sources.</p></div>';
    html += '<div class="guide-list">';
    docs.forEach((d, i) => {
      const title = d.context || `Document ${i+1}`;
      html += `<div class="guide-list-item guide-supp-item">
        <div class="guide-item-name">${this.escapeHtml(title)} <span class="guide-page-badge">p.${d.page}</span></div>
        <div class="guide-item-desc">${this.escapeHtml(d.summary)}</div>
      </div>`;
    });
    html += '</div>';
    el.innerHTML = html;
  },

  renderGuideConfrontations(el) {
    const confs = STUDY_GUIDE.confrontations;
    let html = '<div class="guide-conf-grid">';
    confs.forEach((c, i) => {
      html += `<div class="guide-conf-card" data-idx="${i}">
        <div class="guide-conf-title">${this.escapeHtml(c.title)}</div>
        <div class="guide-conf-preview">${this.escapeHtml(c.background.substring(0, 150))}...</div>
        <button class="guide-conf-expand" data-idx="${i}">Read More</button>
      </div>`;
    });
    html += '</div>';
    html += '<div id="guide-conf-detail" class="guide-conf-detail hidden"></div>';
    el.innerHTML = html;

    el.querySelectorAll('.guide-conf-expand').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.idx);
        this.showGuideConfDetail(confs[idx]);
      });
    });
  },

  showGuideConfDetail(conf) {
    const detail = document.getElementById('guide-conf-detail');
    if (!detail) return;
    detail.classList.remove('hidden');
    detail.innerHTML = `
      <button class="guide-back-btn" id="guide-conf-back">&larr; Back to All</button>
      <h3>${this.escapeHtml(conf.title)}</h3>
      <div class="guide-conf-section">
        <h4>Background & Overview</h4>
        <p>${this.escapeHtml(conf.background)}</p>
      </div>
      ${conf.keyIndividuals ? `<div class="guide-conf-section">
        <h4>Key Individuals & Groups</h4>
        <p>${this.escapeHtml(conf.keyIndividuals)}</p>
      </div>` : ''}
      ${conf.timeline ? `<div class="guide-conf-section">
        <h4>Timeline of Key Events</h4>
        <p>${this.escapeHtml(conf.timeline)}</p>
      </div>` : ''}
    `;
    document.querySelector('.guide-conf-grid').classList.add('hidden');
    document.getElementById('guide-conf-back')?.addEventListener('click', () => {
      detail.classList.add('hidden');
      document.querySelector('.guide-conf-grid').classList.remove('hidden');
    });
  },

  renderGuideDownloads(el) {
    el.innerHTML = `
      <div class="guide-downloads">
        <div class="guide-download-card">
          <div class="guide-dl-icon">&#x1F4D5;</div>
          <div class="guide-dl-info">
            <div class="guide-dl-title">Official Study Guide</div>
            <div class="guide-dl-desc">Complete 132-page UIL Social Studies Study Guide 2025-2026</div>
          </div>
          <a href="docs/study-guide.pdf" target="_blank" class="guide-dl-btn">Download PDF</a>
        </div>
        <div class="guide-download-card">
          <div class="guide-dl-icon">&#x1F4D6;</div>
          <div class="guide-dl-info">
            <div class="guide-dl-title">Nuclear Folly</div>
            <div class="guide-dl-desc"><em>A History of the Cuban Missile Crisis</em> by Serhii Plokhy (Primary Reading)</div>
          </div>
          <a href="docs/nuclear-folly.pdf" target="_blank" class="guide-dl-btn">Read PDF</a>
        </div>
        <div class="guide-download-card">
          <div class="guide-dl-icon">&#x1F4DD;</div>
          <div class="guide-dl-info">
            <div class="guide-dl-title">Invitational A</div>
            <div class="guide-dl-desc">Spring 2026 Invitational A Test (45 questions)</div>
          </div>
          <a href="docs/meet-a.pdf" target="_blank" class="guide-dl-btn">Download PDF</a>
        </div>
        <div class="guide-download-card">
          <div class="guide-dl-icon">&#x1F4DD;</div>
          <div class="guide-dl-info">
            <div class="guide-dl-title">Invitational B</div>
            <div class="guide-dl-desc">Spring 2026 Invitational B Test (45 questions)</div>
          </div>
          <a href="docs/meet-b.pdf" target="_blank" class="guide-dl-btn">Download PDF</a>
        </div>
        <div class="guide-download-card">
          <div class="guide-dl-icon">&#x1F4DD;</div>
          <div class="guide-dl-info">
            <div class="guide-dl-title">District Test</div>
            <div class="guide-dl-desc">Spring 2026 District Test (45 questions)</div>
          </div>
          <a href="docs/meet-d.pdf" target="_blank" class="guide-dl-btn">Download PDF</a>
        </div>
      </div>
    `;
  },

  escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
});
