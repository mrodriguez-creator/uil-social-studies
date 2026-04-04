// UIL Social Studies - Book Study Module

Object.assign(App, {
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
  }
});
