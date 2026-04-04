// UIL Social Studies - Book Reader with Server-Side Neural TTS
// Uses Microsoft Edge Neural voices via serverless API for natural-sounding narration

Object.assign(App, {
  readerInit: false,
  readerState: {
    chapter: 0,
    chunk: 0,
    playing: false,
    rate: 1.0,
    voice: 'aria',
    audio: null,
    audioCache: {},
    preloadQueue: null,
    loading: false,
    generation: 0,
    wakeLock: null
  },

  VOICE_OPTIONS: [
    { key: 'aria', name: 'Aria (Female)', desc: 'Warm, expressive narrator' },
    { key: 'jenny', name: 'Jenny (Female)', desc: 'Clear, professional' },
    { key: 'emma', name: 'Emma (Female)', desc: 'Friendly, conversational' },
    { key: 'michelle', name: 'Michelle (Female)', desc: 'Calm, steady' },
    { key: 'ana', name: 'Ana (Female)', desc: 'Young, bright' },
    { key: 'guy', name: 'Guy (Male)', desc: 'Deep, authoritative' },
    { key: 'andrew', name: 'Andrew (Male)', desc: 'Warm, engaging' },
    { key: 'brian', name: 'Brian (Male)', desc: 'Natural, conversational' },
    { key: 'christopher', name: 'Christopher (Male)', desc: 'Professional, clear' },
    { key: 'eric', name: 'Eric (Male)', desc: 'Calm, measured' },
    { key: 'roger', name: 'Roger (Male)', desc: 'Mature, distinguished' },
    { key: 'steffan', name: 'Steffan (Male)', desc: 'Friendly, upbeat' },
  ],

  initBookReader() {
    this.readerInit = true;
    this.renderBookReader();
    // Auto-resume audio when user returns to the page after screen-off
    document.addEventListener('visibilitychange', () => this.handleVisibilityChange());
  },

  renderBookReader() {
    const container = document.getElementById('book-reader-content');
    if (!container) return;

    // Chapter list
    let chapList = '';
    BOOK_CHAPTERS.forEach((ch, i) => {
      const mins = Math.ceil(ch.wordCount / 150);
      chapList += `<div class="reader-chapter-item ${i === 0 ? 'active' : ''}" data-ch="${i}">
        <div class="reader-ch-num">${ch.num > 0 ? ch.num : ''}</div>
        <div class="reader-ch-info">
          <div class="reader-ch-title">${ch.title}</div>
          <div class="reader-ch-meta">~${ch.wordCount.toLocaleString()} words &bull; ~${mins} min listen</div>
        </div>
        <button class="reader-play-ch" data-ch="${i}" title="Play chapter">&#x25B6;</button>
      </div>`;
    });

    // Voice options
    let voiceOpts = '';
    this.VOICE_OPTIONS.forEach(v => {
      voiceOpts += `<option value="${v.key}" ${v.key === this.readerState.voice ? 'selected' : ''}>${v.name} — ${v.desc}</option>`;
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
              <button class="reader-btn" id="reader-prev" title="Previous passage">&#x23EE;</button>
              <button class="reader-btn reader-play-btn" id="reader-play" title="Play/Pause">&#x25B6;</button>
              <button class="reader-btn" id="reader-next" title="Next passage">&#x23ED;</button>
              <button class="reader-btn" id="reader-stop" title="Stop">&#x23F9;</button>
            </div>
            <div class="reader-settings">
              <div class="reader-setting">
                <label>Voice</label>
                <select id="reader-voice" class="reader-select">${voiceOpts}</select>
              </div>
              <div class="reader-setting">
                <label>Speed</label>
                <div class="reader-speed-btns">
                  <button class="reader-speed-btn" data-rate="0.8">0.8x</button>
                  <button class="reader-speed-btn active" data-rate="1">1x</button>
                  <button class="reader-speed-btn" data-rate="1.2">1.2x</button>
                  <button class="reader-speed-btn" data-rate="1.5">1.5x</button>
                </div>
              </div>
            </div>
          </div>
          <div class="reader-progress-bar" id="reader-progress-bar">
            <div class="reader-progress-fill" id="reader-progress-fill"></div>
          </div>
          <div id="reader-loading" class="reader-loading hidden">
            <div class="reader-loading-spinner"></div>
            <span>Generating natural speech...</span>
          </div>
          <div class="reader-text-display" id="reader-text-display">
            <div class="reader-placeholder">Choose a chapter from the sidebar, then press play to listen.<br><br>This reader uses <strong>Microsoft Neural voices</strong> — the same technology behind Edge's Read Aloud feature. Voices sound natural and expressive, like a real narrator reading to you.</div>
          </div>
        </div>
      </div>
      <div class="reader-download-row">
        <a href="docs/nuclear-folly.pdf" target="_blank" class="guide-dl-btn">&#x1F4D6; Read PDF</a>
      </div>
    `;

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
      this.readerState.voice = e.target.value;
      // Clear cache since voice changed
      this.readerState.audioCache = {};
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
        // Update current audio playback rate if playing
        if (this.readerState.audio) {
          this.readerState.audio.playbackRate = this.readerState.rate;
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

  // Fix all-caps words so TTS reads them naturally instead of spelling them out
  normalizeTTSText(text) {
    // Known acronyms that should stay uppercase
    const acronyms = new Set([
      'US','CIA','FBI','KGB','NATO','USA','USSR','SAC','SAM','JFK','ABC','CNN',
      'DEFCON','IRBM','MRBM','MIG','FKR','SOSUS','TASS','GDR','FRG','OAS',
      'CPSU','MBA','MIRV','AWOL','TNT','PGM','RDP','VFP','III','VII','INC','LTD'
    ]);
    return text.replace(/\b[A-Z]{2,}\b/g, (word) => {
      if (acronyms.has(word)) return word;
      // Convert to title case: "PREFACE" -> "Preface", "THE" -> "The"
      return word.charAt(0) + word.slice(1).toLowerCase();
    });
  },

  // Strip symbols that TTS reads aloud as "slash", "asterisk", etc.
  cleanTTSSymbols(text) {
    // Remove non-punctuation symbols (keep . , ; : ? ! ' " - — – … )
    return text.replace(/[\/\*\#\@\^\~\|\\\[\]\{\}\<\>\=\+\_\`\$\%\&]/g, ' ')
               .replace(/ {2,}/g, ' ');
  },

  async fetchTTSAudio(text) {
    // Normalize caps and strip symbols before TTS
    text = this.normalizeTTSText(text);
    text = this.cleanTTSSymbols(text);

    // Check cache first
    const cacheKey = `${this.readerState.voice}:${text.substring(0, 50)}:${text.length}`;
    if (this.readerState.audioCache[cacheKey]) {
      return this.readerState.audioCache[cacheKey];
    }

    const ratePercent = Math.round((this.readerState.rate - 1) * 100);
    let url;

    // Try server-side API first, fall back to client-side WebSocket
    try {
      url = await this.fetchTTSFromServer(text, ratePercent);
    } catch (serverErr) {
      console.warn('Server TTS failed, trying client-side:', serverErr.message);
      url = await EdgeTTS.synthesize(text, this.readerState.voice, ratePercent, 0);
    }

    // Cache it (limit cache size)
    const keys = Object.keys(this.readerState.audioCache);
    if (keys.length > 20) {
      const oldest = keys[0];
      URL.revokeObjectURL(this.readerState.audioCache[oldest]);
      delete this.readerState.audioCache[oldest];
    }
    this.readerState.audioCache[cacheKey] = url;

    return url;
  },

  async fetchTTSFromServer(text, rate) {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: text,
        voice: this.readerState.voice,
        rate: rate,
        pitch: 0
      })
    });
    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: 'TTS failed' }));
      throw new Error(err.detail || err.error || 'Server TTS failed');
    }
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  },

  showLoading(show) {
    const el = document.getElementById('reader-loading');
    if (el) el.classList.toggle('hidden', !show);
  },

  // Request a screen wake lock to prevent phone from sleeping during playback
  async requestWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        this.readerState.wakeLock = await navigator.wakeLock.request('screen');
        this.readerState.wakeLock.addEventListener('release', () => {
          this.readerState.wakeLock = null;
        });
      }
    } catch (e) {
      // Wake lock can fail (e.g. low battery) — not critical
      console.warn('Wake lock failed:', e.message);
    }
  },

  releaseWakeLock() {
    if (this.readerState.wakeLock) {
      this.readerState.wakeLock.release().catch(() => {});
      this.readerState.wakeLock = null;
    }
  },

  // Re-acquire wake lock and resume audio when user returns to the tab/screen
  handleVisibilityChange() {
    if (document.visibilityState === 'visible' && this.readerState.playing) {
      // Re-acquire wake lock (released when page went hidden)
      this.requestWakeLock();
      // Resume audio if it was paused by the OS
      if (this.readerState.audio && this.readerState.audio.paused && !this.readerState.audio.ended) {
        this.readerState.audio.play().catch(() => {});
      }
    }
  },

  async playReader() {
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch || this.readerState.chunk >= ch.chunks.length) return;

    // Keep screen awake during playback
    this.requestWakeLock();

    // If we have a paused audio, resume it
    if (this.readerState.audio && this.readerState.audio.paused && !this.readerState.audio.ended) {
      this.readerState.audio.play();
      this.readerState.playing = true;
      this.updatePlayButton();
      return;
    }

    this.readerState.playing = true;
    this.updatePlayButton();
    this.speakCurrentChunk();
  },

  async speakCurrentChunk() {
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch || this.readerState.chunk >= ch.chunks.length) {
      // Chapter done — auto-advance
      if (this.readerState.chapter < BOOK_CHAPTERS.length - 1) {
        this.selectChapter(this.readerState.chapter + 1);
        this.playReader();
      } else {
        this.stopReader();
      }
      return;
    }

    if (!this.readerState.playing) return;

    // Bump generation so any prior in-flight request won't play
    const gen = ++this.readerState.generation;

    this.updateReaderText();
    this.updateReaderProgress();

    const text = ch.chunks[this.readerState.chunk];

    try {
      this.showLoading(true);
      this.readerState.loading = true;

      // Preload next chunk in parallel
      this.preloadNext();

      const audioUrl = await this.fetchTTSAudio(text);

      // If user skipped/stopped while we were fetching, discard this result
      if (gen !== this.readerState.generation) return;

      this.showLoading(false);
      this.readerState.loading = false;

      const audio = new Audio(audioUrl);
      audio.playbackRate = this.readerState.rate;

      // Stop any audio that snuck in
      if (this.readerState.audio) {
        this.readerState.audio.pause();
        this.readerState.audio = null;
      }
      this.readerState.audio = audio;

      audio.onended = () => {
        if (gen !== this.readerState.generation) return;
        if (!this.readerState.playing) return;
        this.readerState.chunk++;
        this.speakCurrentChunk();
      };

      audio.onerror = (e) => {
        console.warn('Audio playback error:', e);
        if (gen !== this.readerState.generation) return;
        if (this.readerState.playing) {
          this.readerState.chunk++;
          this.speakCurrentChunk();
        }
      };

      audio.play();
    } catch (err) {
      if (gen !== this.readerState.generation) return;
      console.error('TTS error:', err);
      this.showLoading(false);
      this.readerState.loading = false;

      // Show error to user
      const display = document.getElementById('reader-text-display');
      if (display) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'reader-error';
        errorDiv.textContent = `Audio generation failed: ${err.message}. Retrying in 3s...`;
        display.prepend(errorDiv);
        setTimeout(() => {
          errorDiv.remove();
          if (gen === this.readerState.generation && this.readerState.playing) this.speakCurrentChunk();
        }, 3000);
      }
    }
  },

  preloadNext() {
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (!ch) return;
    const nextIdx = this.readerState.chunk + 1;
    if (nextIdx < ch.chunks.length) {
      // Fire and forget — preload into cache
      this.fetchTTSAudio(ch.chunks[nextIdx]).catch(() => {});
    }
  },

  pauseReader() {
    if (this.readerState.audio) {
      this.readerState.audio.pause();
    }
    this.readerState.playing = false;
    this.updatePlayButton();
    this.releaseWakeLock();
  },

  stopReader() {
    if (this.readerState.audio) {
      this.readerState.audio.pause();
      this.readerState.audio.currentTime = 0;
      this.readerState.audio = null;
    }
    this.readerState.playing = false;
    this.readerState.loading = false;
    this.showLoading(false);
    this.updatePlayButton();
    this.releaseWakeLock();
  },

  prevChunk() {
    if (this.readerState.chunk > 0) {
      const wasPlaying = this.readerState.playing;
      this.stopReader();
      this.readerState.chunk--;
      if (wasPlaying) {
        this.playReader();
      } else {
        this.updateReaderText();
        this.updateReaderProgress();
      }
    }
  },

  nextChunk() {
    const ch = BOOK_CHAPTERS[this.readerState.chapter];
    if (ch && this.readerState.chunk < ch.chunks.length - 1) {
      const wasPlaying = this.readerState.playing;
      this.stopReader();
      this.readerState.chunk++;
      if (wasPlaying) {
        this.playReader();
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
