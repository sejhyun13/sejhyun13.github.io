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

  // content.js에서 작성한 **강조**, `코드`, 줄바꿈(\n)을 안전하게 HTML로 변환합니다.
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

  // 2. 우측 섹션 인덱스
  const renderSectionIndex = () => {
    const si = data.sectionIndex;
    const items = [
      ...si.staticItems,
      ...data.projects.flatMap((p) => [
        { href: `#${p.id}`, label: p.title },
        { href: `#${p.id}-notes`, label: `${p.title} ${si.projectNotesSuffix}`, sub: true },
      ]),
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

  // 7. 개별 프로젝트 섹션
  const renderProject = (p, nextProject) => {
    const ps = data.projectsSection;
    const cs = p.caseStudy;
    const prs = ps.prsLabels;
    return `
      <section id="${esc(p.id)}" class="project ${esc(p.id)}" aria-labelledby="${esc(p.id)}-title">
        <div class="wrap project-layout">
          <div class="project-heading">
            <img class="project-icon" src="${esc(p.heroIcon.src)}" alt="" width="${p.heroIcon.width}" height="${p.heroIcon.height}">
            <h2 id="${esc(p.id)}-title">${esc(p.title)}</h2>
            <p class="project-subtitle">${fmt(p.subtitle)}</p>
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
          </div>
        </div>
        <div id="${esc(p.id)}-notes" class="wrap project-notes">
          <header class="case-header">
            <h3>${esc(cs.title)}</h3>
            <p class="case-meta">${esc(cs.meta)}</p>
            <p>${fmt(cs.summary)}</p>
          </header>
          <dl class="case-metrics" aria-label="${esc(cs.metricsLabel)}">
            ${cs.metrics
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
            <figure class="case-figure">
              <figcaption>
                <h4>${esc(cs.diagram.title)}</h4>
              </figcaption>
              <div class="case-diagram-scroll" role="region" aria-label="${esc(cs.diagram.scrollLabel)}" tabindex="0" data-diagram-host="${esc(p.id)}"></div>
              <p class="case-caption">${fmt(cs.diagram.caption)}</p>
            </figure>
            <figure class="case-figure">
              <figcaption>
                <h4>${esc(cs.charts.title)}</h4>
              </figcaption>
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
              <p class="case-caption">${fmt(cs.charts.caption)}</p>
            </figure>
          </div>
          <div class="notes-copy">
            ${cs.stories
              .map(
                (st) => `
              <div>
                <h4>${esc(st.title)}</h4>
                <dl class="case-prs">
                  <dt>${esc(prs.problem)}</dt>
                  <dd>${fmt(st.problem)}</dd>
                  <dt>${esc(prs.solution)}</dt>
                  <dd>${fmt(st.solution)}</dd>
                  <dt>${esc(prs.result)}</dt>
                  <dd>${fmt(st.result)}</dd>
                </dl>
              </div>`
              )
              .join('')}
          </div>
          <div class="case-footer-grid">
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
        </div>
        ${
          nextProject
            ? `<div class="wrap project-next">
                <a href="#${esc(nextProject.id)}"><span>${esc(ps.nextLabel)}</span><strong>${esc(nextProject.title)}</strong>${icon('icon-arrow')}</a>
              </div>`
            : ''
        }
      </section>`;
  };

  // 8. 푸터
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
      ...data.projects.map((p, idx) => renderProject(p, data.projects[idx + 1] ?? null)),
    ].join('');

    // 구조도 SVG 템플릿을 복제하고 content.js의 텍스트 슬롯을 주입합니다.
    for (const p of data.projects) {
      const diag = p.caseStudy?.diagram;
      if (!diag?.templateId) continue;
      const host = mainEl.querySelector(`[data-diagram-host="${p.id}"]`);
      const tpl = document.getElementById(diag.templateId);
      if (!host || !tpl) continue;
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
    }
  }

  const footerEl = document.querySelector('.site-footer');
  if (footerEl) footerEl.innerHTML = renderFooter();
})();
