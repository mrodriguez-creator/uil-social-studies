// UIL Social Studies - Flashcards Module

Object.assign(App, {
  flashcardsInit: false,
  flashDeck: [],
  flashIndex: 0,
  flashMode: 'all',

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
  }
});
