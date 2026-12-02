// 스타일 A: 엔지니어링 도면 + 실제 데이터/트레이스 하이브리드 SVG 렌더러 (560×220)
// 6가지 공학 도표 문법(trace, sequence, profiling, distribution, topology, faultpath)을 지원합니다.
// 색상은 CSS 변수(--ink, --muted, --line, --case-mark, --warn-stroke, --ok-stroke, --sch-canvas, --sch-grid)로 자동 테마 대응합니다.

(() => {
  const W = 560;
  const H = 220;

  const esc = (str) =>
    String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);

  const canvasShell = (id, headerLeft, headerRight) => `
    <defs>
      <pattern id="bp-dot-${id}" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="0.8" fill="var(--sch-grid)" />
      </pattern>
      <marker id="bp-arr-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor" />
      </marker>
      <marker id="bp-arr-m-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--case-mark)" />
      </marker>
      <marker id="bp-arr-ok-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ok-stroke)" />
      </marker>
      <marker id="bp-arr-w-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--warn-stroke)" />
      </marker>
    </defs>
    <rect class="sch-bg" x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="4" />
    <rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="4" fill="url(#bp-dot-${id})" />
    ${
      headerLeft
        ? `<text class="sch-head-l" x="14" y="19">${esc(headerLeft)}</text>
           <text class="sch-head-r" x="${W - 14}" y="19" text-anchor="end">${esc(headerRight ?? '')}</text>
           <line class="sch-hairline" x1="14" y1="26" x2="${W - 14}" y2="26" />`
        : ''
    }`;

  const toneClass = (tone) => {
    if (tone === 'own') return 'sch-box sch-own';
    if (tone === 'ok') return 'sch-box sch-ok';
    if (tone === 'warn') return 'sch-box sch-warn';
    if (tone === 'ext') return 'sch-box sch-ext';
    return 'sch-box';
  };

  const drawCylinder = (x, y, w, h, tone = 'own') => {
    const cls = toneClass(tone);
    const ry = 6;
    return [
      `<path class="${cls}" d="M ${x} ${y + ry} v ${h - ry * 2} a ${w / 2} ${ry} 0 0 0 ${w} 0 v -${h - ry * 2}" />`,
      `<ellipse class="${cls}" cx="${x + w / 2}" cy="${y + ry}" rx="${w / 2}" ry="${ry}" />`,
    ].join('');
  };

  const drawBlock = ({ x, y, w, h, title, sub, tone = 'base', db = false, tag }) => {
    const subLines = arr(sub);
    const cx = x + w / 2;
    const out = [];
    if (db) {
      out.push(drawCylinder(x, y, w, h, tone));
    } else {
      out.push(`<rect class="${toneClass(tone)}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" />`);
    }
    const offsetTop = db ? 8 : tag ? 14 : 0;
    if (tag && !db) {
      out.push(
        `<rect class="sch-cap sch-cap-${esc(tone)}" x="${x}" y="${y}" width="${w}" height="14" rx="1" />`,
        `<text class="sch-cap-txt" x="${cx}" y="${y + 10}" text-anchor="middle">${esc(tag)}</text>`
      );
    }
    const usableH = h - offsetTop;
    const count = 1 + subLines.length;
    const startY =
      y +
      offsetTop +
      (count === 1 ? usableH / 2 + 3.5 : count === 2 ? usableH / 2 - 2.5 : usableH / 2 - 8.5);
    out.push(`<text class="sch-t" x="${cx}" y="${startY.toFixed(1)}" text-anchor="middle">${esc(title)}</text>`);
    subLines.forEach((line, i) => {
      out.push(
        `<text class="sch-s" x="${cx}" y="${(startY + 12 + i * 11).toFixed(1)}" text-anchor="middle">${esc(line)}</text>`
      );
    });
    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 1. trace: 4단계(또는 3단계) 실제 데이터 변환 트레이스 + 하단 수식/검증 패널
  // ---------------------------------------------------------------------------
  const renderTrace = (spec, id) => {
    const steps = spec.steps ?? [];
    const n = steps.length;
    const padX = 14;
    const gap = 16;
    const boxW = Math.floor((W - padX * 2 - gap * (n - 1)) / Math.max(1, n));
    const boxY = 48;
    const boxH = 66;
    const out = [canvasShell(id, spec.header, spec.meta)];

    steps.forEach((st, i) => {
      const x = padX + i * (boxW + gap);
      out.push(
        `<text class="sch-step-idx${st.tone === 'ok' ? ' is-ok' : st.tone === 'warn' ? ' is-warn' : ''}" x="${x}" y="42">${esc(st.step ?? `0${i + 1}`)}</text>`,
        drawBlock({ x, y: boxY, w: boxW, h: boxH, ...st })
      );
      if (i < n - 1) {
        const x1 = x + boxW;
        const x2 = x + boxW + gap - 2;
        out.push(
          `<line class="sch-wire" x1="${x1}" y1="${boxY + boxH / 2}" x2="${x2}" y2="${boxY + boxH / 2}" marker-end="url(#bp-arr-${id})" />`
        );
      }
    });

    out.push(`<line class="sch-dash-sep" x1="14" y1="127" x2="${W - 14}" y2="127" />`);

    const left = spec.formula;
    const right = spec.verify;
    const hasBoth = Boolean(left && right);
    const fW = hasBoth ? 328 : W - 28;
    if (left) {
      out.push(
        `<rect class="sch-panel" x="14" y="137" width="${fW}" height="68" rx="2" />`,
        `<text class="sch-panel-k" x="24" y="153">${esc(left.label)}</text>`,
        `<text class="sch-formula" x="24" y="172">${esc(left.code)}</text>`,
        `<text class="sch-panel-s" x="24" y="191">${esc(left.note ?? '')}</text>`
      );
    }
    if (right) {
      const rx = hasBoth ? 14 + fW + 12 : 14;
      const rw = hasBoth ? W - 14 - rx : W - 28;
      const rLines = arr(right.lines);
      out.push(
        `<rect class="sch-panel sch-panel-dash" x="${rx}" y="137" width="${rw}" height="68" rx="2" />`,
        `<text class="sch-panel-k is-ok" x="${rx + 10}" y="153">${esc(right.label)}</text>`,
        ...rLines.map(
          (l, idx) =>
            `<text class="sch-panel-s${idx === rLines.length - 1 ? ' is-ok-txt' : ''}" x="${rx + 10}" y="${171 + idx * 16}">${esc(l)}</text>`
        )
      );
    }
    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 2. sequence: 좌측 BEFORE 레이스 vs 우측 AFTER 동기화 게이트 (수직 라이프라인)
  // ---------------------------------------------------------------------------
  const renderSequence = (spec, id) => {
    const mid = W / 2;
    const out = [
      canvasShell(id),
      `<text class="sch-head-l is-warn" x="14" y="19">${esc(spec.beforeTitle ?? 'BEFORE // RACE')}</text>`,
      `<text class="sch-head-l is-ok" x="${mid + 12}" y="19">${esc(spec.afterTitle ?? 'AFTER // SYNC GATE')}</text>`,
      `<line class="sch-hairline" x1="14" y1="26" x2="${W - 14}" y2="26" />`,
      `<line class="sch-dash-sep" x1="${mid}" y1="10" x2="${mid}" y2="${H - 10}" />`,
    ];

    const drawHalf = (side, startX, endX, isAfter) => {
      const actors = side.actors ?? [];
      const span = endX - startX;
      const xs = actors.map((_, i) =>
        actors.length === 1
          ? startX + span / 2
          : Math.round(startX + 36 + (i * (span - 72)) / (actors.length - 1))
      );

      actors.forEach((name, i) => {
        const ax = xs[i];
        out.push(
          `<rect class="${isAfter ? 'sch-box sch-own' : 'sch-box'}" x="${ax - 34}" y="33" width="68" height="20" rx="2" />`,
          `<text class="sch-actor" x="${ax}" y="46" text-anchor="middle">${esc(name)}</text>`,
          `<line class="sch-lifeline" x1="${ax}" y1="53" x2="${ax}" y2="206" />`
        );
      });

      (side.events ?? []).forEach((ev) => {
        if (ev.kind === 'msg') {
          const x1 = xs[ev.from];
          const x2 = xs[ev.to];
          const dir = x2 > x1 ? 1 : -1;
          const marker =
            ev.tone === 'ok'
              ? `bp-arr-ok-${id}`
              : ev.tone === 'warn'
                ? `bp-arr-w-${id}`
                : ev.tone === 'own'
                  ? `bp-arr-m-${id}`
                  : `bp-arr-${id}`;
          const cls =
            ev.tone === 'ok'
              ? 'sch-wire is-ok'
              : ev.tone === 'warn'
                ? 'sch-wire is-warn'
                : ev.tone === 'own'
                  ? 'sch-wire is-own'
                  : 'sch-wire';
          out.push(
            `<line class="${cls}" x1="${x1}" y1="${ev.y}" x2="${x2 - dir * 3}" y2="${ev.y}" marker-end="url(#${marker})" />`,
            `<text class="sch-msg${ev.tone ? ' is-' + ev.tone : ''}" x="${Math.round((x1 + x2) / 2)}" y="${ev.y - 5}" text-anchor="middle">${esc(ev.label)}</text>`
          );
        } else if (ev.kind === 'box') {
          const bx = startX + (ev.x ?? 8);
          const bw = ev.w ?? span - 16;
          const bh = ev.h ?? 26;
          out.push(drawBlock({ x: bx, y: ev.y, w: bw, h: bh, title: ev.title, sub: ev.sub, tone: ev.tone ?? (isAfter ? 'own' : 'warn') }));
        }
      });
    };

    drawHalf(spec.before, 10, mid - 8, false);
    drawHalf(spec.after, mid + 8, W - 10, true);
    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 3. profiling: 실제 비율 기반 프로파일링 스택 바(Flame/Gantt 스타일) + 한도선
  // ---------------------------------------------------------------------------
  const renderProfiling = (spec, id) => {
    const out = [canvasShell(id, spec.header, spec.meta)];
    const padX = 16;
    const barW = W - padX * 2;

    if (spec.limit) {
      const lx = Math.round(padX + (spec.limit.pct / 100) * barW);
      out.push(
        `<line class="sch-limit" x1="${lx}" y1="42" x2="${lx}" y2="152" />`,
        `<text class="sch-limit-txt" x="${lx}" y="38" text-anchor="middle">${esc(spec.limit.label)}</text>`
      );
    }

    const drawBarGroup = (group, yLabel, isAfter) => {
      const barY = yLabel + 7;
      const barH = 26;
      out.push(
        `<text class="sch-row-k${isAfter ? ' is-ok' : ' is-warn'}" x="${padX}" y="${yLabel}">${esc(group.label)}</text>`,
        `<text class="sch-row-v${isAfter ? ' is-ok' : ' is-warn'}" x="${W - padX}" y="${yLabel}" text-anchor="end">${esc(group.total ?? '')}</text>`
      );
      let cursor = padX;
      (group.segments ?? []).forEach((seg) => {
        const sw = Math.max(12, Math.round((seg.pct / 100) * barW));
        const cls = toneClass(seg.tone ?? (isAfter ? 'ok' : 'warn'));
        out.push(`<rect class="${cls}" x="${cursor}" y="${barY}" width="${sw}" height="${barH}" rx="1.5" />`);
        if (seg.label && sw >= 34) {
          out.push(
            `<text class="sch-bar-txt" x="${cursor + sw / 2}" y="${barY + 16.5}" text-anchor="middle">${esc(seg.label)}</text>`
          );
        }
        cursor += sw + 2;
      });
      if (group.callout) {
        out.push(
          `<text class="sch-callout${isAfter ? ' is-ok' : ''}" x="${Math.min(cursor + 4, W - padX)}" y="${barY + 16.5}" text-anchor="${cursor > W - 120 ? 'end' : 'start'}">${esc(group.callout)}</text>`
        );
      }
    };

    drawBarGroup(spec.before, 55, false);
    drawBarGroup(spec.after, 111, true);

    // Axis ticks
    const axisY = 152;
    out.push(`<line class="sch-hairline" x1="${padX}" y1="${axisY}" x2="${W - padX}" y2="${axisY}" />`);
    (spec.ticks ?? []).forEach((tk) => {
      const tx = Math.round(padX + (tk.pct / 100) * barW);
      const anchor = tk.pct <= 2 ? 'start' : tk.pct >= 98 ? 'end' : 'middle';
      out.push(
        `<line class="sch-hairline" x1="${tx}" y1="${axisY - 3}" x2="${tx}" y2="${axisY + 3}" />`,
        `<text class="sch-axis-txt" x="${tx}" y="${axisY + 13}" text-anchor="${anchor}">${esc(tk.label)}</text>`
      );
    });

    if (spec.footer) {
      out.push(
        `<rect class="sch-panel" x="${padX}" y="176" width="${barW}" height="32" rx="2" />`,
        `<text class="sch-panel-k" x="${padX + 10}" y="190">${esc(spec.footer.label)}</text>`,
        `<text class="sch-panel-s" x="${padX + 10}" y="202">${esc(spec.footer.text)}</text>`
      );
    }

    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 4. distribution: 좌측 코사인 유사도 분포 + 컷 이동 / 우측 BM25 검색 가드
  // ---------------------------------------------------------------------------
  const renderDistribution = (spec, id) => {
    const splitX = 330;
    const out = [
      canvasShell(id, spec.header, spec.meta),
      `<line class="sch-dash-sep" x1="${splitX}" y1="32" x2="${splitX}" y2="${H - 12}" />`,
    ];

    // Left: Distribution plot (x: 18..316, y axis base: 168)
    const baseY = 166;
    out.push(
      `<text class="sch-panel-k" x="16" y="42">${esc(spec.plotTitle)}</text>`,
      `<line class="sch-hairline" x1="18" y1="${baseY}" x2="316" y2="${baseY}" />`,
      // Unrelated bell curve
      `<path class="sch-curve-warn" d="M 22 ${baseY} C 52 ${baseY - 2} 66 78 94 78 C 124 78 156 144 206 ${baseY} Z" />`,
      `<text class="sch-curve-lbl is-warn" x="78" y="71" text-anchor="middle">${esc(spec.negLabel)}</text>`,
      // Relevant bell curve
      `<path class="sch-curve-ok" d="M 142 ${baseY} C 180 ${baseY - 4} 206 84 244 84 C 276 84 294 148 314 ${baseY} Z" />`,
      `<text class="sch-curve-lbl is-ok" x="256" y="77" text-anchor="middle">${esc(spec.posLabel)}</text>`,
      // Old cut line 0.68 -> x=166
      `<line class="sch-limit" x1="166" y1="48" x2="166" y2="${baseY}" />`,
      `<text class="sch-limit-txt" x="162" y="55" text-anchor="end">${esc(spec.oldCut)}</text>`,
      // New cut line 0.72 -> x=196
      `<line class="sch-cut-ok" x1="196" y1="48" x2="196" y2="${baseY}" />`,
      `<text class="sch-cut-ok-txt" x="200" y="55" text-anchor="start">${esc(spec.newCut)}</text>`
    );

    [
      [24, '0.40'],
      [94, '0.53'],
      [166, '0.68'],
      [196, '0.72'],
      [252, '0.85'],
      [310, '1.0'],
    ].forEach(([x, lbl]) => {
      out.push(`<text class="sch-axis-txt" x="${x}" y="${baseY + 13}" text-anchor="middle">${lbl}</text>`);
    });
    out.push(`<text class="sch-panel-s" x="18" y="204">${esc(spec.plotNote)}</text>`);

    // Right: Companion BM25 / pipeline fix stack
    const rx = splitX + 14;
    const rw = W - rx - 14;
    out.push(`<text class="sch-panel-k" x="${rx}" y="42">${esc(spec.sideTitle)}</text>`);
    (spec.sideSteps ?? []).forEach((st, i) => {
      const y = 52 + i * 52;
      out.push(drawBlock({ x: rx, y, w: rw, h: 42, ...st }));
      if (i < spec.sideSteps.length - 1) {
        out.push(
          `<line class="sch-wire" x1="${rx + rw / 2}" y1="${y + 42}" x2="${rx + rw / 2}" y2="${y + 50}" marker-end="url(#bp-arr-${id})" />`
        );
      }
    });

    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 5. topology: 직각 배선 아키텍처 (입력 → 허브/파이프라인 → 다중 출력 + DB 실린더)
  // ---------------------------------------------------------------------------
  const renderTopology = (spec, id) => {
    const out = [canvasShell(id, spec.header, spec.meta)];
    const padX = 14;
    const topY = 36;
    const footH = spec.footer ? 28 : 0;
    const areaH = H - topY - (footH ? footH + 14 : 12);
    const midY = topY + areaH / 2;

    if (spec.layout === 'hub') {
      const inW = 132;
      const hubW = 166;
      const outW = 176;
      const gap = 29;
      const inX = padX;
      const hubX = inX + inW + gap;
      const outX = hubX + hubW + gap;

      const inputs = arr(spec.inputs ?? spec.input);
      const inGap = 10;
      const inH = inputs.length > 1 ? Math.floor((areaH - inGap * (inputs.length - 1)) / inputs.length) : 76;
      const inJoinX = inX + inW + Math.round(gap / 2);

      inputs.forEach((inp, i) => {
        const iy = inputs.length > 1 ? topY + i * (inH + inGap) : Math.round(midY - inH / 2);
        const cy = iy + inH / 2;
        out.push(drawBlock({ x: inX, y: iy, w: inW, h: inH, ...inp }));
        if (inputs.length > 1) {
          out.push(`<path class="sch-wire" d="M ${inX + inW} ${cy} H ${inJoinX} V ${midY}" />`);
        }
      });
      if (inputs.length > 1) {
        out.push(`<line class="sch-wire" x1="${inJoinX}" y1="${midY}" x2="${hubX - 2}" y2="${midY}" marker-end="url(#bp-arr-${id})" />`);
      } else {
        out.push(`<line class="sch-wire" x1="${inX + inW}" y1="${midY}" x2="${hubX - 2}" y2="${midY}" marker-end="url(#bp-arr-${id})" />`);
      }
      if (spec.inEdge) {
        const lw = Math.max(24, spec.inEdge.length * 5.2 + 6);
        out.push(
          `<rect class="sch-edge-bg" x="${inJoinX - lw / 2}" y="${midY - 16}" width="${lw}" height="12" rx="2" />`,
          `<text class="sch-edge-lbl" x="${inJoinX}" y="${midY - 7}" text-anchor="middle">${esc(spec.inEdge)}</text>`
        );
      }

      const hubH = 92;
      out.push(drawBlock({ x: hubX, y: Math.round(midY - hubH / 2), w: hubW, h: hubH, tone: 'own', ...spec.hub }));

      const outs = spec.outputs ?? [];
      const oGap = 8;
      const oH = Math.floor((areaH - oGap * (outs.length - 1)) / Math.max(1, outs.length));
      const branchX = hubX + hubW + Math.round(gap / 2);

      outs.forEach((o, i) => {
        const oy = topY + i * (oH + oGap);
        const cy = oy + oH / 2;
        out.push(
          `<path class="sch-wire" d="M ${hubX + hubW} ${midY} H ${branchX} V ${cy} H ${outX - 2}" marker-end="url(#bp-arr-${id})" />`,
          drawBlock({ x: outX, y: oy, w: outW, h: oH, tone: 'own', ...o })
        );
      });
    } else {
      // Multi-column orthogonal flow with optional parallel lanes
      const cols = spec.columns ?? [];
      const n = cols.length;
      const gap = 22;
      const colW = Math.floor((W - padX * 2 - gap * (n - 1)) / Math.max(1, n));
      const anchors = [];

      cols.forEach((col, i) => {
        const x = padX + i * (colW + gap);
        if (col.parallel) {
          const items = col.parallel;
          const pGap = 10;
          const bH = Math.floor((areaH - pGap * (items.length - 1)) / items.length);
          const ys = [];
          items.forEach((item, j) => {
            const y = topY + j * (bH + pGap);
            ys.push(y + bH / 2);
            out.push(drawBlock({ x, y, w: colW, h: bH, ...item }));
          });
          anchors.push({ left: x, right: x + colW, ys, parallel: true, edge: col.edge });
        } else {
          const bH = Math.min(84, areaH);
          const y = Math.round(midY - bH / 2);
          out.push(drawBlock({ x, y, w: colW, h: bH, ...col }));
          anchors.push({ left: x, right: x + colW, ys: [midY], parallel: false, edge: col.edge });
        }
      });

      for (let i = 0; i < anchors.length - 1; i++) {
        const a = anchors[i];
        const b = anchors[i + 1];
        const mx = Math.round((a.right + b.left) / 2);
        if (!a.parallel && !b.parallel) {
          out.push(`<line class="sch-wire" x1="${a.right}" y1="${midY}" x2="${b.left - 2}" y2="${midY}" marker-end="url(#bp-arr-${id})" />`);
        } else if (!a.parallel && b.parallel) {
          b.ys.forEach((by) => {
            out.push(`<path class="sch-wire" d="M ${a.right} ${midY} H ${mx} V ${by} H ${b.left - 2}" marker-end="url(#bp-arr-${id})" />`);
          });
        } else if (a.parallel && !b.parallel) {
          a.ys.forEach((ay) => {
            out.push(`<path class="sch-wire" d="M ${a.right} ${ay} H ${mx} V ${midY}" />`);
          });
          out.push(`<line class="sch-wire" x1="${mx}" y1="${midY}" x2="${b.left - 2}" y2="${midY}" marker-end="url(#bp-arr-${id})" />`);
        } else {
          const cnt = Math.min(a.ys.length, b.ys.length);
          for (let k = 0; k < cnt; k++) {
            out.push(`<line class="sch-wire" x1="${a.right}" y1="${a.ys[k]}" x2="${b.left - 2}" y2="${b.ys[k]}" marker-end="url(#bp-arr-${id})" />`);
          }
        }
        if (a.edge) {
          const lw = Math.max(24, a.edge.length * 5.2 + 6);
          out.push(
            `<rect class="sch-edge-bg" x="${mx - lw / 2}" y="${midY - 16}" width="${lw}" height="12" rx="2" />`,
            `<text class="sch-edge-lbl" x="${mx}" y="${midY - 7}" text-anchor="middle">${esc(a.edge)}</text>`
          );
        }
      }
    }

    if (spec.footer) {
      out.push(
        `<line class="sch-hairline" x1="${padX}" y1="${H - 30}" x2="${W - padX}" y2="${H - 30}" />`,
        `<text class="sch-panel-s" x="${padX}" y="${H - 12}">${esc(spec.footer)}</text>`
      );
    }

    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 6. faultpath: 상단 장애 경로(✕ 마커) vs 하단 복구 경로(✓ 마커) 단면 대비
  // ---------------------------------------------------------------------------
  const renderFaultpath = (spec, id) => {
    const out = [canvasShell(id, spec.header, spec.meta)];
    const padX = 14;
    const badgeW = 94;
    const flowW = W - padX * 2 - badgeW - 14;

    const drawTrack = (track, yTop, isAfter) => {
      const nodes = track.nodes ?? [];
      const n = nodes.length;
      const gap = 22;
      const nw = Math.floor((flowW - gap * (n - 1)) / Math.max(1, n));
      const boxY = yTop + 16;
      const boxH = 54;
      const cy = boxY + boxH / 2;

      out.push(
        `<text class="sch-row-k${isAfter ? ' is-ok' : ' is-warn'}" x="${padX}" y="${yTop + 10}">${esc(track.label)}</text>`
      );

      nodes.forEach((node, i) => {
        const x = padX + i * (nw + gap);
        out.push(drawBlock({ x, y: boxY, w: nw, h: boxH, tone: node.tone ?? (isAfter ? 'own' : 'warn'), ...node }));
        if (i < n - 1) {
          const x1 = x + nw;
          const x2 = x + nw + gap - 2;
          const mx = Math.round((x1 + x2) / 2);
          out.push(
            `<line class="sch-wire${isAfter ? ' is-ok' : ' is-warn'}" x1="${x1}" y1="${cy}" x2="${x2}" y2="${cy}" marker-end="url(#${isAfter ? `bp-arr-ok-${id}` : `bp-arr-w-${id}`})" />`
          );
          if (node.fault) {
            out.push(`<text class="sch-fault-x" x="${mx}" y="${cy - 6}" text-anchor="middle">✕</text>`);
          }
        }
      });

      const bx = W - padX - badgeW;
      const bLines = arr(track.result);
      out.push(
        `<rect class="${isAfter ? 'sch-box sch-ok' : 'sch-box sch-warn'}" x="${bx}" y="${boxY}" width="${badgeW}" height="${boxH}" rx="2" />`,
        `<text class="sch-t${isAfter ? ' is-ok' : ' is-warn'}" x="${bx + badgeW / 2}" y="${boxY + (bLines.length > 1 ? 23 : 31)}" text-anchor="middle">${esc(bLines[0] ?? '')}</text>`,
        ...(bLines[1]
          ? [`<text class="sch-s" x="${bx + badgeW / 2}" y="${boxY + 38}" text-anchor="middle">${esc(bLines[1])}</text>`]
          : [])
      );
    };

    drawTrack(spec.before, 34, false);
    out.push(`<line class="sch-dash-sep" x1="${padX}" y1="116" x2="${W - padX}" y2="116" />`);
    drawTrack(spec.after, 126, true);
    return out.join('');
  };

  // ---------------------------------------------------------------------------
  // 7. compare: 깔끔한 비포·애프터 지표 비교 (배경 그리드·영문 장식 제거, 큰 산세리프)
  // ---------------------------------------------------------------------------
  const renderCompare = (spec) => {
    const CH = 190;
    const rows = spec.rows ?? [];
    const padX = 24;
    const labelW = 162;
    const trackX = padX + labelW + 10;
    const valW = 58;
    const trackW = W - padX - valW - trackX - 10;
    const barH = 11;
    const out = [`<rect class="cd-bg" x="0.5" y="0.5" width="${W - 1}" height="${CH - 1}" rx="10" />`];

    const slotH = rows.length === 1 ? CH - 24 : (CH - 16) / rows.length;
    rows.forEach((row, idx) => {
      const top = 10 + idx * slotH;
      if (idx > 0) {
        out.push(`<line class="cd-sep" x1="${padX}" y1="${Math.round(top - 3)}" x2="${W - padX}" y2="${Math.round(top - 3)}" />`);
      }
      const headY = Math.round(top + 20);
      out.push(`<text class="cd-title" x="${padX}" y="${headY}">${esc(row.title)}</text>`);
      if (row.delta) {
        const pillW = Math.max(44, row.delta.length * 7.8 + 14);
        const pillX = W - padX - pillW;
        out.push(
          `<rect class="cd-pill" x="${pillX}" y="${headY - 12.5}" width="${pillW}" height="17" rx="8.5" />`,
          `<text class="cd-pill-txt" x="${pillX + pillW / 2}" y="${headY - 0.5}" text-anchor="middle">${esc(row.delta)}</text>`
        );
        if (row.headline) {
          out.push(`<text class="cd-headline" x="${pillX - 9}" y="${headY}" text-anchor="end">${esc(row.headline)}</text>`);
        }
      } else if (row.headline) {
        out.push(`<text class="cd-headline" x="${W - padX}" y="${headY}" text-anchor="end">${esc(row.headline)}</text>`);
      }

      const drawLine = (item, barY, isAfter) => {
        const pct = Math.max(0, Math.min(100, item.pct ?? 0));
        const fillW = Math.max(10, Math.round((pct / 100) * trackW));
        const textY = barY + 9.5;
        out.push(
          `<text class="cd-lbl${isAfter ? ' is-ok' : ''}" x="${padX}" y="${textY}">${esc(item.label)}</text>`,
          `<rect class="cd-track" x="${trackX}" y="${barY}" width="${trackW}" height="${barH}" rx="5.5" />`,
          `<rect class="cd-fill ${isAfter ? 'is-ok' : 'is-warn'}" x="${trackX}" y="${barY}" width="${fillW}" height="${barH}" rx="5.5" />`,
          `<text class="cd-val ${isAfter ? 'is-ok' : 'is-warn'}" x="${W - padX}" y="${textY}" text-anchor="end">${esc(item.value)}</text>`
        );
      };

      drawLine(row.before, Math.round(top + 33), false);
      drawLine(row.after, Math.round(top + 56), true);
    });

    return { inner: out.join(''), height: CH };
  };

  // ---------------------------------------------------------------------------
  // 8. beforeAfter: 문제 → 해결 1:1 구조 대비 (배경 그리드·영문 장식 제거)
  // ---------------------------------------------------------------------------
  const renderBeforeAfter = (spec, id) => {
    const CH = 190;
    const rows = spec.rows ?? [];
    const padX = 20;
    const arrowGap = 32;
    const colW = Math.floor((W - padX * 2 - arrowGap) / 2);
    const leftX = padX;
    const rightX = padX + colW + arrowGap;
    const out = [
      `<defs>
        <marker id="cd-arr-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--ok-stroke)" />
        </marker>
      </defs>`,
      `<rect class="cd-bg" x="0.5" y="0.5" width="${W - 1}" height="${CH - 1}" rx="10" />`,
      `<text class="cd-col-head is-warn" x="${leftX + 2}" y="23">${esc(spec.beforeLabel ?? '기존 문제')}</text>`,
      `<text class="cd-col-head is-ok" x="${rightX + 2}" y="23">${esc(spec.afterLabel ?? '개선 구조')}</text>`,
    ];

    const topStart = 32;
    const rowGap = 8;
    const availH = CH - topStart - 12;
    const rowH = Math.floor((availH - rowGap * Math.max(0, rows.length - 1)) / Math.max(1, rows.length));

    rows.forEach((row, i) => {
      const y = topStart + i * (rowH + rowGap);
      const cy = Math.round(y + rowH / 2);
      const hasBeforeSub = Boolean(row.beforeSub);
      const hasAfterSub = Boolean(row.afterSub);
      out.push(
        `<rect class="cd-box is-warn" x="${leftX}" y="${y}" width="${colW}" height="${rowH}" rx="7" />`,
        `<text class="cd-box-t is-warn" x="${leftX + 12}" y="${hasBeforeSub ? cy - 2 : cy + 4}">${esc(row.before)}</text>`,
        ...(hasBeforeSub ? [`<text class="cd-box-s" x="${leftX + 12}" y="${cy + 12}">${esc(row.beforeSub)}</text>`] : []),
        `<line class="cd-arrow" x1="${leftX + colW + 6}" y1="${cy}" x2="${rightX - 7}" y2="${cy}" marker-end="url(#cd-arr-${id})" />`,
        `<rect class="cd-box is-ok" x="${rightX}" y="${y}" width="${colW}" height="${rowH}" rx="7" />`,
        `<text class="cd-box-t is-ok" x="${rightX + 12}" y="${hasAfterSub ? cy - 2 : cy + 4}">${esc(row.after)}</text>`,
        ...(hasAfterSub ? [`<text class="cd-box-s" x="${rightX + 12}" y="${cy + 12}">${esc(row.afterSub)}</text>`] : [])
      );
    });

    return { inner: out.join(''), height: CH };
  };

  // ---------------------------------------------------------------------------
  // 9. cleanDist: 깔끔한 유사도 분포 + 핵심 변화 카드 (MODERA pgvector 보정용)
  // ---------------------------------------------------------------------------
  const renderCleanDist = (spec) => {
    const CH = 190;
    const splitX = 342;
    const baseY = 154;
    const out = [
      `<rect class="cd-bg" x="0.5" y="0.5" width="${W - 1}" height="${CH - 1}" rx="10" />`,
      `<line class="cd-sep" x1="${splitX}" y1="16" x2="${splitX}" y2="${CH - 16}" />`,
      `<text class="cd-title" x="20" y="27">${esc(spec.plotTitle ?? '유사도 분포 보정')}</text>`,
      `<line class="cd-sep" x1="20" y1="${baseY}" x2="326" y2="${baseY}" />`,
      `<path class="cd-curve-warn" d="M 24 ${baseY} C 56 ${baseY - 2} 72 68 100 68 C 130 68 164 134 214 ${baseY} Z" />`,
      `<text class="cd-curve-lbl is-warn" x="86" y="60" text-anchor="middle">${esc(spec.negLabel ?? '무관 쌍')}</text>`,
      `<path class="cd-curve-ok" d="M 148 ${baseY} C 186 ${baseY - 4} 214 72 252 72 C 284 72 302 136 322 ${baseY} Z" />`,
      `<text class="cd-curve-lbl is-ok" x="264" y="64" text-anchor="middle">${esc(spec.posLabel ?? '유효 연관')}</text>`,
      `<line class="cd-cut-warn" x1="172" y1="38" x2="172" y2="${baseY}" />`,
      `<text class="cd-cut-txt is-warn" x="167" y="45" text-anchor="end">${esc(spec.oldCut ?? '기존 0.68')}</text>`,
      `<line class="cd-cut-ok" x1="204" y1="38" x2="204" y2="${baseY}" />`,
      `<text class="cd-cut-txt is-ok" x="209" y="45" text-anchor="start">${esc(spec.newCut ?? '보정 0.72')}</text>`,
    ];

    [
      [28, '0.4'],
      [100, '0.53'],
      [172, '0.68'],
      [204, '0.72'],
      [260, '0.85'],
      [318, '1.0'],
    ].forEach(([x, lbl]) => {
      out.push(`<text class="cd-axis" x="${x}" y="${baseY + 15}" text-anchor="middle">${lbl}</text>`);
    });

    const rx = splitX + 16;
    const rw = W - rx - 16;
    const cards = spec.cards ?? [];
    const cGap = 9;
    const cH = Math.floor((CH - 32 - cGap * Math.max(0, cards.length - 1)) / Math.max(1, cards.length));
    cards.forEach((c, i) => {
      const cy = 16 + i * (cH + cGap);
      const tone = c.tone === 'ok' ? 'is-ok' : 'is-base';
      out.push(
        `<rect class="cd-box ${tone}" x="${rx}" y="${cy}" width="${rw}" height="${cH}" rx="7" />`,
        `<text class="cd-card-k" x="${rx + 12}" y="${cy + 18}">${esc(c.label)}</text>`,
        `<text class="cd-card-v ${tone}" x="${rx + 12}" y="${cy + 36}">${esc(c.value)}</text>`
      );
    });

    return { inner: out.join(''), height: CH };
  };

  // ---------------------------------------------------------------------------
  // 10. cleanFlow: 3~4단계 가로 흐름 + 하단 핵심 요약 바 (구현 내역용 단순화 도식)
  // ---------------------------------------------------------------------------
  const renderCleanFlow = (spec, id) => {
    const CH = 190;
    const steps = spec.steps ?? [];
    const n = steps.length;
    const padX = 20;
    const gap = 18;
    const boxW = Math.floor((W - padX * 2 - gap * Math.max(0, n - 1)) / Math.max(1, n));
    const hasNote = Boolean(spec.note);
    const boxY = hasNote ? 22 : 42;
    const boxH = hasNote ? 98 : 106;
    const out = [
      `<defs>
        <marker id="cf-arr-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--case-mark)" />
        </marker>
      </defs>`,
      `<rect class="cd-bg" x="0.5" y="0.5" width="${W - 1}" height="${CH - 1}" rx="10" />`,
    ];

    steps.forEach((st, i) => {
      const x = padX + i * (boxW + gap);
      const cx = x + boxW / 2;
      const tone = st.tone === 'ok' ? 'is-ok' : st.tone === 'own' ? 'is-own' : st.tone === 'warn' ? 'is-warn' : '';
      const subLines = arr(st.sub);
      out.push(
        `<rect class="cd-box ${tone}" x="${x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="8" />`,
        `<text class="cd-step-num ${tone}" x="${x + 10}" y="${boxY + 18}">${esc(st.num ?? `0${i + 1}`)}</text>`,
        `<text class="cd-flow-t ${tone}" x="${cx}" y="${boxY + (subLines.length > 1 ? 45 : 52)}" text-anchor="middle">${esc(st.title)}</text>`,
        ...subLines.map(
          (line, j) =>
            `<text class="cd-flow-s" x="${cx}" y="${boxY + (subLines.length > 1 ? 63 : 71) + j * 15}" text-anchor="middle">${esc(line)}</text>`
        )
      );
      if (i < n - 1) {
        const yMid = Math.round(boxY + boxH / 2);
        out.push(
          `<line class="cd-flow-wire" x1="${x + boxW + 2}" y1="${yMid}" x2="${x + boxW + gap - 4}" y2="${yMid}" marker-end="url(#cf-arr-${id})" />`
        );
      }
    });

    if (hasNote) {
      const ny = 136;
      const nh = 36;
      out.push(
        `<rect class="cd-note-bar" x="${padX}" y="${ny}" width="${W - padX * 2}" height="${nh}" rx="7" />`,
        `<text class="cd-note-txt" x="${W / 2}" y="${ny + 22}" text-anchor="middle">${esc(spec.note)}</text>`
      );
    }

    return { inner: out.join(''), height: CH };
  };

  // ---------------------------------------------------------------------------
  // 11. cleanHub: 좌측 입력 → 중앙 코어 허브 → 우측 출력 (구현 내역 아키텍처용)
  // ---------------------------------------------------------------------------
  const renderCleanHub = (spec, id) => {
    const CH = 190;
    const padX = 20;
    const gap = 26;
    const inW = 140;
    const hubW = 160;
    const outW = W - padX * 2 - gap * 2 - inW - hubW;
    const inX = padX;
    const hubX = inX + inW + gap;
    const outX = hubX + hubW + gap;
    const topY = 18;
    const areaH = CH - topY * 2;
    const midY = CH / 2;

    const out = [
      `<defs>
        <marker id="ch-arr-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--case-mark)" />
        </marker>
      </defs>`,
      `<rect class="cd-bg" x="0.5" y="0.5" width="${W - 1}" height="${CH - 1}" rx="10" />`,
    ];

    const drawNode = ({ x, y, w, h, title, sub, tone = '' }) => {
      const cx = x + w / 2;
      const cy = y + h / 2;
      const cls = tone === 'ok' ? 'is-ok' : tone === 'own' ? 'is-own' : '';
      const subLines = arr(sub);
      const tY = subLines.length === 0 ? cy + 4 : subLines.length === 1 ? cy - 3 : cy - 10;
      out.push(
        `<rect class="cd-box ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="8" />`,
        `<text class="cd-flow-t ${cls}" x="${cx}" y="${tY}" text-anchor="middle">${esc(title)}</text>`,
        ...subLines.map(
          (line, j) => `<text class="cd-flow-s" x="${cx}" y="${tY + 15 + j * 14}" text-anchor="middle">${esc(line)}</text>`
        )
      );
    };

    const inputs = arr(spec.inputs ?? spec.input);
    const inGap = 12;
    const inH = inputs.length === 1 ? 74 : Math.floor((areaH - inGap * (inputs.length - 1)) / inputs.length);
    const inJoinX = inX + inW + Math.round(gap / 2);

    inputs.forEach((inp, i) => {
      const iy = inputs.length === 1 ? Math.round(midY - inH / 2) : topY + i * (inH + inGap);
      const cy = iy + inH / 2;
      drawNode({ x: inX, y: iy, w: inW, h: inH, ...inp });
      if (inputs.length > 1) {
        out.push(`<path class="cd-flow-wire" d="M ${inX + inW} ${cy} H ${inJoinX} V ${midY}" />`);
      }
    });
    if (inputs.length > 1) {
      out.push(`<line class="cd-flow-wire" x1="${inJoinX}" y1="${midY}" x2="${hubX - 4}" y2="${midY}" marker-end="url(#ch-arr-${id})" />`);
    } else {
      out.push(`<line class="cd-flow-wire" x1="${inX + inW + 2}" y1="${midY}" x2="${hubX - 4}" y2="${midY}" marker-end="url(#ch-arr-${id})" />`);
    }

    const hubH = 92;
    drawNode({ x: hubX, y: Math.round(midY - hubH / 2), w: hubW, h: hubH, tone: 'own', ...spec.hub });

    const outs = arr(spec.outputs);
    const oGap = 10;
    const oH = outs.length === 1 ? 74 : Math.floor((areaH - oGap * (outs.length - 1)) / outs.length);
    const branchX = hubX + hubW + Math.round(gap / 2);

    outs.forEach((o, i) => {
      const oy = outs.length === 1 ? Math.round(midY - oH / 2) : topY + i * (oH + oGap);
      const cy = oy + oH / 2;
      if (outs.length === 1) {
        out.push(`<line class="cd-flow-wire" x1="${hubX + hubW + 2}" y1="${midY}" x2="${outX - 4}" y2="${midY}" marker-end="url(#ch-arr-${id})" />`);
      } else {
        out.push(`<path class="cd-flow-wire" d="M ${hubX + hubW} ${midY} H ${branchX} V ${cy} H ${outX - 4}" marker-end="url(#ch-arr-${id})" />`);
      }
      drawNode({ x: outX, y: oy, w: outW, h: oH, ...o });
    });

    return { inner: out.join(''), height: CH };
  };

  let seq = 0;
  window.renderSchematicSvg = (spec, idPrefix = 'sch') => {
    if (!spec) return '';
    seq += 1;
    const id = `${idPrefix}-${seq}`;
    let inner = '';
    let viewH = H;
    const isClean =
      spec.type === 'compare' ||
      spec.type === 'beforeAfter' ||
      spec.type === 'cleanDist' ||
      spec.type === 'cleanFlow' ||
      spec.type === 'cleanHub';
    switch (spec.type) {
      case 'compare': {
        const res = renderCompare(spec, id);
        inner = res.inner;
        viewH = res.height;
        break;
      }
      case 'beforeAfter': {
        const res = renderBeforeAfter(spec, id);
        inner = res.inner;
        viewH = res.height;
        break;
      }
      case 'cleanDist': {
        const res = renderCleanDist(spec, id);
        inner = res.inner;
        viewH = res.height;
        break;
      }
      case 'cleanFlow': {
        const res = renderCleanFlow(spec, id);
        inner = res.inner;
        viewH = res.height;
        break;
      }
      case 'cleanHub': {
        const res = renderCleanHub(spec, id);
        inner = res.inner;
        viewH = res.height;
        break;
      }
      case 'trace':
        inner = renderTrace(spec, id);
        break;
      case 'sequence':
        inner = renderSequence(spec, id);
        break;
      case 'profiling':
        inner = renderProfiling(spec, id);
        break;
      case 'distribution':
        inner = renderDistribution(spec, id);
        break;
      case 'faultpath':
        inner = renderFaultpath(spec, id);
        break;
      default:
        inner = renderTopology(spec, id);
        break;
    }
    return `<svg class="case-diagram schematic-diagram${isClean ? ' clean-diagram' : ''}" viewBox="0 0 ${W} ${viewH}" role="img" aria-label="${esc(spec.ariaLabel ?? spec.header ?? '도식')}">${inner}</svg>`;
  };
})();
