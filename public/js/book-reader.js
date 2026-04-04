// UIL Social Studies - Book Reader with Audio (TTS)
// Uses browser Speech Synthesis with natural-sounding neural voices

Object.assign(App, {
  readerInit: false,
  readerState: {
    chapter: 0,
    chunk: 0,
    playing: false,
    rate: 1.0,
    voice: null,
    voices: [],
    utterance: null
  },

  initBookReader() {
    this.readerInit = true;
    this.loadVoices();
    this.renderBookReader();
  },

  loadVoices() {
    const synth = window.speechSynthesis;
    const loadFn = () => {
      const all = synth.getVoices();
      // Prefer natural-sounding voices (neural/online voices)
      // Priority: Microsoft Online Natural > Google > other high-quality
      const preferred = [
        'Microsoft Aria Online', 'Microsoft Guy Online', 'Microsoft Jenny',
        'Microsoft Ana Online', 'Microsoft Andrew Online', 'Microsoft Emma Online',
        'Microsoft Brian Online', 'Microsoft Christopher Online',
        'Google US English', 'Google UK English Female', 'Google UK English Male',
        'Samantha', 'Alex', 'Daniel'
      ];

      // Sort: preferred voices first, then English voices, then rest
      this.readerState.voices = all.filter(v => v.lang.startsWith('en'));
      this.readerState.voices.sort((a, b) => {
        const aIdx = preferred.findIndex(p => a.name.includes(p));
        const bIdx = preferred.findIndex(p => b.name.includes(p));
        const aPri = aIdx >= 0 ? aIdx : 100;
        const bPri = bIdx >= 0 ? bIdx : 100;
        return aPri - bPri;
      });

      // Auto-select best voice
      if (this.readerState.voices.length > 0 && !this.readerState.voice) {
        this.readerState.voice = this.readerState.voices[0];
      }

      // Update voice dropdown if it exists
      this.updateVoiceDropdown();
    };

    if (synth.getVoices().length) {
      loadFn();
    }
    synth.onvoiceschanged = loadFn;
  },

  updateVoiceDropdown() {
    const select = document.getElementById('reader-voice');
    if (!select) return;
    select.innerHTML = '';
    this.readerState.voices.forEach((v, i) => {
      const opt = document.createElement('option');
      opt.value = i;
      const isNeural = v.name.includes('Online') || v.name.includes('Neural') || v.name.includes('Google');
      opt.textContent = `${v.name}${isNeural ? ' (Natural)' : ''}`;
      if (v === this.readerState.voice) opt.selected = true;
      select.appendChild(opt);
    });
  },

  renderBookReader() {
    const container = document.getElementById('book-reader-content');
    if (!container) return;

    // Chapter list
    let chapList = '';
    BOOK_CHAPTERS.forEach((ch, i) => {
      const mins = Math.ceil(ch.wordCount / 150); // ~150 wpm reading speed
      chapList += `<div class="reader-chapter-item ${i === 0 ? 'active' : ''}" data-ch="${i}">
        <div class="reader-ch-num">${ch.num > 0 ? ch.num : ''}</div>
        <div class="reader-ch-info">
          <div class="reader-ch-title">${ch.title}</div>
          <div class="reader-ch-meta">~${ch.wordCount.toLocaleString()} words &bull; ~${mins} min listen</div>
        </div>
        <button class="reader-play-ch" data-ch="${i}" title="Play chapter">&#x25B6;</button>
      </div>`;
    });

    container.innerHTML = `
      <div class="reader-layout">
        <div class="reader-sidebar">
          <div class="reader-sidebar-title">Chapters</div>
          <div class="reader-chapter-list">${chapList}</div>
        </div>
        <div class="reader-main">
          <div class="reader-controls">
            <div class="reader-now-playing">
              <div class="reader-current-ch" id="reader-current-ch">Select a chapter to begin</div>
              <div class="reader-progress-text" id="reader-progress-text"></div>
            </div>
            <div class="reader-buttons">
              <button class="reader-btn" id="reader-prev" title="Previous chunk">&#x23EE;</button>
              <button class="reader-btn reader-play-btn" id="reader-play" title="Play/Pause">&#x25B6;</button>
              <button class="reader-btn" id="reader-next" title="Next chunk">&#x23ED;</button>
              <button class="reader-btn" id="reader-stop" title="Stop">&#x23F9;</button>
            </div>
            <div class="reader-settings">
              <div class="reader-setting">
                <label>Voice</label>
                <select id="reader-voice" class="reader-select"></select>
              </div>
              <div class="reader-setting">
                <label>Speed</label>
                <div class="reader-speed-btns">
                  <button class="reader-speed-btn" data-rate="0.75">0.75x</button>
                  <button class="reader-speed-btn active" data-rate="1">1x</button>
                  <button class="reader-speed-btn" data-rate="1.25">1.25x</button>
                  <button class="reader-speed-btn" data-rate="1.5">1.5x</button>
                </div>
              </div>
            </div>
          </div>
          <div class="reader-progress-bar" id="reader-progress-bar">
            <div class="reader-progress-fill" id="reader-progress-fill"></div>
          </div>
          <div class="reader-text-display" id="reader-text-display">
            <div class="reader-placeholder">Choose a chapter from the sidebar, then press play to listen.<br><br>The reader uses your browser's best available voice. For the most natural sound, use <strong>Microsoft Edge</strong> or <strong>Google Chrome</strong> which include neural voices that sound like real narrators.</div>
          </div>
        </div>
      </div>
      <div class="reader-download-row">
        <a href="docs/nuclear-folly.pdf" target="_blank" class="guide-dl-btn">&#x1F4D6; Read PDF</a>
      </div>
    `;

    this.updateVoiceDropdown();
    this.bindReaderEvents(container);
  },

  bindReaderEvents(container) {
    // Chapter selection
    container.querySelectorAll('.reader-chapter-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('.reader-play-ch')) return;
        this.selectChapter(parseInt(item.dataset.ch));
      });
    });

    // Chapter play buttons
    container.querySelectorAll('.reader-play-ch').forEach(btn => {
      btn.addEventListener('click', () => {
        this.selectChapter(parseInt(btn.dataset.ch));
        this.playReader();
      });
    });

    // Main controls
    document.getElementById('reader-play')?.addEventListener('click', () => {
      if (this.readerState.playing) {
        this.pauseReader();
      } else {
        this.playReader();
      }
    });
    document.getElementById('reader-stop')?.addEventListener('click', () => this.stopReader());
    document.getElementById('reader-prev')?.addEventListener('click', () => this.prevChunk());
    document.getElementById('reader-next')?.addEventListener('click', () => this.nextChunk());

    // Voice selector
    document.getElementById('reader-voice')?.addEventListener('change', (e) => {
      const idx = parseInt(e.target.value);
      this.readerState.voice = this.readerState.voices[idx];
      if (this.readerState.playing) {
        this.stopReader();
        this.playReader();
      }
    });

    // Speed buttons
    container.querySelectorAll('.reader-speed-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.reader-speed-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.readerState.rate = parseFloat(btn.dataset.rate);
        if (this.readerState.playing) {
          this.stopReader();
          this.playReader();
        }
      });
    });
  },

  selectChapter(idx) {
    this.stopReader();
    this.readerState.chapter = idx;
    this.readerState.chunk = 0;

    // Update sidebar
    document.querySelectorAll('.reader-chapter-item').forEach(el => el.classList.remove('active'));
    const activeItem = document.querySelector(`.reader-chapter-item[data-ch="${idx}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
      activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    const ch = BOOK_CHAPTERS[idx];
    document.getElementById('reader-current-ch').textContent = ch.label;
    this.updateReaderText();
    this.updateReaderProgress();
  },

  updateReaderText() {
    const display = document.getElementById('reader-text-display');
    if (!display) return;
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch) return;

    const currentChunk = this.readerState.chunk;
    let html = '';
    ch.chunks.forEach((chunk, i) => {
      const isCurrent = i === currentChunk;
      html += `<p class="reader-chunk ${isCurrent ? 'reader-chunk-active' : ''}" data-chunk="${i}">${this.escapeHtml(chunk)}</p>`;
    });
    display.innerHTML = html;

    // Scroll active chunk into view
    const activeChunk = display.querySelector('.reader-chunk-active');
    if (activeChunk) {
      activeChunk.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  },

  updateReaderProgress() {
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch) return;
    const pct = ch.chunks.length > 0 ? ((this.readerState.chunk) / ch.chunks.length) * 100 : 0;
    const fill = document.getElementById('reader-progress-fill');
    if (fill) fill.style.width = pct + '%';
    const text = document.getElementById('reader-progress-text');
    if (text) text.textContent = `${this.readerState.chunk + 1} / ${ch.chunks.length} passages`;
  },

  playReader() {
    const synth = window.speechSynthesis;
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch || this.readerState.chunk >= ch.chunks.length) return;

    // If paused, resume
    if (synth.paused) {
      synth.resume();
      this.readerState.playing = true;
      this.updatePlayButton();
      return;
    }

    this.readerState.playing = true;
    this.updatePlayButton();
    this.speakCurrentChunk();
  },

  speakCurrentChunk() {
    const synth = window.speechSynthesis;
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch || this.readerState.chunk >= ch.chunks.length) {
      // Chapter done - auto-advance to next chapter
      if (this.readerState.chapter < BOOK_CHAPTERS.length - 1) {
        this.selectChapter(this.readerState.chapter + 1);
        this.playReader();
      } else {
        this.stopReader();
      }
      return;
    }

    synth.cancel(); // Clear queue
    const text = ch.chunks[this.readerState.chunk];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = this.readerState.voice;
    utterance.rate = this.readerState.rate;
    utterance.pitch = 1.0;

    this.updateReaderText();
    this.updateReaderProgress();

    utterance.onend = () => {
      if (!this.readerState.playing) return;
      this.readerState.chunk++;
      this.speakCurrentChunk();
    };

    utterance.onerror = (e) => {
      if (e.error === 'canceled') return;
      console.warn('Speech error:', e.error);
      // Try to continue
      if (this.readerState.playing) {
        this.readerState.chunk++;
        this.speakCurrentChunk();
      }
    };

    // Chrome bug workaround: long utterances get cut off ~15s
    // Keep synth alive with a timer
    this._keepAliveTimer = setInterval(() => {
      if (synth.speaking && !synth.paused) {
        synth.pause();
        synth.resume();
      }
    }, 10000);

    this.readerState.utterance = utterance;
    synth.speak(utterance);
  },

  pauseReader() {
    window.speechSynthesis.pause();
    this.readerState.playing = false;
    this.updatePlayButton();
    if (this._keepAliveTimer) clearInterval(this._keepAliveTimer);
  },

  stopReader() {
    window.speechSynthesis.cancel();
    this.readerState.playing = false;
    this.updatePlayButton();
    if (this._keepAliveTimer) clearInterval(this._keepAliveTimer);
  },

  prevChunk() {
    if (this.readerState.chunk > 0) {
      this.readerState.chunk--;
      if (this.readerState.playing) {
        this.stopReader();
        this.readerState.playing = true;
        this.updatePlayButton();
        this.speakCurrentChunk();
      } else {
        this.updateReaderText();
        this.updateReaderProgress();
      }
    }
  },

  nextChunk() {
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (ch && this.readerState.chunk < ch.chunks.length - 1) {
      this.readerState.chunk++;
      if (this.readerState.playing) {
        this.stopReader();
        this.readerState.playing = true;
        this.updatePlayButton();
        this.speakCurrentChunk();
      } else {
        this.updateReaderText();
        this.updateReaderProgress();
      }
    }
  },

  updatePlayButton() {
    const btn = document.getElementById('reader-play');
    if (btn) {
      btn.innerHTML = this.readerState.playing ? '&#x23F8;' : '&#x25B6;';
      btn.title = this.readerState.playing ? 'Pause' : 'Play';
    }
  }
});
