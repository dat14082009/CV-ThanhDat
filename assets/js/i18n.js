/**
 * ============================================================
 * LOCALIZATION (i18n) CONTROLLER
 * Compliance: Rule 4 (Resource-driven text, VI default, EN option)
 * ============================================================
 */

export class I18nManager {
  constructor() {
    this.currentLang = 'vi';
    this.data = {
      vi: null,
      en: null
    };
  }

  async init() {
    try {
      const [resVi, resEn] = await Promise.all([
        fetch('assets/data/vi.json'),
        fetch('assets/data/en.json')
      ]);

      this.data.vi = await resVi.json();
      this.data.en = await resEn.json();

      this.applyLanguage(this.currentLang);
      this.bindEvents();
    } catch (err) {
      console.error('[i18n] Failed to load language resource files:', err);
    }
  }

  getNestedValue(obj, keyPath) {
    return keyPath.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  applyLanguage(lang) {
    this.currentLang = lang;
    const strings = this.data[lang];
    if (!strings) return;

    // Update document title and lang attribute
    document.documentElement.lang = lang;
    if (strings.meta && strings.meta.title) {
      document.title = strings.meta.title;
    }

    // Update text content for data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = this.getNestedValue(strings, key);
      if (val !== undefined && val !== null) {
        el.textContent = val;
      }
    });

    // Update element attributes for data-i18n-attr elements (e.g. content:meta.description)
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const attrSpec = el.getAttribute('data-i18n-attr');
      const [attrName, key] = attrSpec.split(':');
      const val = this.getNestedValue(strings, key);
      if (val !== undefined && val !== null) {
        el.setAttribute(attrName, val);
      }
    });

    // Render Dynamic Skills Matrix
    this.renderSkills(strings.skills);

    // Render Dynamic Projects Showcase
    this.renderProjects(strings.projects);

    // Update Toggle Button Label
    const toggleBtn = document.getElementById('lang-toggle-btn');
    if (toggleBtn) {
      const indicator = toggleBtn.querySelector('.lang-indicator');
      if (indicator) {
        indicator.textContent = lang === 'vi' ? 'EN' : 'VI';
      }
    }
  }

  renderSkills(skillsData) {
    const container = document.getElementById('skills-container');
    if (!container || !skillsData || !skillsData.categories) return;

    container.innerHTML = skillsData.categories.map((cat) => `
      <div class="skill-category-card">
        <h3 class="skill-card-title">${this.escapeHtml(cat.title)}</h3>
        <p class="skill-card-desc">${this.escapeHtml(cat.description)}</p>
        <div class="tag-cloud">
          ${cat.tags.map((tag) => `<span class="pill-tag">${this.escapeHtml(tag)}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  renderProjects(projectsData) {
    const container = document.getElementById('projects-container');
    if (!container || !projectsData || !projectsData.items) return;

    container.innerHTML = projectsData.items.map((proj) => `
      <article class="project-card">
        <div class="project-top-row">
          <div>
            <div class="project-index">[ PROJ // ${this.escapeHtml(proj.index)} ]</div>
            <h3 class="project-title">${this.escapeHtml(proj.title)}</h3>
            <p class="project-subtitle">${this.escapeHtml(proj.subtitle)}</p>
          </div>
          ${proj.repoUrl ? `
            <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary magnetic-target" style="padding: 8px 16px;">
              <span>${this.escapeHtml(proj.repoLabel || 'GitHub')}</span>
              <span class="arrow-icon">&#x2197;</span>
            </a>
          ` : ''}
          ${proj.domain ? `
            <div class="pill-tag" style="background: var(--accent-subtle); color: var(--accent-primary); border-color: var(--accent-primary);">
              ${this.escapeHtml(proj.domain)}
            </div>
          ` : ''}
        </div>

        <div class="project-role-badge">${this.escapeHtml(proj.role)}</div>

        <ul class="project-bullets">
          ${proj.achievements.map((item) => `
            <li class="project-bullet-item">${this.escapeHtml(item)}</li>
          `).join('')}
        </ul>

        <div class="project-footer-row">
          <div class="tag-cloud">
            ${proj.stack.map((tech) => `<span class="pill-tag">${this.escapeHtml(tech)}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  toggleLanguage() {
    const nextLang = this.currentLang === 'vi' ? 'en' : 'vi';
    this.applyLanguage(nextLang);
  }

  bindEvents() {
    const toggleBtn = document.getElementById('lang-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.toggleLanguage());
    }
  }
}

// ------------------------------------------------------------
// Owner: Võ Thanh Đạt
// Author: Claude (Anthropic)
// ------------------------------------------------------------
