// UIL Social Studies - Timeline Module

Object.assign(App, {
  timelineInit: false,
  timelineMode: 'browse',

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
          this.showDrillPicker();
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

  showDrillPicker() {
    const container = document.getElementById('timeline-browse');
    const drillContainer = document.getElementById('timeline-drill');
    const picker = document.getElementById('drill-decade-picker');
    const active = document.getElementById('drill-active');
    container.classList.add('hidden');
    drillContainer.classList.remove('hidden');
    picker.classList.remove('hidden');
    active.classList.add('hidden');

    // Wire up "All" checkbox toggle
    const allBox = picker.querySelector('input[value="all"]');
    const decadeBoxes = picker.querySelectorAll('input:not([value="all"])');
    allBox.onchange = () => {
      if (allBox.checked) decadeBoxes.forEach(cb => cb.checked = false);
    };
    decadeBoxes.forEach(cb => {
      cb.onchange = () => {
        if (cb.checked) allBox.checked = false;
        // If none selected, re-check All
        if (![...decadeBoxes].some(c => c.checked)) allBox.checked = true;
      };
    });

    // Wire start button
    picker.querySelector('.start-drill-btn').onclick = () => this.startTimelineDrill();
  },

  getSelectedDrillDecades() {
    const picker = document.getElementById('drill-decade-picker');
    const allBox = picker.querySelector('input[value="all"]');
    if (allBox.checked) return null;
    const checked = [...picker.querySelectorAll('input:not([value="all"]):checked')];
    return checked.map(cb => parseInt(cb.value));
  },

  startTimelineDrill() {
    const picker = document.getElementById('drill-decade-picker');
    const activeArea = document.getElementById('drill-active');

    // Filter events by selected decades
    const decades = this.getSelectedDrillDecades();
    let pool = DATA.timeline;
    if (decades) {
      pool = pool.filter(e => decades.some(d => e.year >= d && e.year < d + 10));
    }

    if (pool.length < 4) {
      alert('Not enough events in the selected decade(s). Pick more decades or choose All.');
      return;
    }

    picker.classList.add('hidden');
    activeArea.classList.remove('hidden');

    // Pick up to 8 random events
    const count = Math.min(8, pool.length);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);
    const correct = [...selected].sort((a, b) => a.year - b.year);
    const display = [...selected].sort(() => Math.random() - 0.5);

    const list = activeArea.querySelector('.sortable-list');
    list.innerHTML = '';
    display.forEach(e => {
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

    const checkBtn = activeArea.querySelector('.check-order-btn');
    if (checkBtn) {
      checkBtn.onclick = () => this.checkTimelineOrder(list, correct);
    }

    const newDrillBtn = activeArea.querySelector('.new-drill-btn');
    if (newDrillBtn) {
      newDrillBtn.onclick = () => this.showDrillPicker();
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
  }
});
