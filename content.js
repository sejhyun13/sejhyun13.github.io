// 포트폴리오 페이지의 모든 텍스트, 항목, 스타일 A 엔지니어링 도식 데이터를 관리하는 파일입니다.
// 본문 인라인 서식: **강조**, `코드`, 줄바꿈(\n)을 지원합니다.

window.PORTFOLIO_CONTENT = {
  // 1. 메타 & 네비게이션
  meta: {
    title: '현승준 | AI 개발 포트폴리오',
    description:
      '현승준의 AI 개발 포트폴리오. 실시간 음성 AI 에이전트(DVA), 영상 AI 파이프라인·GPU 추론 최적화(MOTIF), 멀티모달 LLM·벡터 검색(MODERA) 프로젝트를 소개합니다.',
    skipLink: '본문으로 건너뛰기',
  },

  header: {
    brand: '현승준',
    navLabel: '페이지 탐색',
    nav: [
      { href: '#about', label: '소개', current: true },
      { href: '#projects', label: '프로젝트' },
    ],
    github: {
      href: 'https://github.com/sejhyun13',
      label: 'GitHub',
      ariaLabel: 'GitHub 프로필',
    },
  },

  sectionIndex: {
    ariaLabel: '페이지 목차',
    staticItems: [
      { href: '#about', label: '소개', current: true },
      { href: '#education-title', label: '학력', sub: true },
      { href: '#credentials-title', label: '교육 · 자격', sub: true },
      { href: '#awards-title', label: '수상 내역', sub: true },
      { href: '#stack', label: '기술 스택' },
      { href: '#ai-workflow', label: 'AI 활용 역량' },
      { href: '#projects', label: '프로젝트' },
    ],
  },

  // 2. 소개 & 프로필
  about: {
    greeting: '안녕하세요, 현승준입니다.',
    taglinePrefix: 'AI의 비결정성을',
    taglineHighlight: '통제 가능한 서비스로 만듭니다.',
    lead: '전화로 배송을 접수하는 일부터 영상 합성·스크린샷 검색까지,\nAI가 일상과 업무에서 쓰이는 시스템을 만듭니다.',
    contacts: [
      {
        icon: 'icon-call',
        label: '전화',
        value: '010-2083-5428',
        href: 'tel:+821020835428',
      },
      {
        icon: 'icon-mail',
        label: '이메일',
        value: 'sejhyun13@gmail.com',
        href: 'mailto:sejhyun13@gmail.com',
      },
      {
        icon: 'icon-github',
        label: 'GitHub',
        value: 'github.com/sejhyun13',
        href: 'https://github.com/sejhyun13',
      },
    ],
    actions: {
      projectsCta: '프로젝트 보기',
      printCta: 'PDF 저장 · 인쇄',
    },
    portrait: {
      src: './assets/profile.jpg',
      alt: '현승준 증명사진',
      width: 300,
      height: 400,
      name: '현승준',
      englishName: 'Seungjun Hyun',
    },
    profileControlsLabel: '프로필 항목 선택',
    education: {
      tab: '학력',
      school: '성균관대학교',
      major: '철학 / 미디어커뮤니케이션학',
      emblem: { src: './assets/skku-emblem.jpg', width: 360, height: 360 },
    },
    credentials: {
      tab: '교육 · 자격',
      trainingTitle: '교육',
      training: {
        name: '삼성 청년 SW·AI 아카데미 15기',
        period: '2026.01 ~ 2026.12',
        emblem: { src: './assets/ssafy-logo.png', width: 110, height: 78 },
      },
      certificatesTitle: '자격증',
      certificates: [
        { name: 'OPIc', detail: 'IH' },
        { name: 'ADsP', detail: '데이터분석준전문가' },
      ],
    },
    awards: {
      tab: '수상 내역',
      items: [
        { title: '삼성 청년 SW·AI 아카데미 15기\n관통 프로젝트', badge: '1등' },
        { title: '삼성 청년 SW·AI 아카데미 15기\n공통 프로젝트', badge: '1등' },
        { title: '삼성 청년 SW·AI 아카데미 15기\n특화 프로젝트', badge: '1등' },
      ],
    },
  },

  // 3. 기술 스택
  stack: {
    title: '기술 스택',
    legendLabel: '숙련도 점 기준',
    levels: {
      3: '주도 설계·최적화',
      2: '서비스 구현·연동',
      1: '기초 활용·보조',
    },
    defaultTip: '기술 항목에 마우스를 올리거나 선택하면 프로젝트 활용 근거를 확인할 수 있습니다.',
    categories: [
      {
        className: 'stack-lang',
        icon: 'icon-code',
        title: 'Languages',
        items: [
          {
            name: 'Python',
            icon: 'tech-python',
            level: 3,
            description: '음성·멀티모달 AI 서버 핵심 로직, 한국어 주소 복원 엔진, GPU 영상 파이프라인 주도',
          },
          {
            name: 'SQL',
            icon: 'tech-sql',
            level: 2,
            description: '642만 건물 주소 SQLite 인덱스·FTS5 튜닝, pgvector 재임베딩 백필 및 운영 DB 진단',
          },
          {
            name: 'JavaScript',
            icon: 'tech-js',
            level: 2,
            description: '영상 객체 분할 PoC 웹 UI, 실시간 관제 프로토타입 및 포트폴리오 구현',
          },
        ],
      },
      {
        className: 'stack-ai',
        icon: 'icon-agent',
        title: 'AI & Agent',
        items: [
          {
            name: 'Tool Calling',
            icon: 'tech-tool',
            level: 3,
            description: '실시간 음성·업무 LLM 위임, 중복 방지 도구 실행기 및 6단계 서버 확인 관문(G1~G6) 설계',
          },
          {
            name: 'Structured Outputs',
            icon: 'tech-json',
            level: 3,
            description: '의도 판별(Decision)·업무 위임·Gemini 종합 문서화 JSON 출력 스키마 설계 및 검증',
          },
          {
            name: 'OpenAI-compatible API',
            icon: 'tech-openai',
            level: 3,
            description: 'OpenAI Live·Responses·Decision API와 Google GenAI(Vertex 생성·GMS 임베딩) 분리 운영',
          },
          {
            name: 'LangGraph',
            icon: 'tech-langgraph',
            level: 2,
            description: 'DVA 초기 통화 상태 그래프 이전 및 1,800건 가상 통화 동등성 검증',
          },
          {
            name: 'Vector Search & Retrieval',
            icon: 'tech-rag',
            level: 2,
            description: 'OpenSearch 문장형 검색 복구, 768차원 카테고리 대표 벡터 저장소, pgvector 2,367쌍 보정',
          },
          {
            name: 'MCP',
            icon: 'tech-mcp',
            level: 2,
            description: 'MCP·Skills·Hooks로 에이전트 도구를 연결하고 반복 검증 흐름 자동화',
          },
          {
            name: 'Fine-Tuning (QLoRA)',
            icon: 'tech-tune',
            level: 1,
            description: '도메인 경량 파인튜닝 실험 및 PoC 검증',
          },
        ],
      },
      {
        className: 'stack-backend',
        icon: 'icon-server',
        title: 'Backend',
        items: [
          {
            name: 'FastAPI',
            icon: 'tech-fastapi',
            level: 3,
            description: '실시간 음성·멀티모달 AI 서버 핵심 설계·리빌드 및 비동기 추론 흐름 제어',
          },
          {
            name: 'REST API',
            icon: 'tech-rest',
            level: 3,
            description: 'AI 분석·문서화·재분류 API 설계, 중복 방지 키 및 동시성·시간 예산 제어 구현',
          },
          {
            name: 'WebSocket',
            icon: 'tech-ws',
            level: 3,
            description: '양방향 실시간 음성 세션 연결 및 전사 기반 발화 종료·동기화 제어 구현',
          },
          {
            name: 'Django',
            icon: 'tech-django',
            level: 2,
            description: 'SSAFY 15기 관통 프로젝트(1등) 백엔드 REST API 구현',
          },
        ],
      },
      {
        className: 'stack-data',
        icon: 'icon-database',
        title: 'Database & Search',
        items: [
          {
            name: 'SQLite FTS5',
            icon: 'tech-sqlite',
            level: 3,
            description: '642만 건물 로컬 주소 DB, 희소 3글자 색인 선별, 한국어 발음 정규화·가중 편집 거리 정렬',
          },
          {
            name: 'OpenSearch',
            icon: 'tech-opensearch',
            level: 2,
            description: '768차원 카테고리 벡터·낙관적 락, 인덱스 타입 오류 자동 복구 및 한국어 BM25 검색 개선',
          },
          {
            name: 'PostgreSQL',
            icon: 'tech-postgres',
            level: 2,
            description: 'pgvector 합성 재임베딩·2,367쌍 유사도 분포 보정 및 운영 DB 대조 진단',
          },
          {
            name: 'Qdrant',
            icon: 'tech-qdrant',
            level: 1,
            description: 'FAQ 검색 연동 및 외부 GPU 중지 시 서버 단독 실행 분리 패치',
          },
        ],
      },
      {
        className: 'stack-cloud',
        icon: 'icon-cloud',
        title: 'Cloud & DevOps',
        items: [
          {
            name: 'Docker',
            icon: 'tech-docker',
            level: 3,
            description: 'CUDA 12.8 멀티 모델 격리 컨테이너 및 읽기 전용 주소 DB 볼륨 구성',
          },
          {
            name: 'GCP',
            icon: 'tech-gcp',
            level: 2,
            description: 'Cloud Run GPU Job 요청형 추론·가중치 순차 로딩 및 Vertex AI 생성 연동',
          },
          {
            name: 'AWS',
            icon: 'tech-aws',
            level: 2,
            description: 'S3 사전계산 결과 저장소 연동 및 AI 서버 배포',
          },
          {
            name: 'Jenkins',
            icon: 'tech-jenkins',
            level: 2,
            description: 'AI 서버 테스트·캐시 빌드·실패 시 이전 버전 복구 배포 구성',
          },
          {
            name: 'Nginx',
            icon: 'tech-nginx',
            level: 2,
            description: 'AI 서버 리버스 프록시 및 스토리지 업로드 경로 정비',
          },
          {
            name: 'Linux',
            icon: 'tech-linux',
            level: 2,
            description: 'GPU·메모리·디스크 I/O 속도 계측, 운영 로그 분석 및 컨테이너 환경 운영',
          },
        ],
      },
      {
        className: 'stack-tools',
        icon: 'icon-tools',
        title: 'Tools',
        items: [
          {
            name: 'VS Code',
            icon: 'tech-vscode',
            level: 3,
            description: 'Python·FastAPI AI 개발, 원격 SSH·디버깅 및 확장 환경 운영',
          },
          {
            name: 'Git',
            icon: 'tech-git',
            level: 3,
            description: '브랜치 전략 및 AI 서버 리빌드 이력 관리',
          },
          {
            name: 'GitHub',
            icon: 'tech-github',
            level: 3,
            description: '저장소 형상 관리, PR 코드 리뷰 및 Pages 자동 배포 운영',
          },
          {
            name: 'GitLab',
            icon: 'tech-gitlab',
            level: 3,
            description: '프로젝트 MR 리뷰, AI 서버 배포 연동 및 협업 관리',
          },
          {
            name: 'Orca',
            icon: 'tech-orca',
            level: 3,
            description: 'git worktree 기반 다중 브랜치·병렬 에이전트 세션 운영',
          },
          {
            name: 'SourceTree',
            icon: 'tech-sourcetree',
            level: 2,
            description: '브랜치 그래프 시각화, 충돌 병합 및 커밋 히스토리 관리',
          },
          {
            name: 'Postman',
            icon: 'tech-postman',
            level: 2,
            description: 'FastAPI·업무 백엔드 REST API 엔드포인트 검증 및 요청 컬렉션 관리',
          },
          {
            name: 'Jira',
            icon: 'tech-jira',
            level: 2,
            description: '주간 Sprint 일정·이슈 관리 및 팀 KPT 회고 운영',
          },
        ],
      },
    ],
  },

  // 4. AI 활용 역량
  aiWorkflow: {
    title: 'AI 활용 역량',
    lead: '코드 작성뿐 아니라 설계 검토, 반복 점검, 커밋 기록, 병렬 브랜치 작업까지 개발 과정 전반에 AI를 활용합니다.',
    toolsLabel: '주요 AI 개발 도구 및 방법론',
    tools: [
      {
        icon: 'tech-claude',
        name: 'Claude Code · Codex · Antigravity',
        summary: '설계·구현·리뷰 역할 분담 코딩 툴',
      },
      {
        icon: 'tech-tool',
        name: 'Hermes Agent',
        summary: '장기·반복 작업 자율 에이전트 위임',
      },
      {
        icon: 'tech-mcp',
        name: 'MCP · Skill · Hook',
        summary: '외부 도구 연동 · Obsidian 커밋 기록',
      },
      {
        icon: 'tech-git',
        name: 'Orca · git worktree',
        summary: '격리된 브랜치 기반 다중 동시 작업',
      },
    ],
    statsLabel: 'AI 개발 방법론 핵심 축',
    stats: [
      {
        label: '도구 역할 분담',
        value: '코딩 툴 · 자율 에이전트',
        detail: '구현·리뷰와 장기 자율 실행 분리',
      },
      {
        label: '작업 맥락 기록',
        value: 'Hook → Obsidian',
        detail: '매 커밋 작업 내역 자동 정리·재활용',
      },
      {
        label: '병렬 브랜치 작업',
        value: 'Worktree · 오케스트레이션',
        detail: '동시 브랜치 실행과 멀티 모델 조율',
      },
    ],
    cases: [
      {
        title: '코딩 툴과 자율 에이전트 역할 분담',
        tools: 'Claude Code · Codex · Antigravity · Hermes Agent',
        body: '구현·리팩토링·설계 검토처럼 성격이 다른 작업에 **Claude Code·Codex·Antigravity**를 목적에 맞게 나눠 씁니다. 반복 점검이나 긴 탐색이 필요한 일은 **Hermes Agent** 같은 자율 에이전트에 맡기고, 저는 문제 정의와 구조 설계에 집중합니다.',
      },
      {
        title: 'MCP·Skill·Hook으로 작업 맥락 쌓기',
        tools: 'MCP · Custom Skills · Git Hook · Obsidian',
        body: '**MCP**로 외부 도구와 문서를 연결하고, 자주 쓰는 절차는 **Skill**로 정리해 두고 씁니다. 매 커밋마다 변경 내역과 판단 근거를 **Obsidian**에 자동 기록하는 **Hook**을 걸어, 다음 작업을 시작할 때 이전 맥락을 바로 불러옵니다.',
      },
      {
        title: 'Git Worktree 기반 다중 동시 작업',
        tools: 'Orca · git worktree · 병렬 에이전트 세션',
        body: '작업 폴더 하나에서 에이전트 응답을 기다리며 멈추지 않도록 **Orca**로 `git worktree` 독립 공간을 여러 개 엽니다. 구현, 디버깅, 실험을 브랜치별로 나눠 동시에 진행하고 검증이 끝난 것부터 합칩니다.',
      },
    ],
    principle: {
      label: '최근 관심사',
      body: '한 모델로 모든 일을 처리하기보다 단계에 맞는 모델을 조합하는 편이 결과가 좋습니다. 최근에는 **Herdr**와 **Antigravity**의 모델 오케스트레이션 기능으로 여러 모델을 함께 쓰는 방식을 실험하고 있습니다.',
    },
  },

  // 5. 프로젝트 공통 UI 라벨
  projectsSection: {
    title: '프로젝트',
    roleLabel: '담당',
    awardLabel: '수상',
    stackLabel: '본인 담당 주요 기술',
    detailCta: '구현 · 트러블슈팅 자세히 보기',
    nextLabel: '다음 프로젝트',
    detailUi: {
      backLabel: '포트폴리오로 돌아가기',
      closeLabel: '상세 화면 닫기',
      nav: {
        overview: '전체 구조',
        impl: '구현 내역',
        trouble: '트러블슈팅',
        retro: '기술 선택 · 회고',
      },
      implTitle: '내 구현 내역',
      implLead: '직접 설계하고 구현한 핵심 구조와 알고리즘입니다.',
      troubleTitle: '트러블슈팅',
      troubleLead: '로그와 속도 계측, DB 대조로 원인을 찾아 고친 문제들입니다.',
      outcomeLabel: '검증/성과',
      prsLabels: {
        problem: '문제',
        cause: '원인',
        solution: '해결',
        result: '결과',
      },
      prevProject: '이전 프로젝트',
      nextProject: '다음 프로젝트',
    },
  },

  // 6. 프로젝트별 데이터 (메인 요약 + 상세 구현 내역·트러블슈팅·스타일 A 도식)
  projects: [
    // =========================================================================
    // 6-1. DVA
    // =========================================================================
    {
      id: 'dva',
      title: 'DVA',
      period: '2026.10~11 · 디버(Dver) 기업 연계 · SSAFY 15기 자율 프로젝트',
      indexSummary: '실시간 음성 AI · 한국어 주소 복원',
      indexIcon: {
        className: 'index-icon-dva',
        src: './assets/dva-icon.png',
        width: 153,
        height: 153,
      },
      heroIcon: {
        src: './assets/dva-icon.png',
        width: 153,
        height: 153,
      },
      subtitle: '전화로 택배를 접수하는\n실시간 음성 AI 에이전트',
      art: {
        model: 'wave',
        ariaLabel: 'DVA 운영 콘솔 메인·통계·주문 화면과 실시간 음성 파형 3D 구성',
        fallbackSrc: './assets/dva-screen-home.jpg',
        fallbackWidth: 1100,
        fallbackHeight: 618,
        caption: '실시간 음성 파형 · DVA 운영 콘솔(메인·통계·주문)',
      },
      description:
        "디지털 물류·퀵서비스 플랫폼 '디버(Dver)' 기업 연계 프로젝트입니다. 실시간 음성 모델(gpt-live-1)이 고객과 자연스럽게 통화하고, 별도의 의도 판별 API와 한국어 주소 복원 엔진·서버 확인 관문(G1~G6)이 주문이 틀리지 않게 검증합니다.",
      role: '실시간 음성 AI 에이전트 코어 · 의도 판별(Decision) · 한국어 주소 복원 엔진',
      stack: ['gpt-live-1', 'Decision API', 'Responses API', 'SQLite FTS5', 'FastAPI'],
      gallery: {
        layout: 'desktop',
        ariaLabel: 'DVA 실제 서비스 화면',
        items: [
          {
            src: './assets/dva-screen-home.jpg',
            alt: 'DVA 운영 콘솔 홈 화면: 오늘 주문, 실시간 통화 현황, AI 상담 성능 지표',
            caption: '운영 콘솔 홈 · 실시간 통화·처리 현황',
            width: 1100,
            height: 618,
            featured: true,
          },
          {
            src: './assets/dva-screen-stats.jpg',
            alt: 'DVA 통계 화면: 접수 1건당 소요 시간, 응답 대기 시간, AI 응대 오류 및 단계별 이탈률',
            caption: 'AI 상담 통계 · 단계별 대기·이탈률',
            width: 1100,
            height: 618,
          },
          {
            src: './assets/dva-screen-orders.jpg',
            alt: 'DVA 주문 목록 화면: 전화로 접수 완료·결제 대기·취소된 배송 주문 내역',
            caption: '주문 접수 목록 · 통화 기반 자동 접수',
            width: 1100,
            height: 618,
          },
        ],
      },
      metricsLabel: 'DVA 핵심 성과 요약',
      metrics: [
        {
          label: '판별 토큰 절감 (57발화 재생)',
          value: '56.4만 → 2.1만',
          detail: '약 1/27 · 실통화 표본 40.6만 → 3.7천',
        },
        {
          label: '의도 판별 지연 (웜 P50)',
          value: '1.3초 → 251ms',
          detail: '웜 53회 P95 284ms · 최근 6발화 제한',
        },
        {
          label: '지번 로컬 조회 (P50)',
          value: '392ms → 7.7ms',
          detail: '약 51배 · v2 54/55(오답 0) · v3 상세 52/52',
        },
      ],
      caseStudy: {
        title: '전화 상담을 검증 가능한 AI 에이전트 주문으로',
        meta: '2026.10~11 · 디버(Dver) 기업 연계 · SSAFY 15기 자율 프로젝트',
        summary:
          '초기 STT·LLM·TTS 직렬 실험에서 출발해 LangGraph 단계를 거쳐 현재 v2 구조까지 실시간 음성 AI 서버와 한국어 주소 복원 엔진을 설계했습니다. 대화는 음성 모델(`gpt-live-1`)이 자연스럽게 이어가고, 의도 판별·주소 복원·주문 확정은 서버 확인 관문(`G1~G6`)이 통제하도록 역할을 나눴습니다.',
        diagram: {
          templateId: 'diagram-dva',
          title: '음성 자율 대화와 서버 안전장치의 경계',
          scrollLabel: 'DVA 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '고객 전화가 gpt-live-1로 연결되고, FastAPI 음성 에이전트 코어가 Decision API 의도 판별, 자모·레벤슈타인·FTS5 주소 복원 엔진(카카오 교차 검증), Responses priority 위임 및 도구 실행기를 제어한 뒤 서버 확인 관문(G1~G6)을 거쳐 업무 백엔드 API로 주문을 확정하는 구조도',
          caption:
            '대화는 음성 모델이 맡고, 의도 판별·주소 복원·최종 주문 확정은 서버 확인 관문(G1~G6)과 백엔드 READY 응답으로 통제합니다.',
          labels: {
            n1Title: '고객 전화',
            n1Sub: 'SIP · G.711 음성',
            n2Title: 'gpt-live-1',
            n2Sub: 'Full-Duplex · Sideband',
            n3Title: '업무 백엔드 API',
            n3Sub: '주문 확정 · 상태 저장',
            scope: 'OWNED SCOPE // VOICE AGENT CORE · NLP ADDRESS ENGINE',
            coreTitle: 'FastAPI 음성 에이전트 코어',
            coreSub: 'workflow.toml · G1~G6 · 스냅샷 재검사',
            b1Title: 'Decision API',
            b1Sub1: 'gpt-6-luna 독립 판별',
            b1Sub2: '웜 P50 251ms · 6발화',
            b2Title: '주소 복원 엔진 (v3)',
            b2Sub1: '자모·레벤슈타인·FTS5',
            b2Sub2: '∥ 카카오 음운 교차검증',
            b3Title: '위임 · 도구 실행기',
            b3Sub1: 'Responses priority 티어',
            b3Sub2: 'call_id 멱등 · Event 동기',
            edgeGate: 'GATE (G1~G6)',
          },
        },
        charts: {
          title: '의도 판별 토큰 절감과 응답 속도 개선',
          caption:
            '같은 57발화 로그 재생에서 입력 토큰이 564,141 → 21,069(약 1/27)로 줄었고, 별도 실통화 표본(2건)은 3.4~3.7천 토큰이었습니다. 웜업 후 독립 Decision API 호출(53회)은 중앙값 251ms·P95 284ms를 기록했습니다.',
          groups: [
            {
              heading: '동일 57발화 재생(S0c) 판별 입력 토큰',
              scale: ['0', '60만 토큰'],
              bars: [
                { label: '기존 · 전사 조각마다 세션 호출', value: '56.4만', width: '94%' },
                { label: '개선 · 말끝 감지 후 독립 호출', value: '2.1만', width: '3.5%' },
              ],
            },
            {
              heading: '의도 판별 응답 지연 (중앙값 P50)',
              scale: ['0ms', '1,500ms'],
              bars: [
                { label: '기존 · responses.create 분류', value: '1,300ms', width: '86.7%' },
                { label: '개선 · 독립 Decision API (웜 53회)', value: '251ms', width: '16.7%' },
              ],
            },
          ],
        },
        implementations: [
          {
            title: '고정 42노드에서 "AI 자율 대화 + 서버 확인 관문(G1~G6)"으로 구조 전환',
            summary:
              '초기 LangGraph 42노드 고정 흐름(가상 1,800통화·41,064행동 검증)은 고객이 말 순서를 바꾸거나 되묻기만 해도 대화가 막혔습니다. 이를 풀기 위해 말은 음성 모델이 이끌고 상태 변경과 주문 확정은 서버가 통제하는 v2 구조로 다시 설계했습니다.',
            points: [
              '**정책 파일 하나로 규칙 통일(`policy/workflow.toml`)**: 음성 지시문, 업무 위임 규칙, 의도 판별 질문 세트를 한 파일에서 함께 생성합니다. 관리자 말투(페르소나)와 핵심 업무 안전 규칙을 분리해 프롬프트가 서버 규칙과 어긋나는 문제를 막았습니다.',
              '**6단계 확인 관문(`G1~G6`)과 확정 직전 재검사**: 외부 의존성이 없는 순수 상태 모델(`app/domain`) 위에 대기 ID·필드 버전·질문 시점·신뢰도·통화 상태·위임 완료를 점검하는 6단계 관문과 확정 직전 재검사를 넣었습니다.',
              '**중복 방지 도구 실행과 버전 충돌 차단**: 도구 호출마다 `call_id` 중복 실행 방지(멱등) 캐시와 필드 버전 대조를 적용해, 비동기로 늦게 돌아온 주소 보정 결과가 최신 상태를 덮어쓰지 않게 막았습니다.',
            ],
            outcome: '불필요한 상태 조회 **4/10 → 0/10** 감소, 개발 단계 회귀 테스트 **680~936개** 구간 검증',
            diagram: {
              type: 'cleanHub',
              ariaLabel: 'gpt-live-1 실시간 음성 입력이 workflow.toml과 6단계 관문(G1~G6)을 갖춘 FastAPI AI 코어를 거쳐 Decision API, 주소 복원 엔진, 업무 백엔드 API로 연결되는 구조도',
              input: {
                title: 'gpt-live-1',
                sub: ['실시간 음성 통화', '말끝 800ms 감지'],
              },
              hub: {
                title: 'FastAPI AI 코어',
                sub: ['workflow.toml 규칙 통일', '관문 G1~G6 · 멱등 캐시'],
                tone: 'own',
              },
              outputs: [
                { title: 'Decision API', sub: '의도 판별 · 251ms', tone: 'own' },
                { title: '주소 복원 엔진', sub: '잠금 밖 병렬 · v3', tone: 'own' },
                { title: '업무 백엔드 API', sub: 'READY 응답 확정', tone: 'ok' },
              ],
            },
          },
          {
            title: '한국어 발음 규칙·가중 레벤슈타인·FTS5 희소 Trigram 주소 복원 (v1→v3)',
            summary:
              '전화 음질(G.711) 때문에 도로명·지번·건물명이 자주 잘못 받아적혔습니다. 한국어 발음 정규화, 가중 편집 거리(Levenshtein), SQLite 희소 3글자 색인, 카카오 병렬 교차 검증을 3단계(v1→v3)로 직접 구현해 주소를 복원했습니다.',
            points: [
              '**자모 분해(`0xAC00`)와 한국어 발음 정규화(`phonetic.py`)**: 연음(`인의동→이늬동`), `ㅢ→ㅣ`, 비음화·된소리 같은 한국어 발음 변화를 자모 단위로 통일했습니다. 그 위에서 **가중 레벤슈타인 거리(`lev(canon) + 0.3·lev(raw)`)**를 계산하고, 길이 차이가 큰 후보는 미리 제외해 속도를 높였습니다.',
              '**숫자 발음 비교와 희소 Trigram 검색(`gazetteer.py`)**: 건물번호(`211→"이백십일"`)와 도로명 숫자(`2-1로→이일로`)도 발음으로 비교합니다. 642만 건물 DB에서는 `fts5vocab` 빈도표를 보고 드물게 나오는 3글자 조합(희소 Trigram)만 골라 `bm25` 상위 200개 후보를 빠르게 뽑습니다.',
              '**카카오 병렬 검증과 상세주소 서버 분리(v3)**: 로컬 검색과 카카오 API를 동시에 호출(주소 3.0초·도구 3.5초 제한)해 도로명 발음이 맞는지 교차 확인합니다. LLM이 자주 틀리던 기본/상세주소 분리와 한글 숫자 변환(`numbers.py`)도 서버 DB 판정으로 옮겼습니다.',
            ],
            outcome:
              '자체 평가셋 v1 **106/106**(미존재 15/15), v2 **54/55**(오답 0·되묻기 10/10), v3 기본 **48/49**·상세 분리 **52/52**·수사 **17/17**',
            diagram: {
              type: 'cleanFlow',
              ariaLabel: '인의동 2-1로 오인식 입력이 발음 정규화, SQLite FTS5 희소 3글자 검색, 가중 레벤슈타인·카카오 교차 검증을 거쳐 신정이펜1로로 확정되는 흐름도',
              steps: [
                { num: '01', title: '"인의동 2-1로"', sub: ['전화 음질 오인식', '입력 수신'], tone: 'warn' },
                { num: '02', title: '발음 정규화', sub: ['자모 분해·연음', '인의 → 이니'], tone: 'own' },
                { num: '03', title: 'FTS5 희소 색인', sub: ['642만 건물 DB', 'BM25 상위 200'], tone: 'own' },
                { num: '04', title: '신정이펜1로', sub: ['가중 거리 1위', '카카오 교차 검증'], tone: 'ok' },
              ],
              note: '가중 거리 = lev(정규화) + 0.3·lev(원문)  ·  v2 54/55(오답 0) · v3 상세 분리 52/52',
            },
          },
          {
            title: '실시간 의도 판별(Decision API) 조건부 호출과 최근 대화 문맥 제한',
            summary:
              '통화 도중 고객의 동의·거절·정정·업무 전환을 빠르고 저렴하게 판별하기 위해, 필요한 순간에만 최근 대화 일부를 잘라 보내는 독립 Decision API 호출 구조를 설계했습니다.',
            points: [
              '**필요한 턴에만 단건 호출**: 확인·정정·전환처럼 서버 판단이 꼭 필요한 턴에만 말끝 대기(`800ms`) 후 `decisions.create`(`gpt-6-luna`)를 한 번 호출합니다. 일반 대화에서는 호출을 건너뛰어 지연을 없앴습니다.',
              '**최근 6발화·3,000자 제한 문맥**: 통화 전체 기록 대신 최근 완료된 6발화(최대 3,000자, 개인정보 제외)와 현재 질문에 꼭 필요한 상태 값만 JSON 스키마로 전달해 토큰 낭비와 오판을 줄였습니다.',
              '**실제 통화 로그 재현 검증(Shadow Replay)**: 과거 49통화·533발화 로그를 그대로 다시 돌려보며 프롬프트, 타임아웃(`1,500ms`), 문맥 길이를 조정해 놓치는 비율과 불필요한 호출(오탐)의 균형을 맞췄습니다.',
            ],
            outcome: '49통화 533발화 로그 재현 재현율 **0.81 → 0.84** · 오탐 **<7%**, 웜 호출(53회) **P50 251ms / P95 284ms**',
            diagram: {
              type: 'cleanFlow',
              ariaLabel: '말끝 800ms 감지 후 최근 6발화 제한 문맥으로 Decision API를 단건 호출해 도메인 관문에 반영하고 533발화 로그 재현으로 검증하는 흐름도',
              steps: [
                { num: '01', title: '말끝 800ms', sub: ['선택형 턴만 선별', '일반 대화 생략'] },
                { num: '02', title: '6발화 제한', sub: ['최대 3,000자', '최소 상태 전달'], tone: 'own' },
                { num: '03', title: 'Decision API', sub: ['gpt-6-luna 단건', '웜 P50 251ms'], tone: 'own' },
                { num: '04', title: '관문 반영·검증', sub: ['533발화 재현 0.84', '오탐 < 7%'], tone: 'ok' },
              ],
              note: '웜 호출 53회 단독 지연 P50 251ms / P95 284ms  ·  49통화 533발화 로그 재현 검증',
            },
          },
        ],
        troubleshooting: [
          {
            title: '판별 토큰 1/27 절감과 응답 지연 19.7초 → 3.1초 단축',
            problem:
              '57발화 기준 판별 토큰이 **56.4만**까지 불어났고, 고객 말이 끝난 뒤 응답까지 **19.7초**가 걸렸습니다.',
            cause:
              '말이 끝나기 전 들어오는 조각(`delta`)마다 전체 대화를 반복 전송했고, 일반 등급 API 대기와 느린 분류 모델(1.3초)이 겹쳤습니다.',
            solution:
              '의도 판별은 발화가 끝난 뒤 **최근 6발화만** 보내는 독립 Decision API로 분리하고, 업무 위임에는 `priority` 등급을 적용했습니다.',
            result:
              '판별 토큰 **56.4만 → 2.1만**(1/27, 실통화 3.4~3.7천), 응답 지연 **19.7초 → 3.1초**, 의도 판별 **251ms**(웜 P50)로 줄였습니다.',
            diagram: {
              type: 'compare',
              ariaLabel: '의도 판별 입력 토큰을 56.4만에서 2.1만으로 1/27 줄이고, 업무 위임 응답 지연을 19.7초에서 3.1초로 84% 단축한 비교 차트',
              rows: [
                {
                  title: '의도 판별 입력 토큰 (57발화)',
                  headline: '56.4만 → 2.1만',
                  delta: '1/27',
                  before: { label: '기존 · 발화 도중 매번 호출', value: '56.4만', pct: 100 },
                  after: { label: '개선 · 말끝 후 최근 6발화', value: '2.1만', pct: 3.7 },
                },
                {
                  title: '업무 위임 응답 시간 (말끝 → 응답)',
                  headline: '19.7초 → 3.1초',
                  delta: '−84%',
                  before: { label: '기존 · 일반 등급 대기', value: '19.7초', pct: 100 },
                  after: { label: '개선 · Priority + 독립 API', value: '3.1초', pct: 15.7 },
                },
              ],
            },
          },
          {
            title: '32초 침묵·도구 순서 충돌과 정규식 오탐 해소',
            problem:
              '주문 확정 직후 **32초 침묵**이나 인사 도중 끊김이 생겼고, 276통화 기록에서 AI 발화 정규식 검사가 **26회** 작동하며 정상 안내까지 번복했습니다.',
            cause:
              '무음이 섞인 오디오 신호를 발화 중으로 오인해 종료가 밀렸고, 의도 판별이 끝나기 전에 도구가 먼저 돌며 상태가 꼬였습니다.',
            solution:
              '종료 기준을 텍스트 전사(`output_transcript.delta`)로 바꾸고 `Runtime.deciding` 대기 게이트를 넣었습니다. 정규식 검사는 없애고 백엔드 `status=READY`로만 완료를 확정했습니다.',
            result:
              '무음 오인·도구 선행 충돌·정규식 오탐 경로를 모두 제거하고, 114통화 로그 분석으로 확인 대기 누락까지 보완했습니다.',
            diagram: {
              type: 'beforeAfter',
              ariaLabel: '무음 오디오 종료 오인, 판별 전 도구 실행, 정규식 사후 판정을 텍스트 전사 종료, Runtime.deciding 게이트, 백엔드 READY 확정으로 개선한 대비 도식',
              beforeLabel: '기존 문제',
              afterLabel: '개선 구조',
              rows: [
                {
                  before: '무음 포함 오디오 신호 기준',
                  beforeSub: '32초 침묵 · 마무리 인사 잘림',
                  after: '텍스트 전사(transcript) 기준',
                  afterSub: '발화 종료 시점 정확히 감지',
                },
                {
                  before: '판별 반영 전 도구 선행 실행',
                  beforeSub: '상태 순서 충돌 발생',
                  after: 'Runtime.deciding 대기 게이트',
                  afterSub: 'asyncio.Event로 판별 후 실행',
                },
                {
                  before: 'AI 발화 정규식 사후 판정',
                  beforeSub: '276통화 중 26회 오탐',
                  after: '백엔드 status=READY 확정',
                  afterSub: '서버 응답으로만 주문 완료',
                },
              ],
            },
          },
          {
            title: '70만 건물명 검색 65% 단축과 로컬 지번 51배 가속',
            problem:
              '전국 70만 건물명 검색을 붙이자 조회 속도가 **525ms**로 5배 느려졌고, 로컬 지번 조회도 **392ms**가 걸렸습니다.',
            cause:
              'FTS5 쿼리가 흔한 3글자 조합까지 전부 읽어 디스크 I/O가 급증했고, 지번 조회는 819만 행 테이블을 인덱스 없이 풀스캔하고 있었습니다.',
            solution:
              '`fts5vocab` 빈도표에서 드문 3글자 조합만 5만 건 예산 안으로 골라 조회하고, 지번·도로 테이블에 복합 인덱스와 스레드별 읽기 전용 연결을 적용했습니다.',
            result:
              'FTS5 조회 **525ms → 181ms**(−65.5%, v1 106/106 유지), 로컬 지번 **392ms → 7.7ms**(약 51배, 카카오 146건 대조 불일치 0)로 개선했습니다.',
            diagram: {
              type: 'compare',
              ariaLabel: '70만 건물명 FTS5 조회를 525ms에서 181ms로 65% 단축하고, 로컬 지번 조회를 392ms에서 7.7ms로 51배 가속한 비교 차트',
              rows: [
                {
                  title: '70만 건물명 FTS5 조회 (P95)',
                  headline: '525ms → 181ms',
                  delta: '−65%',
                  before: { label: '기존 · 전체 3글자 조합 스캔', value: '525ms', pct: 100 },
                  after: { label: '개선 · 희소 3글자 예산 선별', value: '181ms', pct: 34.5 },
                },
                {
                  title: '819만 행 로컬 지번 조회 (P50)',
                  headline: '392ms → 7.7ms',
                  delta: '51배',
                  before: { label: '기존 · 무인덱스 풀스캔', value: '392ms', pct: 100 },
                  after: { label: '개선 · 복합 인덱스·RO 연결', value: '7.7ms', pct: 2.0 },
                },
              ],
            },
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '직렬 STT→LLM→TTS 대신 실시간 음성 모델(`gpt-live-1`)을 택해 자연스러운 끼어들기와 짧은 응답을 확보했습니다. 초기 42노드 고정 흐름을 버리고 "대화는 AI 자율, 주문 확정은 서버 관문(`G1~G6`)"으로 역할을 나눴으며, LLM이 약한 한국어 주소 오인식과 상세 분리는 로컬 발음·FTS5 엔진과 카카오 병렬 검증으로 떼어내 정확도와 속도를 함께 챙겼습니다.',
          },
          {
            title: '회고와 개선 방향',
            body: 'AI에게 모든 대화 순서를 강제하면 실제 통화의 변수에 막히고, 전부 맡기면 주문 사고로 이어진다는 점을 리빌드 과정에서 체감했습니다. 다만 서버가 주문을 막아도 음성 모델의 잘못된 안내를 재생 전에 완전히 멈추는 데는 한계가 있고, 같은 도로에 실제로 존재하는 다른 건물번호 오인식은 DB만으로 걸러낼 수 없습니다. 앞으로는 발화 검증 계층 보강과 과거 배송 이력 기반 주소 우선순위 정렬로 오인식과 오안내를 더 줄여야 합니다.',
          },
        ],
      },
    },

    // =========================================================================
    // 6-2. MOTIF
    // =========================================================================
    {
      id: 'motif',
      title: 'MOTIF',
      period: '2026.08~09 · SSAFY 15기 특화 프로젝트 1등',
      indexSummary: '영상 AI 분할 · GPU 추론 최적화',
      indexIcon: {
        className: 'index-icon-motif',
        src: './assets/motif-mark.png',
        width: 256,
        height: 256,
      },
      heroIcon: {
        src: './assets/motif-logo.png',
        width: 800,
        height: 203,
      },
      subtitle: '서로 다른 공간에서 촬영한 아티스트와 팬의 챌린지를\n 자연스럽게 합성하고 공유하는 숏폼 플랫폼',
      art: {
        model: 'layers',
        ariaLabel: 'MOTIF 홈 피드, 챌린지 슬롯 선택(중앙), 모티프 아티스트 패스 실제 앱 화면 3D 구성',
        fallbackSrc: './assets/motif-ui-challenge.jpg',
        fallbackWidth: 496,
        fallbackHeight: 1080,
        caption: '홈 피드 · 챌린지 슬롯 선택 · 모티프 아티스트 패스',
      },
      description:
        '서로 다른 공간에서 촬영한 아티스트와 팬의 영상을 자연스럽게 합성하는 서비스입니다. SAM 2.1·MatAnyone 영상 인물 분할 PoC부터 여러 영상 AI 모델의 Cloud Run GPU 서비스화, 가중치 로딩·CPU 프레임 보정 속도 최적화까지 맡았습니다.',
      role: '영상 객체 분할 PoC · 멀티 모델 GPU 파이프라인 서비스화 · 추론/보정 최적화',
      stack: ['SAM 2.1', 'MatAnyone', 'SVOR', 'RelightVid', 'GVHMR', 'Cloud Run GPU'],
      award: 'SSAFY 15기 특화 프로젝트 1등',
      gallery: {
        layout: 'mobile',
        ariaLabel: 'MOTIF 실제 서비스 화면',
        items: [
          {
            src: './assets/motif-ui-home.jpg',
            alt: 'MOTIF 홈 피드 화면: 합성된 댄스 챌린지 영상 피드와 아티스트 목록',
            caption: '홈 피드 · 합성 영상 탐색',
            width: 496,
            height: 1080,
          },
          {
            src: './assets/motif-ui-challenge.jpg',
            alt: 'MOTIF 챌린지 슬롯 선택 화면: 아티스트 영상에서 합성에 참여할 인물 위치 선택',
            caption: '챌린지 슬롯 선택 · 인물 합성 위치 지정',
            width: 496,
            height: 1080,
            featured: true,
          },
          {
            src: './assets/motif-ui-motif.jpg',
            alt: 'MOTIF 아티스트 패스 화면: 아티스트별 영상 에셋과 챌린지 참여 화면',
            caption: '아티스트 패스 · 영상 에셋 선택',
            width: 496,
            height: 1080,
          },
        ],
      },
      metricsLabel: 'MOTIF 핵심 성과 요약',
      metrics: [
        {
          label: 'SVOR 가중치 로딩',
          value: '29.3분 → 1.9분',
          detail: '−93.5% · 2인 사전계산 49분 40초 완주',
        },
        {
          label: '춤보정 CPU 병렬화',
          value: '815초 → 146초',
          detail: '~5.6배 · compose −33.3% (시험 10.2배)',
        },
        {
          label: '분할 PoC 원본 보존',
          value: 'PSNR = ∞',
          detail: '마스크 외부 100% · MPS 약 71ms · H200 20fps',
        },
      ],
      caseStudy: {
        title: '연구용 멀티 모델 영상 AI를 요청형 GPU 서비스로',
        meta: '2026.08~09 · SSAFY 15기 특화 프로젝트 1등',
        summary:
          '서로 다른 공간에서 촬영한 아티스트와 팬의 영상을 자연스럽게 합성하는 영상 AI 서비스입니다. 프로젝트 초기에 클릭 기반 영상 인물 분리·제거 PoC를 검증했고, 여러 영상 AI 모델(SVOR·GVHMR·RelightVid)을 Cloud Run 요청형 GPU Job으로 서비스화하면서 가중치 로딩 병목과 CPU 프레임 보정 병목을 직접 계측해 해결했습니다.',
        diagram: {
          templateId: 'diagram-motif',
          title: '배경 사전계산(Job 1)과 요청 시 GPU 합성(Job 2) 분리',
          scrollLabel: 'MOTIF 구조도 · 가로 스크롤 가능',
          ariaLabel:
            'CHALLENGE 오프라인 사전계산 단계에서 GPU Job 1이 SVOR과 light_worker로 아티스트 배경 분석과 인페인팅을 49분 40초 내 1회 선계산해 S3 precomputed에 저장하고, 온라인 요청 단계에서 Cloud Run GPU Job 2가 seq_load 순차 RAM 로딩, Farneback 18워커 춤보정 병렬화, GVHMR 3D 포즈 및 RelightVid 합성을 실행해 QC 검증 후 S3 results에 저장하는 구조도',
          caption:
            'CHALLENGE 모드에서 반복되는 아티스트 배경 분석·인페인팅은 사전계산(Job 1)으로 분리하고, 요청 시 실행(Job 2)은 가중치 순차 로딩과 CPU 병렬화로 동일 입력 처리 시간을 38.69분 → 25.82분(−33.3%)으로 줄였습니다.',
          labels: {
            offlineLabel: 'OFFLINE PRECOMPUTE // 배경 분석 · 인페인팅 1회 선계산 (CHALLENGE)',
            n1Title: '아티스트 원본',
            n1Sub: '기준 영상 · 인물 분리',
            n2Title: 'GPU Job 1 · 사전계산',
            n2Sub: 'SVOR · light_worker · 49m40s',
            n3Title: 'S3 precomputed/',
            n3Sub: '배경·깊이·포즈·조명 캐시',
            onlineLabel: 'ONLINE ON-DEMAND // 요청 시 GPU 추론 · 춤보정 · 합성 (JOB 2)',
            extTitle: 'Job 요청 계약',
            extSub: 'CHALLENGE / MOTIF 분기',
            fanTitle: '사용자 원테이크',
            fanSub: '인물 추적 · S3 raw/',
            scope: 'OWNED SCOPE // GPU 서빙 · 추론 최적화',
            job2Title: 'Cloud Run GPU Job 2',
            job2Sub1: 'seq_load 순차 RAM 로딩',
            job2Sub2: 'Farneback 18워커 (815→146s)',
            job2Sub3: 'GVHMR 3D포즈 · RelightVid',
            job2Sub4: 'compose 내부 38.7→25.8분',
            resTitle: 'S3 results/',
            resSub: 'QC 검증 MP4 출력',
          },
        },
        charts: {
          title: 'GPU 가중치 로딩과 CPU 프레임 보정 속도 개선',
          caption:
            'Cloud Run GPU 실행 로그 계측 기준입니다. SVOR(1인 9청크) 전체는 44분 → 13분, light_worker(22분 → 2.6분)까지 적용해 2인 오프라인 사전계산을 49분 40초에 완주했습니다. 동일 입력 compose 내부 처리는 2,321.3초 → 1,548.9초(−33.3%)로 줄었습니다.',
          groups: [
            {
              heading: 'SVOR Transformer 가중치 로딩 (6.66GiB, GCS FUSE)',
              scale: ['0분', '30분'],
              bars: [
                { label: '기존 · 랜덤 mmap 접근 로딩', value: '29.3분', width: '97.7%' },
                { label: '개선 · 순차 RAM 읽기 패치(seq_load)', value: '1.9분', width: '6.3%' },
              ],
            },
            {
              heading: '춤보정 프레임 처리 (실서비스 v30 → v31)',
              scale: ['0초', '900초'],
              bars: [
                { label: '기존 · Farneback 단일 스레드 직렬', value: '815.3초', width: '90.6%' },
                { label: '개선 · spawn 멀티워커 병렬화(18워커)', value: '145.8초', width: '16.2%' },
              ],
            },
          ],
        },
        implementations: [
          {
            title: '클릭 기반 영상 인물 분리·매팅·제거 GPU PoC (SAM 2.1 · MatAnyone)',
            summary:
              '본 파이프라인을 만들기 전에, 영상 속 원하는 인물만 클릭해 추적·분리·제거하면서도 배경 원본 화질을 그대로 지키는 GPU PoC(`SAM2_for_GPUserver`)를 직접 구현하고 성능을 측정했습니다.',
            points: [
              '**여러 분할·매팅 모델 연동과 상태 유지**: 특정 인물을 클릭해 지정할 수 없는 YOLO26 대신 `SAM 2.1 Base+`, `EfficientTAM-S`, `EdgeTAM`, `MatAnyone`, `ProPainter` 어댑터를 붙였습니다. 세션별 `inference_state`를 유지해 Apple MPS 단일 클릭 **약 71ms**, H200 720p60 순수 추적 **20fps**를 측정했습니다.',
              '**프레임 누적 오차 자동 교정(`EfficientTAM-S → MatAnyone`)**: 영상이 길어질수록 매팅 경계가 흐려지는 현상을 막기 위해, 매 프레임 IoU 저하·마스크 소실·면적 급변이나 60프레임 주기가 감지되면 MatAnyone 메모리를 자동 초기화했습니다.',
              '**경계 처리 분리와 원본 화질 보존**: 인물 분리(`erode`)와 제거(`dilate`)의 경계 처리를 나누고, 저해상도 추론 결과를 마스크 영역만 원본 해상도에 덧입혀 PoC 중간 합성 기준 마스크 바깥 픽셀을 100% 보존(`PSNR = ∞`)했습니다.',
            ],
            outcome: 'PoC 마스크 외부 **PSNR = ∞**(원본 픽셀 100% 보존), MPS 단일 클릭 **약 71ms**, H200 순수 추적 **20fps**',
            diagram: {
              type: 'cleanFlow',
              ariaLabel: '인물 클릭 좌표가 SAM 2.1 저해상도 추적, MatAnyone 자동 교정, 원본 해상도 알파 합성을 거쳐 마스크 외부 PSNR 무한대 원본 보존 출력으로 이어지는 흐름도',
              steps: [
                { num: '01', title: '인물 클릭', sub: ['대상·제외 지정', 'MPS 약 71ms'] },
                { num: '02', title: '영상 추적', sub: ['SAM 2.1 / ETAM', 'H200 20fps'], tone: 'own' },
                { num: '03', title: 'MatAnyone 교정', sub: ['IoU·면적 급변 감지', '60f 메모리 리셋'], tone: 'own' },
                { num: '04', title: '원본 알파 합성', sub: ['erode·dilate 분리', '외부 PSNR = ∞'], tone: 'ok' },
              ],
              note: 'IoU 저하·면적 급변·60프레임 주기 자동 리셋  ·  마스크 바깥 픽셀 100% 원본 보존',
            },
          },
          {
            title: '연구용 멀티 모델 영상 AI 파이프라인의 요청형 GPU Job 서비스화',
            summary:
              '노트북에서 수동으로 돌리던 여러 영상 AI 모델(SVOR · GVHMR · RelightVid · DWPose · SAM 2)을 격리된 실행 환경과 요청별 분기 구조로 묶어, 요청이 올 때만 켜지는 Cloud Run GPU Job으로 이식했습니다.',
            points: [
              '**`CHALLENGE` 사전계산 분리와 `MOTIF` 경량 분기**: CHALLENGE는 아티스트 배경 분석·인페인팅을 오프라인 Job 1으로 미리 계산해 S3에 저장하고, 합성(Job 2)에서는 배경 재인페인팅을 껐습니다(`background_inference=disabled`). 단일 배경 합성인 `MOTIF`는 SVOR·GVHMR을 건너뛰도록 분기했습니다.',
              '**모델별 가상환경 격리와 CUDA 12.8 공용 이미지**: 서로 충돌하는 패키지 버전을 모델별 전용 venv(메인·SVOR·GVHMR·RelightVid)로 분리했습니다. CUDA 12.8 기반 Hopper·Blackwell 공용 이미지(`pytorch3d`, static ffmpeg ≥5.1)를 만들고 대형 가중치는 GCS FUSE로 외부 마운트했습니다.',
              '**합성 파이프라인 이식과 입력 규칙 통일**: 저주파 조명 전달, GVHMR 3D 자세·발 접지 정렬, 깊이 가림 처리 모듈을 서비스 요청 형식에 맞게 이식하고, 여러 사람이 찍힌 영상에서도 가장 신뢰도가 높은 인물을 고르도록 정책을 맞췄습니다.',
            ],
            outcome: '요청형 GPU 실행 구조 구축, `CHALLENGE` 배경 재인페인팅 0회 및 Hopper·Blackwell 공용 서빙 확보',
            diagram: {
              type: 'cleanHub',
              ariaLabel: 'CHALLENGE 사전계산과 MOTIF 경량 요청이 모델별 격리 venv와 CUDA 12.8을 갖춘 Cloud Run GPU Job을 거쳐 S3 최종 MP4 출력으로 이어지는 구조도',
              inputs: [
                { title: 'CHALLENGE 사전계산', sub: '배경 1회 · S3 저장', tone: 'own' },
                { title: 'MOTIF 경량 경로', sub: 'SVOR·GVHMR 생략' },
              ],
              hub: {
                title: 'Cloud Run GPU Job',
                sub: ['모델별 venv 격리', 'CUDA 12.8 · GCS FUSE'],
                tone: 'own',
              },
              outputs: [
                { title: '배경 재인페인팅 0회', sub: '사전계산 결과 재사용', tone: 'own' },
                { title: 'S3 최종 MP4 · QC', sub: '멈춤·검은화면 0/0', tone: 'ok' },
              ],
            },
          },
          {
            title: '공통 순차 RAM 로딩(seq_load.py), 멀티워커 보정 & 출력 자동 검수(QC)',
            summary:
              '대형 모델 가중치 로딩 병목과 CPU 후처리 병목을 개별 모델 코드를 고치지 않고 공통 실행 계층으로 묶어 해결했으며, 완성된 영상의 오류를 자동 검사하는 QC 절차를 넣었습니다.',
            points: [
              '**공통 순차 로딩 모듈(`seq_load.py`)**: SVOR에서 효과가 검증된 순차 읽기 패치를 `safetensors.torch.load_file`·`torch.load` 공통 모듈로 정리했습니다. 중복 적용해도 안전하게 만들어 SVOR·RelightVid·GVHMR에 일괄 적용했습니다.',
              '**CUDA 충돌 없는 `spawn` 멀티워커 병렬화**: GPU를 쓰는 부모 프로세스에서 `fork`할 때 생기는 충돌을 피하려고 `spawn` 방식(최대 18워커, 워커당 OpenCV·BLAS 1스레드 제한)으로 Farneback 프레임 보정을 병렬화했습니다.',
              '**결과 영상 자동 검수(QC)**: 합성이 끝나면 프레임 수·해상도·FPS·오디오 일치 여부와 멈춤·검은 화면(freeze/black 0/0)을 자동으로 확인해 손상된 결과물이 저장되지 않게 막았습니다.',
            ],
            outcome: '가중치 로딩 SVOR **29.3→1.9분**·`light_worker` **22→2.6분**, compose 내부 처리 **2,321.3→1,548.9초(−33.3%)**',
            diagram: {
              type: 'cleanHub',
              ariaLabel: 'GCS FUSE 대형 가중치와 추론 프레임이 공통 GPU 런타임의 순차 RAM 로딩과 spawn 18워커 병렬화를 거쳐 가중치 로딩 단축, 춤보정 5.6배 가속, 출력 자동 검수로 이어지는 구조도',
              inputs: [
                { title: 'GCS FUSE 가중치', sub: '6.66GiB safetensors' },
                { title: '추론 프레임 보정', sub: 'Farneback CPU 병목' },
              ],
              hub: {
                title: '공통 GPU 런타임',
                sub: ['seq_load 순차 RAM', 'spawn 18워커·1스레드'],
                tone: 'own',
              },
              outputs: [
                { title: 'SVOR · light_worker', sub: '29.3→1.9분 · 22→2.6분', tone: 'ok' },
                { title: '춤보정 CPU 병렬', sub: '815.3초 → 145.8초', tone: 'ok' },
                { title: '출력 자동 검수(QC)', sub: 'freeze·black 0/0', tone: 'own' },
              ],
            },
          },
        ],
        troubleshooting: [
          {
            title: '6.66GiB 가중치 로딩 93.5% 단축으로 60분 타임아웃 해결',
            problem:
              'Cloud Run GPU Job 실행 한도(60분) 안에서 2인 사전계산이 **약 85분** 걸려 계속 타임아웃됐습니다.',
            cause:
              '단계별 시간을 재 보니 실제 GPU 추론은 3.55분뿐이었고, GCS FUSE 위 6.66GiB 가중치를 랜덤(`mmap`)으로 읽는 로딩이 **29.3분**을 차지했습니다.',
            solution:
              '1차 옵션 변경과 2차 `tmpfs` 복사(용량 초과) 실패 뒤, `safetensors` 로더를 가로채 RAM으로 한 번에 순차 읽기(`io.BytesIO`)하는 공통 패치를 적용했습니다.',
            result:
              'SVOR 로딩 **29.3분 → 1.9분**(−93.5%), `light_worker` **22분 → 2.6분**으로 줄어 2인 사전계산을 **49분 40초**에 완주했습니다.',
            diagram: {
              type: 'compare',
              ariaLabel: 'SVOR 가중치 로딩을 29.3분에서 1.9분으로 93.5% 단축하고, 2인 사전계산 전체를 85분 타임아웃에서 49분 40초 완주로 개선한 비교 차트',
              rows: [
                {
                  title: 'SVOR 가중치 로딩 (6.66GiB)',
                  headline: '29.3분 → 1.9분',
                  delta: '−93.5%',
                  before: { label: '기존 · GCS FUSE 랜덤 mmap', value: '29.3분', pct: 100 },
                  after: { label: '개선 · RAM 순차 읽기 패치', value: '1.9분', pct: 6.5 },
                },
                {
                  title: '2인 사전계산 전체 (한도 60분)',
                  headline: '~85분 → 49분 40초',
                  delta: '한도 통과',
                  before: { label: '기존 · 60분 초과 타임아웃', value: '~85분', pct: 100 },
                  after: { label: '개선 · 전 모델 순차 로딩 적용', value: '49분 40초', pct: 58.4 },
                },
              ],
            },
          },
          {
            title: '춤보정 CPU 병렬화로 5.6배 가속 & 픽셀 100% 일치 검증',
            problem:
              '합성 실행에서 춤보정 단계 혼자 **815.3초(13.6분)**를 차지했고, 병렬화 시 영상 결과가 달라질 위험이 있었습니다.',
            cause:
              '직접 계측해 보니 포즈 모델(DWPose)은 GPU에서 14ms로 정상이었고, 21개 vCPU 중 **1코어만** 쓰는 OpenCV Farneback 루프가 병목이었습니다.',
            solution:
              'CUDA 충돌을 피하는 `spawn` 멀티프로세싱(최대 18워커, 워커당 1스레드)으로 바꾸고, 90프레임 시험 출력 **PNG 180장의 SHA-256 해시**를 1:1 대조했습니다.',
            result:
              '실서비스 춤보정 **815.3초 → 145.8초**(5.6배), 전체 합성 **38.7분 → 25.8분**(−33.3%)으로 줄였고 PNG 180장 해시가 100% 일치했습니다.',
            diagram: {
              type: 'compare',
              ariaLabel: '실서비스 춤보정을 815.3초에서 145.8초로 5.6배 단축하고 동일 입력 전체 합성을 38.7분에서 25.8분으로 33% 단축한 비교 차트',
              rows: [
                {
                  title: '춤보정 프레임 처리 (실서비스)',
                  headline: '815.3초 → 145.8초',
                  delta: '5.6배',
                  before: { label: '기존 · 단일 스레드 직렬', value: '815.3초', pct: 100 },
                  after: { label: '개선 · spawn 18워커 병렬', value: '145.8초', pct: 17.9 },
                },
                {
                  title: '동일 입력 전체 합성 (compose)',
                  headline: '38.7분 → 25.8분',
                  delta: '−33%',
                  before: { label: '기존 · 직렬 보정 포함', value: '38.7분', pct: 100 },
                  after: { label: '개선 · PNG 180장 해시 일치', value: '25.8분', pct: 66.7 },
                },
              ],
            },
          },
          {
            title: '디스크 초과·고정 카메라 포즈 오류·투명 채널 검증 해결',
            problem:
              '실행 중 ffmpeg가 `BrokenPipe`로 멈추고, 고정 카메라 영상에서 GVHMR이 `None.matrix` 오류로 중단됐으며, 투명 WebM이 불투명으로 잘못 판정됐습니다.',
            cause:
              '메모리는 77GB 여유였으나 output 3Gi 디스크가 찼고, 움직임이 적은 영상에서 상대 포즈가 `None`이 됐으며, 기본 VP9 디코더가 투명 채널을 무시했습니다.',
            solution:
              'output을 **16Gi 메모리 볼륨**으로 옮기고 static ffmpeg를 넣었습니다. GVHMR `None` 포즈는 `4×4` 기본 행렬로 넘기고, WebM 검증은 `libvpx-vp9` 기준으로 고쳤습니다.',
            result:
              '인코딩 중단과 고정 카메라 포즈 오류를 없애고, 투명 WebM 알파 검증 기준을 바로잡았습니다.',
            diagram: {
              type: 'beforeAfter',
              ariaLabel: '3Gi 디스크 초과, 고정 카메라 포즈 None 오류, VP9 알파 오판을 16Gi 메모리 볼륨, 4x4 기본 행렬 폴백, libvpx-vp9 검증으로 해결한 대비 도식',
              beforeLabel: '기존 장애',
              afterLabel: '해결 방법',
              rows: [
                {
                  before: 'output 3Gi 소형 디스크 초과',
                  beforeSub: 'ffmpeg BrokenPipe 중단',
                  after: '16Gi 메모리 볼륨 전환',
                  afterSub: 'RAM 77GB 여유 확인 후 이관',
                },
                {
                  before: '고정 카메라 상대 포즈 None',
                  beforeSub: 'GVHMR None.matrix 크래시',
                  after: '4×4 기본 행렬 폴백 적용',
                  afterSub: 'pycolmap·opencv 버전 고정',
                },
                {
                  before: '기본 VP9 디코더 알파 무시',
                  beforeSub: '투명 WebM을 불투명으로 오판',
                  after: 'libvpx-vp9 + alphaextract',
                  afterSub: '투명 채널 보존 검증 정정',
                },
              ],
            },
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '영상 합성은 요청이 몰릴 때만 고성능 GPU가 필요해 상시 서버 대신 요청 시에만 켜지는 Cloud Run GPU Job을 택했습니다. 반복되는 아티스트 배경 분석은 사전계산으로 빼고, 모델 핵심 합성 코드는 건드리지 않은 채 격리 실행 환경·가중치 순차 로딩·CPU 병렬화 계층만 분리해 품질 저하 없이 서비스 속도를 끌어올렸습니다.',
          },
          {
            title: '회고와 개선 방향',
            body: '영상 AI가 느릴 때 흔히 GPU 연산 성능부터 의심하지만, 단계별로 직접 시간을 재 보니 진짜 병목은 6.66GiB 가중치의 랜덤 읽기와 1코어만 쓰던 CPU 보정 루프였습니다. 가설보다 계측 데이터로 원인을 좁히는 습관의 중요성을 크게 배웠습니다. 여전히 요청당 사용자 조명 합성(약 9분)이 남아 전체 대기 시간이 25분대이고 어두운 배경에서 경계가 흔들리는 한계가 있어, 독립 단계의 병렬 실행과 경량 리라이팅 모델 검토가 다음 과제입니다.',
          },
        ],
      },
    },

    // =========================================================================
    // 6-3. MODERA
    // =========================================================================
    {
      id: 'modera',
      title: 'MODERA',
      period: '2026.07~08 · SSAFY 15기 공통 프로젝트 1등 · 팀장',
      indexSummary: '멀티모달 LLM · 벡터 검색 보정',
      indexIcon: {
        className: 'index-icon-modera',
        src: './assets/modera-icon.png',
        width: 192,
        height: 192,
      },
      heroIcon: {
        src: './assets/modera-icon.png',
        width: 192,
        height: 192,
      },
      subtitle: '스크린샷을 분석·종합하고\n자연어로 다시 찾는 AI 서비스',
      art: {
        model: 'phone',
        ariaLabel: 'MODERA 자연어 검색 홈 스마트폰과 주변 멀티모달 분석 결과 카드 3D 구성',
        fallbackSrc: './assets/modera-screen-home.jpg',
        fallbackWidth: 320,
        fallbackHeight: 693,
        caption: '자연어 검색 홈 · 멀티모달 분석·문서화 카드',
      },
      description:
        '캡처한 스크린샷을 멀티모달 LLM으로 분석·종합 문서화하고 자연어로 다시 찾는 서비스입니다. OpenSearch 문장형 검색 개선, pgvector 연관 추천 보정, 768차원 카테고리 대표 벡터 저장소, 역할별 멀티 모델 LLM 구조를 주도했습니다.',
      role: '팀장 · 멀티모달 AI 서버 코어 · 카테고리 벡터 저장소 · 검색/연관 보정',
      stack: ['Gemini 2.5 / 3.5 Flash', 'Vertex AI', 'pgvector', 'OpenSearch', 'FastAPI', 'google-genai'],
      award: 'SSAFY 15기 공통 프로젝트 1등',
      gallery: {
        layout: 'mobile',
        ariaLabel: 'MODERA 실제 서비스 화면',
        items: [
          {
            src: './assets/modera-screen-home.jpg',
            alt: 'MODERA 자연어 검색 홈 화면: 문장형 검색창과 카테고리 공유 아이콘 카드',
            caption: '자연어 검색 홈 · 카테고리 아이콘',
            width: 320,
            height: 693,
          },
          {
            src: './assets/modera-screen-analysis.jpg',
            alt: 'MODERA 멀티모달 분석 화면: 스크린샷 제목·태그·요약·핵심 정보 구조화 결과',
            caption: '멀티모달 분석 · 핵심 정보·연관 자료',
            width: 347,
            height: 960,
            featured: true,
          },
          {
            src: './assets/modera-screen-doc.jpg',
            alt: 'MODERA 종합 문서화 화면: 스크린샷에서 추출한 구조화 Markdown 정리 문서',
            caption: '문서화 · Markdown 정리 및 근거 출처',
            width: 320,
            height: 693,
          },
        ],
      },
      metricsLabel: 'MODERA 핵심 성과 요약',
      metrics: [
        {
          label: '대량 분석 출력 단가',
          value: '$9.00 → $2.50',
          detail: '단가표 기준 −72% · thinking 0 실측',
        },
        {
          label: '연관 보정 실험 (2,367쌍)',
          value: '131 → 172쌍',
          detail: '+31% · 혼입 ~13→3~4% (최종 0.65 적용)',
        },
        {
          label: '문장형 검색 복구',
          value: 'E2E 5/5 복구',
          detail: 'nori 불용어·단조성 가드 · OCR 30/41건 규명',
        },
      ],
      caseStudy: {
        title: '스크린샷을 검색·문서화 가능한 지식 벡터로',
        meta: '2026.07~08 · SSAFY 15기 공통 프로젝트 1등 · 팀장 · AI 리드',
        summary:
          '갤러리에 쌓인 쿠폰·일정·오류 화면을 멀티모달 LLM으로 분석해 자연어로 다시 찾고 Markdown 문서로 묶어 주는 서비스입니다. 팀장으로 기획·발표를 이끌며 AI 서버 초기 골격, 768차원 카테고리 대표 벡터 저장소와 공유 아이콘, 복수 이미지 종합 문서화, 역할별 멀티 모델 LLM(Vertex AI/GMS), 문장형 검색 복구와 pgvector 연관 추천 보정을 구현했습니다.',
        diagram: {
          templateId: 'diagram-modera',
          title: '멀티모달 분석·문서화와 벡터 검색·연관 구조',
          scrollLabel: 'MODERA 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '앱과 비동기 워커 계층에서 전달된 분석·문서 요청을 FastAPI AI 서버가 MinIO 원본 이미지와 함께 처리하고, 역할 분리된 Gemini 2.5 및 3.5 Flash(Vertex AI 생성)와 OpenSearch 768d 카테고리 Centroid·nori BM25 검색, pgvector 768d 합성 벡터 연관 추천으로 연결하는 구조도',
          caption:
            '자연어 검색은 OpenSearch(BM25 + bge-m3), 연관 이미지·문서화 추천은 pgvector(768차원 합성 벡터)로 목적을 나눠 운영했습니다.',
          labels: {
            extTitle: '앱 · 워커 계층',
            extSub1: '비동기 큐 · OCR',
            extSub2: '분석·문서화 요청',
            scope: 'OWNED SCOPE // MULTIMODAL LLM · VECTOR · SEARCH',
            edge1: '① 분석·문서',
            edge2: '② 원본 이미지',
            n1Title: 'FastAPI AI 서버',
            n1Sub: '역할별 모델 · 문서화 API',
            n2Title: 'MinIO 오브젝트',
            n2Sub: '원본 이미지 · 공유 아이콘',
            edge3: '③ 이미지 로드',
            n3Title: 'Gemini 2.5 · 3.5',
            n3Sub: 'Vertex 생성 · thinking=0',
            n4Title: 'OpenSearch',
            n4Sub: '768d Centroid · nori BM25',
            n5Title: 'pgvector (768d)',
            n5Sub: '합성 벡터 · max 컷 보정',
          },
        },
        charts: {
          title: '연관 추천 보정 실험과 멀티 모델 출력 단가 비교',
          caption:
            '좌측은 운영 2,367쌍 보정 실험(하한 0.72/0.68) 결과이며, 최종 서비스에서는 시연 검색 누락을 줄이려 기준을 0.65로 완화했습니다. 우측은 모델 단가표 기준 비교이며 실호출 로그에서 thoughts=None(thinking 0)을 확인했습니다.',
          groups: [
            {
              heading: '연관 이미지 무관 혼입률 (2,367쌍 보정 실험)',
              scale: ['0%', '20%'],
              bars: [
                { label: '기존 · 요약 단독 임베딩 (하한 0.68)', value: '~13%', width: '65%' },
                { label: '보정 · 제목+태그+요약 합성 (하한 0.72)', value: '3~4%', width: '18%' },
              ],
            },
            {
              heading: '대량 분석(AGENT) 출력 단가 (1M 토큰, 단가표 기준)',
              scale: ['$0', '$10'],
              bars: [
                { label: '기존 · gemini-3.5-flash (thinking 기본 ON)', value: '$9.00', width: '90%' },
                { label: '개선 · gemini-2.5-flash (budget=0 실측)', value: '$2.50', width: '25%' },
              ],
            },
          ],
        },
        implementations: [
          {
            title: 'OpenSearch 768차원 카테고리 대표 벡터 저장소, 재분류 & 공유 아이콘',
            summary:
              '서버가 재시작될 때마다 사라지던 메모리 카테고리 벡터를 전용 768차원 OpenSearch 인덱스에 저장하고, 동시 수정 보호·비전 재호출 없는 재분류·전 사용자 공유 아이콘을 구현했습니다.',
            points: [
              '**전용 768차원 인덱스와 초기 시드 분리(`category_store.py`)**: 본문 검색(`bge-m3` 1024차원)과 공간이 다른 Gemini 768차원 전용 `{index}_categories` 인덱스를 만들었습니다. 기본 시드(`0:{name}`, `count=0`)와 사용자별 누적 평균 벡터(`{uid}:{name}`)를 분리해 초기 단어 벡터가 사용자 취향을 오염시키지 않게 막았습니다.',
              '**버전 확인 동시성 보호와 인덱스 타입 자동 복구**: `if_seq_no`·`if_primary_term` 낙관적 락(충돌 시 3회 재시도)으로 동시 갱신 유실을 방지했습니다. 인덱스가 잘못된 타입(`text`)으로 자동 생성된 경우에는 템플릿을 강제하고 서버 기동 시 자동 재생성·이관하도록 복구 로직을 넣었습니다.',
              '**재분류 API와 CRC32 공유 아이콘**: 사용자가 카테고리를 바꿀 때 거절한 후보를 3단계로 걸러 기존 텍스트·벡터만으로 다시 분류합니다(원본 이미지 재분석 0회). 아이콘은 정규화 이름의 CRC32 키(`{CRC32}.png`)로 1장만 생성해 모든 사용자가 공유합니다.',
            ],
            outcome: '카테고리 벡터 재기동 영속화, 인덱스 타입 오류 자동 복구, 재분류 시 비전 재호출 0회(단위 17케이스 검증)',
            diagram: {
              type: 'cleanHub',
              ariaLabel: 'Gemini 768차원 벡터가 낙관적 락과 자동 복구를 갖춘 OpenSearch 768d 저장소를 거쳐 전역 시드, 사용자 누적 평균, 비전 0회 재분류 및 CRC32 공유 아이콘으로 분기되는 구조도',
              input: {
                title: 'Gemini 768차원',
                sub: ['요약·카테고리 벡터', '본문 1024d와 분리'],
              },
              hub: {
                title: 'OpenSearch 768d',
                sub: ['if_seq_no 낙관적 락', '타입 오류 자동 복구'],
                tone: 'own',
              },
              outputs: [
                { title: '전역 시드 (0:*)', sub: 'count=0 · 오염 차단', tone: 'own' },
                { title: '사용자 평균 벡터', sub: '{uid}:* 누적 갱신', tone: 'own' },
                { title: '재분류 · 공유 아이콘', sub: '비전 0회 · CRC32', tone: 'ok' },
              ],
            },
          },
          {
            title: '여러 스크린샷 종합 문서화 API & 프롬프트·출력 구조 정비',
            summary:
              '검색 인덱스에 기대지 않고 사용자가 고른 1~30장의 분석 결과를 한 번에 묶어, 각 문단의 출처 이미지까지 연결된 Markdown 문서를 만드는 파이프라인을 구현했습니다.',
            points: [
              '**검색 인덱스에 의존하지 않는 문서화(`/internal/v1/documents`)**: 검색 색인 동기화가 늦어도 바로 문서를 만들 수 있도록 선택된 이미지의 제목·요약·태그·OCR 텍스트를 직접 받아 주제별 본문과 `sections[].imageIds` 출처 매핑을 JSON으로 생성합니다.',
              '**문서 품질을 떨어뜨리던 생성 패턴 제거**: 초기 모델이 이미지마다 끊어 쓰거나, 메타데이터를 그대로 베끼고, 내부 ID(`[image_12]`)나 앱 헤더와 겹치는 제목(`# title`)을 넣던 문제를 출력 스키마와 프롬프트 규칙으로 바로잡았습니다.',
              '**대량 입력 안전장치**: 30장까지 묶을 때 프롬프트가 잘리거나 응답이 지나치게 길어지지 않도록 필드별 글자 수 상한을 두고 전용 문서 모델(`gemini-3.5-flash`)로 라우팅했습니다.',
            ],
            outcome: '검색 인덱스 비의존 1~30장 종합 문서화 API 구축, 문단별 출처(`sections[].imageIds`) 매핑 및 출력 정비',
            diagram: {
              type: 'cleanFlow',
              ariaLabel: '1~30장 분석 결과가 프롬프트·스키마 규칙과 Gemini 3.5 Flash 종합 생성을 거쳐 문단별 출처 이미지가 연결된 구조화 Markdown으로 출력되는 흐름도',
              steps: [
                { num: '01', title: '1~30장 입력', sub: ['제목·요약·OCR', '검색 색인 비의존'] },
                { num: '02', title: '규칙·스키마', sub: ['직복사·ID 차단', '글자 수 상한'], tone: 'own' },
                { num: '03', title: '3.5-flash 종합', sub: ['Vertex AI 생성', '주제별 통합 서술'], tone: 'own' },
                { num: '04', title: '구조화 Markdown', sub: ['sections[].imageIds', '문단별 출처 연결'], tone: 'ok' },
              ],
              note: '출력 계약 { title, markdown, sections: [{ heading, imageIds[] }] }  ·  색인 지연 영향 0',
            },
          },
          {
            title: '작업별 멀티 모델 LLM 분리 (google-genai · thinking=0 · Vertex/GMS)',
            summary:
              '비싼 모델 하나와 기본 추론(thinking) 옵션 때문에 토큰이 낭비되던 구조를 고쳐, 작업 성격에 맞는 모델 분리·세대별 thinking 제어·생성/임베딩 분리 운영을 구현했습니다.',
            points: [
              '**작업별 모델 분리와 `google-genai` 이전**: 대량 분석(`gemini-2.5-flash`), 종합 문서화(`gemini-3.5-flash`), 검색어 파싱(`gemini-2.5-flash-lite`)으로 모델을 나누고 `google-genai` SDK로 옮기며 호출별 토큰 사용량 로그를 붙였습니다.',
              '**세대별 thinking 제어(`budget=0` 확인)**: `2.5` 계열은 `thinking_budget=0`, `3.x` 계열은 `thinking_level`로 분기하고, 실제 호출 로그에서 추론 토큰이 0(`thoughts=None`)임을 확인했습니다.',
              '**Vertex AI 생성과 MRL 768차원 임베딩 분리**: Gemini 임베딩(기본 3072차원)은 `pgvector` 인덱스 차원 제약(최대 2,000차원)과 저장·검색 효율을 고려해 마트료시카 표현 학습(MRL) 기반 `768차원` 출력으로 축소해 적재했습니다. 텍스트 생성을 Vertex AI(`enterprise=True`, `global`)로 옮길 때도 기존 벡터와 호환되도록 임베딩은 GMS 768차원 경로로 유지했습니다.',
            ],
            outcome: '대량 분석 모델 출력 단가 **$9.00 → $2.50/1M**(−72%, 단가표 기준), 실호출 **thinking 0** 확인',
            diagram: {
              type: 'cleanFlow',
              ariaLabel: 'google-genai 라우터가 대량 분석 2.5-flash thinking=0, 종합 문서 Vertex AI 3.5-flash, MRL 768차원 GMS 임베딩으로 역할을 분리하는 흐름도',
              steps: [
                { num: '01', title: 'google-genai', sub: ['세대별 thinking 분기', '토큰 사용량 로그'] },
                { num: '02', title: '2.5-flash', sub: ['thinking=0 실측', '대량 분석 $2.50'], tone: 'ok' },
                { num: '03', title: 'Vertex AI', sub: ['3.5-flash 종합문서', 'enterprise=True'], tone: 'own' },
                { num: '04', title: 'GMS 768d', sub: ['MRL 3072 → 768', 'pgvector 호환'], tone: 'own' },
              ],
              note: '대량 분석 출력 단가 $9.00 → $2.50 (−72%)  ·  MRL 768차원 축소로 pgvector 2,000차원 제약 대응',
            },
          },
        ],
        troubleshooting: [
          {
            title: 'nori 문장형 검색 0건과 인덱스 타입 오류 자동 복구',
            problem:
              '`"싸피와 관련된 사진"` 같은 문장형 검색 결과가 **0건**이 됐고, 카테고리 필드가 `text`로 굳어 검색 **400 오류**가 났습니다.',
            cause:
              '형태소 분석기(`nori`)가 조사·일반어까지 8개 토큰으로 쪼개 BM25 최소 일치 조건(75%)에 걸렸고, 템플릿 적용 전 문서가 먼저 들어가 매핑이 고정됐습니다.',
            solution:
              'BM25 불용어를 제거하고 후보풀 일치 조건 완화·승격 단조성 가드를 넣었습니다. 타입 오류는 템플릿 강제와 서버 기동 시 자동 재생성으로 해결했습니다.',
            result:
              'OpenSearch + `nori` 문장형 검색 **E2E 5/5 복구**(단위 12/12) 및 인덱스 타입 오류 기동 시 자동 복구를 적용했습니다.',
            diagram: {
              type: 'beforeAfter',
              ariaLabel: 'nori 8토큰 BM25 차단, 승격 순서 역전, text 매핑 400 오류를 불용어 제거, 단조성 가드, 템플릿 자동 복구로 해결한 대비 도식',
              beforeLabel: '기존 문제',
              afterLabel: '개선 구조',
              rows: [
                {
                  before: 'nori 8토큰 분해 · BM25 75%',
                  beforeSub: '문장형 자연어 검색 0건',
                  after: '불용어 제거 · dis_max 완화',
                  afterSub: '문장형 검색 E2E 5/5 복구',
                },
                {
                  before: '후보풀·승격 기준 불일치',
                  beforeSub: '정확 검색 보호 누락 위험',
                  after: '승격 단조성 가드(F4b)',
                  afterSub: '정확 검색(strict) 유지·단위 12/12',
                },
                {
                  before: '카테고리 text 자동 매핑',
                  beforeSub: '초기 검색 400 오류 발생',
                  after: '템플릿 강제 · 기동 자동 복구',
                  afterSub: '재생성 후 문서 건수 자동 대조',
                },
              ],
            },
          },
          {
            title: 'pgvector 연관 추천 혼입률 ~13% → 3~4% 보정',
            problem:
              '연관 이미지 추천에 무관한 사진이 **약 13%** 섞였고, 기준 이미지를 여러 장 고를수록 무관한 결과가 더 늘어났습니다.',
            cause:
              '요약문만 임베딩해 문체가 비슷한 무관 쌍 점수가 높았고, 여러 장 선택 시 평균 벡터로 통과를 판정해 개별 이미지와 먼 결과도 통과했습니다.',
            solution:
              '순위는 평균 벡터로 정하되 통과 기준은 개별 이미지와의 **최대 유사도(`max`)**로 분리했습니다. 또 `제목+태그+요약` 합성 벡터로 재임베딩해 2,367쌍으로 기준을 보정했습니다.',
            result:
              '2,367쌍 실험에서 무관 혼입 **~13% → 3~4%**, 유효 연관 **131 → 172쌍(+31%)**으로 개선했습니다. 최종 서비스는 시연 누락을 줄이려 **0.65**를 적용했습니다.',
            diagram: {
              type: 'cleanDist',
              ariaLabel: 'pgvector 2367쌍 코사인 유사도 분포에서 기준을 0.68에서 0.72로 보정해 무관 혼입을 13%에서 3~4%로 줄이고 유효 연관을 31% 늘린 분포 도식',
              plotTitle: '유사도 분포 보정 (2,367쌍 실험)',
              negLabel: '무관 쌍 (p50=0.53)',
              posLabel: '유효 연관 (합성 벡터)',
              oldCut: '기존 0.68',
              newCut: '보정 0.72',
              cards: [
                { label: '무관 혼입률', value: '~13% → 3~4%', tone: 'ok' },
                { label: '유효 연관 쌍', value: '131 → 172 (+31%)', tone: 'ok' },
                { label: '다중 선택 보정', value: '순위 avg · 컷 max', tone: 'base' },
              ],
            },
          },
          {
            title: 'GMS 배치 임베딩 오류·OCR 중복 규명·아이콘 404 완화',
            problem:
              'GMS 배치 임베딩이 여러 건을 보내도 **벡터 1개만** 반환해 시드가 깨졌고, 아이콘 생성 전 콜백이 먼저 나가 **404가 37건** 생겼으며 긴 OCR 중복이 유입됐습니다.',
            cause:
              'GMS 프록시 배치 비호환이 있었고, 운영 DB 41건을 대조해 보니 OCR 중복(30건)은 모두 AI 진입 전 원본(`rawText`) 단계 문제였습니다.',
            solution:
              '배치 응답 개수가 다르면 단건 호출로 전환하고 768차원을 검사했습니다. 아이콘 콜백은 `wait_pending()`으로 최대 30초 대기하게 했고, OCR은 상류 원인 리포트를 공유했습니다.',
            result:
              '배치 임베딩 오류를 차단하고, 41건 DB 대조로 30건의 상류 OCR 중복 원인을 규명했으며, 아이콘 선행 콜백 충돌을 완화했습니다.',
            diagram: {
              type: 'beforeAfter',
              ariaLabel: 'GMS 배치 임베딩 1건 오류, 아이콘 선행 콜백 404 37건, 상류 OCR 중복 30/41건을 단건 폴백, wait_pending 대기, DB 대조 규명으로 해결한 대비 도식',
              beforeLabel: '기존 장애',
              afterLabel: '해결 방법',
              rows: [
                {
                  before: 'GMS 배치 요청 → 1개만 반환',
                  beforeSub: '초기 시드 임베딩 적재 실패',
                  after: '개수 불일치 시 단건 폴백',
                  afterSub: '768차원·순서 검증 가드 추가',
                },
                {
                  before: '아이콘 생성 전 콜백 전송',
                  beforeSub: '2일간 404 오류 37건 발생',
                  after: 'wait_pending 최대 30초 대기',
                  afterSub: '아이콘 저장 완료 후 콜백',
                },
                {
                  before: '장문 OCR 중복 유입(30/41건)',
                  beforeSub: '절단 시 정상 한글 탈락 위험',
                  after: '운영 DB 대조 · 상류 리포트',
                  afterSub: '이중언어 훼손 없이 경계 보호',
                },
              ],
            },
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '모든 요청을 비싼 단일 모델로 처리하지 않고 대량 분석(`2.5-flash`, `thinking=0`)과 종합 문서화(`3.5-flash`)로 모델을 나눠 비용과 품질의 균형을 맞췄습니다. Gemini 임베딩(기본 3072차원)은 `pgvector` 벡터 인덱스 제약(2,000차원)과 저장·검색 효율을 고려해 마트료시카 표현 학습(MRL) 기반 `768차원`으로 축소 적재했고, 자연어 검색(OpenSearch)·연관 추천(pgvector)·카테고리 대표 벡터(전용 768d 인덱스)의 저장소를 목적에 맞게 분리했습니다.',
          },
          {
            title: '회고와 개선 방향',
            body: '검색과 추천 품질은 모델 성능보다 입력 데이터와 유사도 분포에서 갈린다는 점을 체감했습니다. 요약문 편향, 다중 선택 평균 벡터 왜곡, AI 이전 단계의 OCR 중복(30/41건) 모두 실제 운영 데이터를 직접 대조해서야 원인을 바로잡을 수 있었습니다. 다만 시연 누락을 줄이려 최종 연관 기준을 0.65로 낮춘 상태라 실제 사용 데이터로 정확도와 누락의 균형을 다시 검증해야 하며, 아이콘 생성 대기가 분석 처리량을 줄이지 않도록 비동기 경로를 분리하는 것이 남은 과제입니다.',
          },
        ],
      },
    },
  ],

  // 7. 푸터
  footer: {
    name: '현승준',
    englishName: 'Seungjun Hyun',
    topLabel: '맨 위로',
  },
};
