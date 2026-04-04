// UIL Social Studies - Confrontations Module

Object.assign(App, {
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
  }
});
