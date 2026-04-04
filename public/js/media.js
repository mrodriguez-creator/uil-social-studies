// UIL Social Studies - Watch & Listen (Media) Module

Object.assign(App, {
  mediaInit: false,
  mediaFilter: 'all',

  initMedia() {
    this.mediaInit = true;
    this.bindMediaControls();
    this.renderMedia();
  },

  bindMediaControls() {
    document.querySelectorAll('#media .media-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#media .media-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.mediaFilter = btn.dataset.filter;
        this.renderMedia();
      });
    });
  },

  renderMedia() {
    const container = document.getElementById('media-content');
    if (!container) return;

    container.innerHTML = '';

    DATA.media.forEach(cat => {
      // Filter resources based on current filter
      const filtered = cat.resources.filter(r => {
        if (this.mediaFilter === 'all') return true;
        if (this.mediaFilter === 'videos') return r.type === 'video';
        if (this.mediaFilter === 'external') return r.type === 'external';
        return true;
      });

      if (filtered.length === 0) return;

      const section = document.createElement('div');
      section.className = 'media-category';
      section.innerHTML = `
        <div class="media-category-header">
          <h3>${cat.category}</h3>
          <p>${cat.description}</p>
        </div>
        <div class="media-grid"></div>
      `;

      const grid = section.querySelector('.media-grid');
      filtered.forEach((r, i) => {
        grid.appendChild(this.renderMediaCard(r, cat.category, i));
      });

      container.appendChild(section);
    });
  },

  renderMediaCard(resource, category, idx) {
    const card = document.createElement('div');
    card.className = 'media-card';

    const isVideo = resource.type === 'video';
    const typeLabel = isVideo ? 'Video' : 'External';
    const typeClass = isVideo ? 'media-type-video' : 'media-type-external';
    const cardId = `media-embed-${category.replace(/\s+/g, '-')}-${idx}`;

    card.innerHTML = `
      <div class="media-card-header">
        <span class="media-type-badge ${typeClass}">${typeLabel}</span>
        ${resource.duration ? `<span class="media-duration">${resource.duration}</span>` : ''}
      </div>
      <div class="media-card-title">${resource.title}</div>
      <div class="media-card-source">${resource.source}</div>
      <div class="media-card-desc">${resource.description}</div>
      <div class="media-card-actions">
        ${isVideo
          ? `<button class="media-watch-btn" data-embed-id="${cardId}" data-url="${resource.embedUrl}">Watch Inline</button>`
          : `<a class="media-link-btn" href="${resource.url}" target="_blank" rel="noopener noreferrer">Open Resource &rarr;</a>`
        }
      </div>
      <div class="media-embed-container hidden" id="${cardId}"></div>
    `;

    // Bind watch inline button
    if (isVideo) {
      const watchBtn = card.querySelector('.media-watch-btn');
      watchBtn.addEventListener('click', () => this.toggleVideoEmbed(watchBtn, resource.embedUrl, cardId));
    }

    return card;
  },

  toggleVideoEmbed(btn, embedUrl, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (container.classList.contains('hidden')) {
      // Load iframe
      container.classList.remove('hidden');
      container.innerHTML = `
        <div class="media-video-wrapper">
          <iframe
            src="${embedUrl}?rel=0"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
      btn.textContent = 'Close Video';
      btn.classList.add('active');
    } else {
      // Remove iframe
      container.classList.add('hidden');
      container.innerHTML = '';
      btn.textContent = 'Watch Inline';
      btn.classList.remove('active');
    }
  }
});
