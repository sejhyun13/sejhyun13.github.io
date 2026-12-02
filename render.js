(() => {
  const data = window.PORTFOLIO_CONTENT;
  if (!data) return;

  const esc = (str) =>
    String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  // content.js의 **강조**, `코드`, 줄바꿈(\n)을 안전하게 HTML로 변환합니다.
  const fmt = (str) => {
    const tokens = [];
    const safe = esc(str).replace(/`([^`]+)`/g, (_, code) => {
      const idx = tokens.push(`<code>${code}</code>`) - 1;
      return `\u0000${idx}\u0000`;
    });
    return safe
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, ' <br>')
      .replace(/\u0000(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
  };

  const icon = (id, cls = 'icon', attrs = '') =>
    `<svg class="${cls}"${attrs ? ' ' + attrs : ''} aria-hidden="true"><use href="#${esc(id)}" /></svg>`;

  const skillDots = (level, label) => {
    const a11y = label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"';
    return `<span class="skill-dots" data-level="${esc(level)}"${a11y}><i></i><i></i><i></i></span>`;
  };

  const mountOverviewDiagram = (rootEl, project) => {
    const diag = project.caseStudy?.diagram;
    if (!diag?.templateId) return;
    const host = rootEl.querySelector(`[data-diagram-host="${project.id}"]`);
    const tpl = document.getElementById(diag.templateId);
    if (!host || !tpl) return;
    const frag = tpl.content.cloneNode(true);
    const svg = frag.querySelector('svg');
    if (svg && diag.ariaLabel) svg.setAttribute('aria-label', diag.ariaLabel);
    if (diag.labels) {
      for (const [slot, text] of Object.entries(diag.labels)) {
        const el = frag.querySelector(`[data-slot="${slot}"]`);
        if (el) el.textContent = text;
      }
    }
    host.appendChild(frag);
  };

  // 메타 정보 동기화
  if (data.meta?.title) document.title = data.meta.title;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta && data.meta?.description) {
    descMeta.setAttribute('content', data.meta.description);
  }
  const skipLink = document.querySelector('.skip-link');
  if (skipLink && data.meta?.skipLink) skipLink.textContent = data.meta.skipLink;

  // 1. 헤더
  const renderHeader = () => {
    const h = data.header;
    return `
      <div class="wrap header-inner">
        <a class="wordmark" href="#about">${esc(h.brand)}<span class="wordmark-dot"></span></a>
        <nav aria-label="${esc(h.navLabel)}">
          ${h.nav
            .map(
              (item) =>
                `<a href="${esc(item.href)}" data-nav${item.current ? ' aria-current="location"' : ''}>${esc(item.label)}</a>`
            )
            .join('')}
        </nav>
        <a class="github-link" href="${esc(h.github.href)}" aria-label="${esc(h.github.ariaLabel)}">${icon('icon-github')}<span>${esc(h.github.label)}</span></a>
      </div>`;
  };

  // 2. 우측 섹션 인덱스 (메인 간략화에 맞춰 프로젝트 루트 항목만 표시)
  const renderSectionIndex = () => {
    const si = data.sectionIndex;
    const items = [
      ...si.staticItems,
      ...data.projects.map((p) => ({ href: `#${p.id}`, label: p.title, sub: true })),
    ];
    return items
      .map(
        (item) =>
          `<a${item.sub ? ' class="section-index-sub"' : ''} href="${esc(item.href)}"${item.current ? ' aria-current="location"' : ''}><span>${esc(item.label)}</span></a>`
      )
      .join('');
  };

  // 3. 소개 & 프로필
  const renderAbout = () => {
    const a = data.about;
    return `
      <section id="about" class="wrap about" aria-labelledby="about-title">
        <div class="intro">
          <div class="intro-copy">
            <h1 id="about-title">
              <span class="intro-greeting">${esc(a.greeting)}</span>
              <span class="intro-tagline">${esc(a.taglinePrefix)} <span>${esc(a.taglineHighlight)}</span></span>
            </h1>
            <p>${fmt(a.lead)}</p>
            <address class="intro-contacts">
              ${a.contacts
                .map(
                  (c) => `
                <a class="intro-channel" href="${esc(c.href)}">
                  ${icon(c.icon)}
                  <span><span class="intro-channel-label">${esc(c.label)}</span><strong>${esc(c.value)}</strong></span>
                </a>`
                )
                .join('')}
            </address>
            <div class="intro-actions">
              <a class="intro-link" href="#projects">${esc(a.actions.projectsCta)} ${icon('icon-arrow', 'icon arrow-down')}</a>
              <button type="button" class="intro-print" data-print-page>${icon('icon-print')}<span>${esc(a.actions.printCta)}</span></button>
            </div>
          </div>
          <figure class="portrait">
            <img src="${esc(a.portrait.src)}" alt="${esc(a.portrait.alt)}" width="${a.portrait.width}" height="${a.portrait.height}">
            <figcaption><strong>${esc(a.portrait.name)}</strong><span>${esc(a.portrait.englishName)}</span></figcaption>
          </figure>
        </div>

        <div class="profile-details">
          <div class="profile-controls" aria-label="${esc(a.profileControlsLabel)}">
            <a id="tab-education" href="#education-title" aria-controls="panel-education">${esc(a.education.tab)}</a>
            <a id="tab-credentials" href="#credentials-title" aria-controls="panel-credentials">${esc(a.credentials.tab)}</a>
            <a id="tab-awards" href="#awards-title" aria-controls="panel-awards">${esc(a.awards.tab)}</a>
          </div>
          <div class="profile-viewport">
            <section id="panel-education" aria-labelledby="tab-education">
              <h2 id="education-title">${esc(a.education.tab)}</h2>
              <div class="profile-feature profile-feature-school">
                <div class="profile-emblem"><img src="${esc(a.education.emblem.src)}" alt="" width="${a.education.emblem.width}" height="${a.education.emblem.height}"></div>
                <div><strong>${esc(a.education.school)}</strong>
                  <p>${esc(a.education.major)}</p>
                </div>
              </div>
            </section>
            <section id="panel-credentials" aria-labelledby="tab-credentials">
              <h2 id="credentials-title">${esc(a.credentials.tab)}</h2>
              <div class="profile-credentials">
                <div>
                  <h3>${esc(a.credentials.trainingTitle)}</h3>
                  <div class="profile-feature profile-feature-training">
                    <div class="profile-emblem"><img src="${esc(a.credentials.training.emblem.src)}" alt="" width="${a.credentials.training.emblem.width}" height="${a.credentials.training.emblem.height}"></div>
                    <div><strong>${esc(a.credentials.training.name)}</strong>
                      <p>${esc(a.credentials.training.period)}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3>${esc(a.credentials.certificatesTitle)}</h3>
                  <ul class="profile-certificates" role="list">
                    ${a.credentials.certificates
                      .map((cert) => `<li><strong>${esc(cert.name)}</strong><span>${esc(cert.detail)}</span></li>`)
                      .join('')}
                  </ul>
                </div>
              </div>
            </section>
            <section id="panel-awards" aria-labelledby="tab-awards">
              <h2 id="awards-title">${esc(a.awards.tab)}</h2>
              <div class="profile-award-layout">
                ${icon('icon-trophy', 'icon profile-trophy')}
                <ul class="profile-awards" role="list">
                  ${a.awards.items
                    .map((item) => `<li><span>${fmt(item.title)}</span> <strong>${esc(item.badge)}</strong></li>`)
                    .join('')}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </section>`;
  };

  // 4. 기술 스택
  const renderStack = () => {
    const s = data.stack;
    return `
      <section id="stack" class="wrap stack-section" aria-labelledby="stack-title">
        <div class="stack-header">
          <h2 id="stack-title">${esc(s.title)}</h2>
          <p class="stack-legend" aria-label="${esc(s.legendLabel)}">
            ${[3, 2, 1].map((lv) => `<span>${skillDots(lv)}${esc(s.levels[lv])}</span>`).join('')}
          </p>
        </div>
        <p class="stack-detail" data-stack-detail aria-live="polite">${esc(s.defaultTip)}</p>
        <dl class="profile-stack">
          ${s.categories
            .map(
              (cat) => `
            <div class="${esc(cat.className)}">
              <dt lang="en"><span class="stack-cat-icon" aria-hidden="true">${icon(cat.icon)}</span>${esc(cat.title)}</dt>
              <dd>
                <ul class="stack-items" role="list">
                  ${cat.items
                    .map((item) => {
                      const tip = `${item.name} · ${item.description}`;
                      const levelLabel = `숙련도 ${item.level}단계: ${s.levels[item.level]}`;
                      return `<li tabindex="0" aria-description="${esc(tip)}">${icon(item.icon, 'tech-icon', 'width="18" height="18"')}<span>${esc(item.name)}</span>${skillDots(item.level, levelLabel)}</li>`;
                    })
                    .join('')}
                </ul>
              </dd>
            </div>`
            )
            .join('')}
        </dl>
      </section>`;
  };

  // 5. AI 활용 역량
  const renderAiWorkflow = () => {
    const w = data.aiWorkflow;
    return `
      <section id="ai-workflow" class="wrap ai-workflow" aria-labelledby="ai-workflow-title">
        <div class="ai-hero">
          <div class="ai-intro">
            <h2 id="ai-workflow-title">${esc(w.title)}</h2>
            <p class="ai-lead">${fmt(w.lead)}</p>
          </div>
          <ul class="ai-tools" role="list" aria-label="${esc(w.toolsLabel)}">
            ${w.tools
              .map(
                (t) =>
                  `<li>${icon(t.icon, 'tech-icon', 'width="18" height="18"')}<span><strong>${esc(t.name)}</strong><small>${esc(t.summary)}</small></span></li>`
              )
              .join('')}
          </ul>
        </div>
        <dl class="ai-stats" aria-label="${esc(w.statsLabel)}">
          ${w.stats
            .map(
              (st) => `
            <div>
              <dt>${esc(st.label)}</dt>
              <dd><strong>${esc(st.value)}</strong><span>${esc(st.detail)}</span></dd>
            </div>`
            )
            .join('')}
        </dl>
        <div class="ai-cases">
          ${w.cases
            .map(
              (c) => `
            <article>
              <h3>${esc(c.title)}</h3>
              <p class="ai-case-tools">${esc(c.tools)}</p>
              <p>${fmt(c.body)}</p>
            </article>`
            )
            .join('')}
        </div>
        <p class="ai-principle"><strong>${esc(w.principle.label)}</strong><span>${fmt(w.principle.body)}</span></p>
      </section>`;
  };

  // 6. 프로젝트 목록
  const renderProjectIndex = () => {
    const ps = data.projectsSection;
    return `
      <section id="projects" class="wrap project-index" aria-labelledby="projects-title">
        <h2 id="projects-title">${esc(ps.title)}</h2>
        <ol class="project-list">
          ${data.projects
            .map(
              (p) => `
            <li><a href="#${esc(p.id)}"><span class="index-icon ${esc(p.indexIcon.className)}"><img src="${esc(p.indexIcon.src)}" alt="" width="${p.indexIcon.width}" height="${p.indexIcon.height}"></span><span><strong>${esc(p.title)}</strong><small>${esc(p.indexSummary)}</small></span>${icon('icon-arrow', 'icon index-arrow')}</a></li>`
            )
            .join('')}
        </ol>
      </section>`;
  };

  // 7. 메인 화면 프로젝트 섹션 (히어로 + 핵심 CTA + 핵심 성과 3지표 + 실제 서비스 화면)
  const renderProjectSummary = (p, nextProject) => {
    const ps = data.projectsSection;
    const gal = p.gallery;
    const galleryHtml = gal?.items?.length
      ? `
        <div class="wrap project-gallery project-gallery-${esc(gal.layout ?? 'desktop')}" role="region" aria-label="${esc(gal.ariaLabel ?? `${p.title} 실제 서비스 화면`)}" tabindex="0">
          ${gal.items
            .map(
              (item, idx) => `
            <figure class="project-shot${item.featured ? ' is-featured' : ''}">
              <button type="button" class="project-shot-btn" data-zoom-project="${esc(p.id)}" data-zoom-index="${idx}" aria-label="${esc(item.caption)} 크게 보기">
                <span class="project-shot-frame">
                  <img src="${esc(item.src)}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" decoding="async">
                </span>
              </button>
              <figcaption>${esc(item.caption)}</figcaption>
            </figure>`
            )
            .join('')}
        </div>`
      : '';
    return `
      <section id="${esc(p.id)}" class="project ${esc(p.id)}" aria-labelledby="${esc(p.id)}-title">
        <div class="wrap project-layout">
          <div class="project-heading">
            <img class="project-icon" src="${esc(p.heroIcon.src)}" alt="" width="${p.heroIcon.width}" height="${p.heroIcon.height}">
            <h2 id="${esc(p.id)}-title">${esc(p.title)}</h2>
            <p class="project-subtitle">${fmt(p.subtitle)}</p>
            <p class="project-period">${esc(p.period)}</p>
          </div>
          <figure class="project-art">
            <div class="art-viewport" data-model="${esc(p.art.model)}" role="img" aria-label="${esc(p.art.ariaLabel)}">
              <img class="art-fallback-img" src="${esc(p.art.fallbackSrc)}" alt="" width="${p.art.fallbackWidth}" height="${p.art.fallbackHeight}">
            </div>
            <figcaption>${esc(p.art.caption)}</figcaption>
          </figure>
          <div class="project-copy">
            <p class="project-description">${fmt(p.description)}</p>
            <p class="project-role"><strong>${esc(ps.roleLabel)}</strong> ${esc(p.role)}</p>
            <ul class="stack" aria-label="${esc(ps.stackLabel)}">
              ${p.stack.map((tech) => `<li>${esc(tech)}</li>`).join('')}
            </ul>
            ${p.award ? `<p class="project-award"><strong>${esc(ps.awardLabel)}</strong> ${esc(p.award)}</p>` : ''}
            <div class="project-hero-actions">
              <button type="button" class="project-detail-btn" data-open-project="${esc(p.id)}">
                <span>${esc(ps.detailCta)}</span>
                ${icon('icon-arrow')}
              </button>
            </div>
          </div>
        </div>
        <div class="wrap project-brief">
          <dl class="case-metrics" aria-label="${esc(p.metricsLabel)}">
            ${p.metrics
              .map(
                (m) => `
              <div>
                <dt>${esc(m.label)}</dt>
                <dd><strong>${esc(m.value)}</strong><span>${esc(m.detail)}</span></dd>
              </div>`
              )
              .join('')}
          </dl>
        </div>
        ${galleryHtml}

        ${
          nextProject
            ? `<div class="wrap project-next">
                <a href="#${esc(nextProject.id)}"><span>${esc(ps.nextLabel)}</span><strong>${esc(nextProject.title)}</strong>${icon('icon-arrow')}</a>
              </div>`
            : ''
        }
      </section>`;
  };

  // 8. 프로젝트 상세 전체 화면 뷰 (구현 내역 + 트러블슈팅 + 개별 도식)
  const renderProjectDetail = (projectId, { preserveTopbar = false } = {}) => {
    const container = document.getElementById('project-detail');
    const idx = data.projects.findIndex((item) => item.id === projectId);
    if (!container || idx < 0) return false;

    const p = data.projects[idx];
    const prevProject = data.projects[idx - 1] ?? null;
    const nextProject = data.projects[idx + 1] ?? null;
    const ps = data.projectsSection;
    const ui = ps.detailUi;
    const cs = p.caseStudy;
    const prs = ui.prsLabels;
    const renderSvg = window.renderSchematicSvg;

    const bodyInnerHtml = `
        <section id="detail-overview" class="detail-section detail-hero" aria-labelledby="detail-title">
          <div class="detail-identity">
            <img class="detail-icon" src="${esc(p.heroIcon.src)}" alt="" width="${p.heroIcon.width}" height="${p.heroIcon.height}">
            <div>
              <h2 id="detail-title">${esc(p.title)} · ${esc(cs.title)}</h2>
              <p class="case-meta">${esc(cs.meta)}</p>
            </div>
          </div>
          <p class="detail-summary">${fmt(cs.summary)}</p>
          <div class="detail-meta-strip">
            <p class="project-role"><strong>${esc(ps.roleLabel)}</strong> ${esc(p.role)}</p>
            ${p.award ? `<p class="project-award"><strong>${esc(ps.awardLabel)}</strong> ${esc(p.award)}</p>` : ''}
            <ul class="stack" aria-label="${esc(ps.stackLabel)}">
              ${p.stack.map((tech) => `<li>${esc(tech)}</li>`).join('')}
            </ul>
          </div>

          <dl class="case-metrics" aria-label="${esc(p.metricsLabel)}">
            ${p.metrics
              .map(
                (m) => `
              <div>
                <dt>${esc(m.label)}</dt>
                <dd><strong>${esc(m.value)}</strong><span>${esc(m.detail)}</span></dd>
              </div>`
              )
              .join('')}
          </dl>

          <div class="case-visuals">
            <figure class="case-figure case-figure-diagram">
              <figcaption>
                <h3>${esc(cs.diagram.title)}</h3>
              </figcaption>
              <div class="case-diagram-scroll" role="region" aria-label="${esc(cs.diagram.scrollLabel)}" tabindex="0" data-diagram-host="${esc(p.id)}"></div>
              <p class="case-caption">${fmt(cs.diagram.caption)}</p>
            </figure>
            <figure class="case-figure case-figure-charts">
              <figcaption>
                <h3>${esc(cs.charts.title)}</h3>
              </figcaption>
              <div class="case-chart-grid">
                ${cs.charts.groups
                  .map(
                    (g) => `
                  <div class="case-chart-group">
                    <p class="case-chart-heading">${esc(g.heading)}</p>
                    <ul class="case-chart" role="list">
                      ${g.bars
                        .map(
                          (b) => `
                        <li>
                          <span>${esc(b.label)}</span><strong>${esc(b.value)}</strong>
                          <div class="case-bar" aria-hidden="true"><span class="case-bar-fill" style="width: ${esc(b.width)}"></span></div>
                        </li>`
                        )
                        .join('')}
                    </ul>
                    <div class="case-chart-scale" aria-hidden="true"><span>${esc(g.scale[0])}</span><span>${esc(g.scale[1])}</span></div>
                  </div>`
                  )
                  .join('')}
              </div>
              <p class="case-caption">${fmt(cs.charts.caption)}</p>
            </figure>
          </div>
        </section>

        <section id="detail-impl" class="detail-section" aria-labelledby="detail-impl-heading">
          <div class="detail-section-head">
            <h3 id="detail-impl-heading">${esc(ui.implTitle)}</h3>
            <p>${esc(ui.implLead)}</p>
          </div>
          <div class="detail-items">
            ${cs.implementations
              .map(
                (item, i) => `
              <article class="detail-item detail-item-impl">
                <header class="detail-item-head">
                  <h4>${esc(item.title)}</h4>
                  <p class="detail-item-summary">${fmt(item.summary)}</p>
                </header>
                <figure class="detail-schematic">
                  <div class="detail-schematic-scroll" role="region" aria-label="${esc(item.title)} 구조 도식" tabindex="0">
                    ${renderSvg ? renderSvg(item.diagram, `${p.id}-impl-${i + 1}`) : ''}
                  </div>
                </figure>
                <div class="detail-item-body">
                  <ul class="detail-points">
                    ${item.points.map((pt) => `<li>${fmt(pt)}</li>`).join('')}
                  </ul>
                  <p class="detail-outcome"><strong>${esc(ui.outcomeLabel)}</strong><span>${fmt(item.outcome)}</span></p>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </section>

        <section id="detail-trouble" class="detail-section" aria-labelledby="detail-trouble-heading">
          <div class="detail-section-head">
            <h3 id="detail-trouble-heading">${esc(ui.troubleTitle)}</h3>
            <p>${esc(ui.troubleLead)}</p>
          </div>
          <div class="detail-items">
            ${cs.troubleshooting
              .map(
                (item, i) => `
              <article class="detail-item detail-item-trouble">
                <header class="detail-item-head">
                  <h4>${esc(item.title)}</h4>
                </header>
                <figure class="detail-schematic">
                  <div class="detail-schematic-scroll" role="region" aria-label="${esc(item.title)} 해결 도식" tabindex="0">
                    ${renderSvg ? renderSvg(item.diagram, `${p.id}-trouble-${i + 1}`) : ''}
                  </div>
                </figure>
                <div class="detail-prs-grid">
                  <dl class="case-prs detail-prs">
                    <dt>${esc(prs.problem)}</dt>
                    <dd>${fmt(item.problem)}</dd>
                    <dt>${esc(prs.cause)}</dt>
                    <dd>${fmt(item.cause)}</dd>
                  </dl>
                  <dl class="case-prs detail-prs">
                    <dt>${esc(prs.solution)}</dt>
                    <dd>${fmt(item.solution)}</dd>
                    <dt>${esc(prs.result)}</dt>
                    <dd>${fmt(item.result)}</dd>
                  </dl>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </section>

        <section id="detail-retro" class="detail-section" aria-labelledby="detail-retro-heading">
          <div class="detail-section-head">
            <h3 id="detail-retro-heading">${esc(ui.nav.retro)}</h3>
          </div>
          <div class="case-footer-grid detail-footer-grid">
            ${cs.footer
              .map(
                (f) => `
              <div>
                <h4>${esc(f.title)}</h4>
                <p>${fmt(f.body)}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <nav class="detail-bottom-nav" aria-label="다른 프로젝트 이동">
          <div class="detail-bottom-slot">
            ${
              prevProject
                ? `<button type="button" class="detail-nav-btn" data-switch-project="${esc(prevProject.id)}">
                    ${icon('icon-arrow', 'icon arrow-left')}
                    <span><small>${esc(ui.prevProject)}</small><strong>${esc(prevProject.title)}</strong></span>
                  </button>`
                : `<button type="button" class="detail-nav-btn" data-close-detail>
                    ${icon('icon-arrow', 'icon arrow-left')}
                    <span><small>메인으로</small><strong>${esc(ui.backLabel)}</strong></span>
                  </button>`
            }
          </div>
          <div class="detail-bottom-slot detail-bottom-right">
            ${
              nextProject
                ? `<button type="button" class="detail-nav-btn" data-switch-project="${esc(nextProject.id)}">
                    <span><small>${esc(ui.nextProject)}</small><strong>${esc(nextProject.title)}</strong></span>
                    ${icon('icon-arrow')}
                  </button>`
                : `<button type="button" class="detail-nav-btn" data-close-detail>
                    <span><small>메인으로</small><strong>${esc(ui.backLabel)}</strong></span>
                    ${icon('icon-arrow')}
                  </button>`
            }
          </div>
        </nav>`;

    const existingTopbar = preserveTopbar ? container.querySelector('.detail-topbar') : null;
    const existingBody = preserveTopbar ? container.querySelector('.detail-body') : null;

    if (existingTopbar && existingBody) {
      const wasOpenClass = container.classList.contains('is-open');
      container.className = `project-detail${wasOpenClass ? ' is-open' : ''} theme-${p.id}`;
      container.dataset.projectId = p.id;
      const jumpNav = existingTopbar.querySelector('.detail-jump-nav');
      if (jumpNav) jumpNav.setAttribute('aria-label', `${p.title} 상세 목차`);
      existingTopbar.querySelectorAll('.detail-pill').forEach((pill) => {
        if (pill.dataset.switchProject === p.id) pill.setAttribute('aria-current', 'page');
        else pill.removeAttribute('aria-current');
      });
      existingBody.innerHTML = bodyInnerHtml;
      mountOverviewDiagram(existingBody, p);
      return true;
    }

    container.className = `project-detail theme-${p.id}`;
    container.dataset.projectId = p.id;
    container.innerHTML = `
      <header class="detail-topbar">
        <div class="wrap detail-topbar-inner">
          <button type="button" class="detail-back" data-close-detail>
            ${icon('icon-arrow', 'icon arrow-left')}
            <span>${esc(ui.backLabel)}</span>
          </button>
          <nav class="detail-jump-nav" aria-label="${esc(p.title)} 상세 목차">
            <a href="#detail-overview" data-detail-jump>${esc(ui.nav.overview)}</a>
            <a href="#detail-impl" data-detail-jump>${esc(ui.nav.impl)}</a>
            <a href="#detail-trouble" data-detail-jump>${esc(ui.nav.trouble)}</a>
            <a href="#detail-retro" data-detail-jump>${esc(ui.nav.retro)}</a>
          </nav>
          <div class="detail-switcher">
            ${data.projects
              .map(
                (other) =>
                  `<button type="button" class="detail-pill" data-switch-project="${esc(other.id)}"${other.id === p.id ? ' aria-current="page"' : ''}>${esc(other.title)}</button>`
              )
              .join('')}
            <button type="button" class="detail-close-icon" data-close-detail aria-label="${esc(ui.closeLabel)}">${icon('icon-close')}</button>
          </div>
        </div>
      </header>

      <div class="wrap detail-body">${bodyInnerHtml}</div>`;

    mountOverviewDiagram(container, p);
    return true;
  };

  window.renderProjectDetail = renderProjectDetail;

  // 9. 푸터
  const renderFooter = () => {
    const f = data.footer;
    return `
      <div class="wrap footer-inner"><span>${esc(f.name)} <span class="footer-name">${esc(f.englishName)}</span></span><a href="#about">${esc(f.topLabel)} ${icon('icon-arrow', 'icon arrow-up')}</a></div>`;
  };

  // DOM 마운트
  const headerEl = document.querySelector('.site-header');
  if (headerEl) headerEl.innerHTML = renderHeader();

  const indexEl = document.querySelector('.section-index');
  if (indexEl) {
    indexEl.setAttribute('aria-label', data.sectionIndex.ariaLabel);
    indexEl.innerHTML = renderSectionIndex();
  }

  const mainEl = document.querySelector('main');
  if (mainEl) {
    mainEl.innerHTML = [
      renderAbout(),
      renderStack(),
      renderAiWorkflow(),
      renderProjectIndex(),
      ...data.projects.map((p, idx) => renderProjectSummary(p, data.projects[idx + 1] ?? null)),
    ].join('');
  }

  const footerEl = document.querySelector('.site-footer');
  if (footerEl) footerEl.innerHTML = renderFooter();
})();
