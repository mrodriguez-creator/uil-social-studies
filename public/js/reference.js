// UIL Social Studies - Reference / Study Guide Module

Object.assign(App, {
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
});
