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
        { title: '삼성 청년 SW·AI 아카데미 15기\n관통 프로젝트', badge: '최우수' },
        { title: '삼성 청년 SW·AI 아카데미 15기\n공통 프로젝트', badge: '최우수' },
        { title: '삼성 청년 SW·AI 아카데미 15기\n특화 프로젝트', badge: '최우수' },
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
            description: '음성·멀티모달 AI 코어, 한국어 주소 복원 엔진, GPU 추론 서빙 파이프라인 주도',
          },
          {
            name: 'SQL',
            icon: 'tech-sql',
            level: 2,
            description: '642만 건물 주소 SQLite 복합 인덱스·FTS5 튜닝 및 pgvector 백필·OCR 상류 SQL 대조',
          },
          {
            name: 'JavaScript',
            icon: 'tech-js',
            level: 2,
            description: '영상 분할 PoC 브라우저 UI, 과거 DVA 관제 프로토타입 및 포트폴리오 구현',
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
            description: 'Live-1·Responses 위임, 멱등 도구 실행기 및 서버 확인 관문(G1~G6+스냅샷 재검사) 설계',
          },
          {
            name: 'Structured Outputs',
            icon: 'tech-json',
            level: 3,
            description: 'Decision API·Responses·Gemini 종합 문서화 JSON 출력 스키마 설계 및 검증',
          },
          {
            name: 'OpenAI-compatible API',
            icon: 'tech-openai',
            level: 3,
            description: 'OpenAI Live·Responses·Decision API 및 Google GenAI(Vertex 생성·GMS 임베딩) 이원화',
          },
          {
            name: 'LangGraph',
            icon: 'tech-langgraph',
            level: 2,
            description: 'DVA 초기 StateGraph 통화 흐름 이전 및 1,800 가상 통화 동등성 검증(v2 리빌드에서 제거)',
          },
          {
            name: 'Vector Search & Retrieval',
            icon: 'tech-rag',
            level: 2,
            description: 'OpenSearch BM25 문장형 질의 복구, 768d 카테고리 Centroid 저장소, pgvector 2,367쌍 보정',
          },
          {
            name: 'MCP',
            icon: 'tech-mcp',
            level: 2,
            description: 'MCP·Skills·Hooks 기반 에이전트 도구 연동 및 반복 검증 워크플로우 운영',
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
            description: '실시간 음성 에이전트·멀티모달 AI 서버 코어 설계·리빌드 및 비동기 추론 오케스트레이션',
          },
          {
            name: 'REST API',
            icon: 'tech-rest',
            level: 3,
            description: 'AI 추론·문서화·재분석 API 설계, 멱등성 키 및 세마포어·예산 기반 게이트웨이 구현',
          },
          {
            name: 'WebSocket',
            icon: 'tech-ws',
            level: 3,
            description: 'Full-Duplex 실시간 음성 세션(Sideband) 및 전사 기반 발화·동기화 제어 구현',
          },
          {
            name: 'Django',
            icon: 'tech-django',
            level: 2,
            description: 'SSAFY 15기 관통 프로젝트(최우수상) 백엔드 REST API 구현',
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
            description: '642만 건물 로컬 주소 DB, fts5vocab 희소 Trigram 선별, 음운 정규화·가중 레벤슈타인 재순위',
          },
          {
            name: 'OpenSearch',
            icon: 'tech-opensearch',
            level: 2,
            description: '768d 카테고리 Centroid·if_seq_no 낙관적 락, 매핑 드리프트 자가 교정 및 nori BM25 복구',
          },
          {
            name: 'PostgreSQL',
            icon: 'tech-postgres',
            level: 2,
            description: 'pgvector 합성 재임베딩 백필·2,367쌍 코사인 분포 보정 실험 및 OCR 상류 SQL 대조 진단',
          },
          {
            name: 'Qdrant',
            icon: 'tech-qdrant',
            level: 1,
            description: '타 파트 FAQ RAG 연동 및 외부 GPU 중지 시 로컬 단독 부팅 분리 패치',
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
            description: 'CUDA 12.8 Hopper·Blackwell 멀티 모델 venv 컨테이너 및 읽기전용 주소DB 볼륨 구성',
          },
          {
            name: 'GCP',
            icon: 'tech-gcp',
            level: 2,
            description: 'Cloud Run GPU Job 온디맨드 추론·GCS FUSE 순차 로딩 및 Vertex AI 생성 분리 연동',
          },
          {
            name: 'AWS',
            icon: 'tech-aws',
            level: 2,
            description: 'S3 사전계산(precomputed/) 아티팩트 파이프라인 연동 및 AI 서버 배포',
          },
          {
            name: 'Jenkins',
            icon: 'tech-jenkins',
            level: 2,
            description: 'AI 서버 테스트·캐시 빌드·릴리스 롤백 배포 파이프라인 구성(보조)',
          },
          {
            name: 'Nginx',
            icon: 'tech-nginx',
            level: 2,
            description: 'AI 서버 리버스 프록시 및 버킷 업로드 경로 정비 보조',
          },
          {
            name: 'Linux',
            icon: 'tech-linux',
            level: 2,
            description: 'GPU·메모리·I/O 프로파일링 진단, 운영 로그 분석 및 컨테이너 환경 운영',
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
            description: 'Python·FastAPI AI 개발, 원격 SSH·프로파일링 및 확장 환경 운영',
          },
          {
            name: 'Git',
            icon: 'tech-git',
            level: 3,
            description: '브랜치 전략 및 AI 코어 리빌드 이력 관리',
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
    lead: '코드 생성에 그치지 않고 코딩 툴, 자율 에이전트, 커밋 자동화, 병렬 워크트리를 묶어 개발 흐름 전반에 AI를 씁니다.',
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
        label: '컨텍스트 자산화',
        value: 'Hook → Obsidian',
        detail: '매 커밋 작업 내역 자동 정리·재활용',
      },
      {
        label: '병렬 작업 확장',
        value: 'Worktree · 오케스트레이션',
        detail: '동시 브랜치 실행과 멀티 모델 조율',
      },
    ],
    cases: [
      {
        title: '코딩 툴과 자율 에이전트 역할 분담',
        tools: 'Claude Code · Codex · Antigravity · Hermes Agent',
        body: '구현·리팩토링·설계 검토처럼 성격이 다른 작업에 **Claude Code·Codex·Antigravity** 같은 코딩 툴을 목적에 맞게 나눠 씁니다. 반복 점검이나 장시간 탐색·실행이 필요한 작업은 **Hermes Agent** 같은 자율 에이전트에 위임하고 사람은 문제 정의와 아키텍처 의사결정에 집중합니다.',
      },
      {
        title: 'MCP·Skill·Hook 기반 컨텍스트 자산화',
        tools: 'MCP · Custom Skills · Git Hook · Obsidian',
        body: '**MCP**로 외부 도구·문서를 연결하고 반복 절차는 **Skill**로 표준화해 일정한 작업 품질을 유지합니다. 매 커밋마다 작업 내역과 의사결정 맥락을 **Obsidian**에 자동 정리하는 **Hook**을 걸어 두고 쌓인 노트를 다음 작업 맥락으로 재활용합니다.',
      },
      {
        title: 'Git Worktree 기반 다중 동시 작업',
        tools: 'Orca · git worktree · 병렬 에이전트 세션',
        body: '단일 작업 디렉터리에서 에이전트 응답을 기다리는 병목을 없애려고 **Orca**로 `git worktree` 기반 독립 작업 공간을 여러 개 둡니다. 기능 구현, 디버깅, 실험 검증을 브랜치별로 간섭 없이 동시에 돌리고 검증을 마친 작업부터 차례로 합칩니다.',
      },
    ],
    principle: {
      label: '최근 관심사',
      body: '단일 모델 하나에 기대기보다 작업 단계에 맞춰 여러 모델을 조합하는 흐름을 보고 있습니다. 최근에는 **Herdr**와 **Antigravity**에 추가된 모델 오케스트레이션 기능으로 멀티 모델 협업 방식을 실험하고 있습니다.',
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
      implLead: '직접 설계·구현한 핵심 알고리즘, 데이터 구조, 아키텍처 도면입니다.',
      troubleTitle: '트러블슈팅',
      troubleLead: '실운영 로그·프로파일링·SQL 실측으로 원인을 규명하고 구조적으로 해소한 문제들입니다.',
      outcomeLabel: '검증 · 성과',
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
        "디지털 물류·퀵서비스 플랫폼 '디버(Dver)' 기업 연계 프로젝트입니다. 실시간 음성 모델(gpt-live-1)이 자연스럽게 통화하고, 독립 Decision API와 한국어 음운·FTS5 주소 복원 엔진·서버 확인 관문(G1~G6)이 주문 정확도를 통제합니다.",
      role: '실시간 음성 AI 에이전트 코어 · Decision API · 한국어 주소 복원 엔진',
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
          label: 'Decision 지연 (웜 P50)',
          value: '1.3초 → 251ms',
          detail: '웜 53회 P95 284ms · 6발화 제한 문맥',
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
          'PoC의 직렬 STT·LLM·TTS 구조에서 출발해 초기 LangGraph 이전과 v2 클린 아키텍처 리빌드까지 실시간 음성 AI 코어와 한국어 주소 복원 엔진을 주도 설계했습니다. 말은 음성 모델(gpt-live-1)이 자연스럽게 이끌되 의도 판별(Decision API), 주소 음운 복원(v1→v3), 최종 주문 확정은 순수 도메인 서버와 확인 관문(G1~G6)이 통제하도록 경계를 세웠습니다. 최종 통화 흐름의 후속 개선과 RAG 하이브리드 검색·초안 저장·관리자 웹은 팀원과 역할을 분리해 통합했습니다.',
        diagram: {
          templateId: 'diagram-dva',
          title: '음성 자율 대화와 서버 가드레일의 경계',
          scrollLabel: 'DVA 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '고객 전화가 gpt-live-1로 연결되고, 본인이 설계한 FastAPI 음성 에이전트 코어가 Decision API 의도 판별, 자모·레벤슈타인·FTS5 주소 복원 엔진(카카오 음운 교차검증), Responses priority 위임 및 도구 실행기를 제어한 뒤 서버 확인 관문(G1~G6)을 거쳐 업무 백엔드 API로 주문을 확정하는 구조도',
          caption:
            '대화 진행은 음성 모델이 맡고 의도 판별·주소 복원·상태 전이와 주문 확정은 서버 확인 관문(G1~G6)과 업무 백엔드 READY 응답이 통제합니다.',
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
          title: '의도 판별 토큰 절감과 응답 지연 개선',
          caption:
            '동일 57발화 재생(S0c)에서 564,141 → 21,069 토큰(약 1/27)으로 줄었고 별도 실통화 표본(2건)은 3.4~3.7천 토큰이었습니다. 웜업 이후 독립 Decision API 단독 호출(53회) 지연은 중앙값 251ms·P95 284ms입니다.',
          groups: [
            {
              heading: '동일 57발화 재생(S0c) 판별 입력 토큰',
              scale: ['0', '60만 토큰'],
              bars: [
                { label: '기존 · 전사 조각마다 세션 트리거', value: '56.4만', width: '94%' },
                { label: '개선 · 발화 종료 후 독립 호출', value: '2.1만', width: '3.5%' },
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
            title: '고정 42노드에서 Live 자율 + 서버 가드레일(G1~G6) 역할 반전',
            summary:
              'PoC(직렬 STT·LLM·TTS 반복 재호출 해결)와 초기 LangGraph StateGraph 이전(가상 1,800통화·41,064행동 동등성 검증)을 거치며 확인한 42노드 고정 흐름의 경직성을 풀기 위해, 말은 음성 모델이 이끌고 상태 전이와 주문 확정은 서버가 통제하는 v2 클린 아키텍처로 리빌드했습니다.',
            points: [
              '**단일 정책 출처(`policy/workflow.toml`)**: Live 시스템 지시문, Backend 위임 규칙, Decision 질문 세트를 한 파일에서 동시 렌더링하고 관리자 페르소나(말투)와 고정 업무 안전 규칙을 분리해 프롬프트 드리프트와 규칙 덮어쓰기를 차단했습니다.',
              '**확인 관문(`G1~G6` + 스냅샷 재검사)**: 외부 의존성이 없는 `app/domain` 순수 상태 모델 위에 pending ID·필드 버전+해시·질문 시점·확률 임계값·통화 상태·동일 발화 위임 완료를 검사하는 6단계 관문과 확정 지연 재검사를 구현했습니다.',
              '**멱등 도구 실행 & 협업 경계**: `call_id` 멱등 캐시와 낙관적 필드 버전 대조로 잠금 밖 비동기 도구 실행 결과의 상태 충돌을 막았으며, 초기 LangGraph 런타임은 v2 리빌드에서 제거하고 최종 통화 후속 개선·초안 저장·RAG는 팀원과 통합했습니다.',
            ],
            outcome: '불필요한 상태 조회 **4/10 → 0/10** 감소, 개발 시점 회귀 테스트 **680~936개 구간** 검증(인계 정리 전 기준)',
            diagram: {
              type: 'topology',
              layout: 'hub',
              header: 'ARCHITECTURE // VOICE-CONTROL BOUNDARY (v2)',
              meta: 'workflow.toml · G1~G6',
              ariaLabel: 'gpt-live-1 WebSocket Sideband 입력이 workflow.toml 기반 FastAPI 확인 관문(G1~G6)과 멱등 도구 실행기를 거쳐 Decision API, 주소 복원 엔진, 업무 백엔드 API 확정으로 분기되는 직각 배선 도면',
              input: {
                tag: 'VOICE',
                title: 'gpt-live-1',
                sub: ['WebSocket Sideband', '발화 종료 800ms'],
                tone: 'base',
              },
              inEdge: 'WS',
              hub: {
                tag: 'POLICY + GATE',
                title: 'FastAPI AI Core',
                sub: ['workflow.toml 단일출처', 'G1~G6 · 스냅샷 재검사', 'call_id 멱등 캐시'],
                tone: 'own',
              },
              outputs: [
                { title: 'Decision API', sub: 'gpt-6-luna · 251ms', tone: 'own' },
                { title: '주소 복원 엔진', sub: '잠금 밖 병렬 · v3', tone: 'own' },
                { title: '업무 백엔드 API', sub: '세마포어 · READY 확정', tone: 'ext' },
              ],
              footer: 'INVARIANT // 말은 Live 음성 모델이 담당 · 상태 전이와 주문 확정은 app/domain과 G1~G6+재검사가 통제',
            },
          },
          {
            title: '자모 분해·가중 레벤슈타인·FTS5 희소 Trigram 한국어 주소 복원 (v1→v3)',
            summary:
              'G.711 전화 음질의 도로명·지번·건물명 오인식을 복원하려고 한국어 음운 정규화, 가중 레벤슈타인 거리, SQLite `fts5vocab` 희소 Trigram 색인, 카카오 병렬 교차 검증과 상세주소·한글 수사 서버 분리를 3단계(v1→v3)로 직접 구현했습니다.',
            points: [
              '**유니코드 자모 분해(`0xAC00`) + 한국어 음운 정규화(`phonetic.py`)**: 연음(받침+`ㅇ`, `인의동→이늬동`), 비첫음절 `ㅢ→ㅣ`, 비음화·유음화·된소리(`CHO/JUNG/JONG_CANON`)를 정규화하고 **가중 레벤슈타인 거리(`lev(canon) + 0.3·lev(raw)`)**와 길이 차 가지치기(`max(2, len/4)`)를 적용했습니다.',
              '**숫자 발음 거리 & FTS5 희소 Trigram(`gazetteer.py`)**: 건물번호(`num_distance`, `211→"이백십일"`)와 도로명 숫자(`road_readings`, `2-1로→이일로`)까지 음운 비교하며, 642만 건물 SQLite(`names_vocab`, `fts5vocab`) 문서 빈도(`df`) 오름차순으로 희소 Trigram만 예산 내 선별해 `bm25` Top-200을 추출합니다.',
              '**카카오 병렬 교차검증 & v3 서버 경계 판정**: 로컬 보정과 카카오 검색을 병렬 시작(`asyncio.gather`, 주소 3.0s/도구 3.5s 계층 예산)해 도로명 음운 일치(`_same_road`)로 교차 검증하고, LLM에 맡기던 기본/상세주소 분리와 한글 수사 변환(`numbers.py`)을 서버 DB 판정으로 이관했습니다.',
            ],
            outcome:
              '자체 평가셋 v1 **106/106**(미존재 15/15), v2 **54/55**(오답 0·되묻기 10/10), v3 기본 **48/49**·상세 분리 **52/52**·수사 **17/17**',
            diagram: {
              type: 'trace',
              header: 'TRACE // ADDRESS RESTORATION (phonetic.py · gazetteer.py)',
              meta: '6.42M ROWS · v1→v3',
              ariaLabel: '인의동 2-1로 오인식 입력이 자모 분해와 연음 음운 정규화, SQLite FTS5 fts5vocab 희소 Trigram 1차 추출, 가중 레벤슈타인 거리 재순위를 거쳐 신정이펜1로로 확정되는 트레이스 도면',
              steps: [
                {
                  step: '01. STT INPUT',
                  title: '"인의동 2-1로"',
                  sub: ['G.711 오인식', 'road_readings()'],
                  tone: 'warn',
                },
                {
                  step: '02. 음운 정규화',
                  title: '인의→이늬→이니',
                  sub: ['0xAC00 자모 분해', '연음·비음화 치환'],
                  tone: 'own',
                },
                {
                  step: '03. FTS5 DB',
                  title: 'names_fts',
                  sub: ['fts5vocab df선별', 'BM25 Top-200'],
                  tone: 'own',
                  db: true,
                },
                {
                  step: '04. RE-RANK',
                  title: '신정이펜1로',
                  sub: ['가중거리 1위 확정', 'v3 상세·수사 분리'],
                  tone: 'ok',
                },
              ],
              formula: {
                label: 'WEIGHTED LEVENSHTEIN + PRUNING (phonetic.py)',
                code: 'd(q, c) = lev(canon) + 0.3 · lev(raw)',
                note: '|Δlen| > max(2, len/4) 조기 스킵 · 숫자도 num_distance() 비교',
              },
              verify: {
                label: '∥ KAKAO + v3 SERVER SPLIT',
                lines: ['로컬 ∥ 카카오 _same_road 교차검증', 'v2 54/55(오답0) · v3 상세 52/52'],
              },
            },
          },
          {
            title: '실시간 Decision API 호출 구조 & 제한 문맥(Bounded Context) 설계',
            summary:
              '통화 중 고객의 동의·거절·정정·업무 전환을 저지연·저비용으로 판별하기 위해 선택형 판단 분기, 발화 종료 기반 독립 API 호출, 최소 문맥 주입 구조를 설계하고 그림자 재생으로 정량 검증했습니다.',
            points: [
              '**선택형 판단 분기 & 무호출 스킵**: 현재 턴에 서버 확인·전환·종료 같은 선택형 판단이 필요할 때만 발화 종료 대기(`800ms`) 후 독립 `decisions.create`(`gpt-6-luna`)를 단건 호출하고, 일반 대화 턴은 호출을 생략합니다.',
              '**제한 문맥(Bounded Context) + 질문별 최소 사실**: 전체 통화 이력 대신 최근 완료 6발화·최대 3,000자(개인정보 제외)와 현재 질문에 필요한 최소 상태 사실만 구조화 스키마로 전달해 토큰 팽창과 문맥 오염을 막았습니다.',
              '**49통화 533발화 그림자 재생 검증**: 실제 통화 로그를 재생해 프롬프트·타임아웃(`1,500ms`)·문맥 범위를 반복 튜닝하며 재현율과 오탐(헛호출) 균형을 맞췄습니다.',
            ],
            outcome: '49통화 533발화 그림자 재생 재현율 **0.81 → 0.84** · 헛호출 **<7%**, 웜 호출(53회) **P50 251ms / P95 284ms**',
            diagram: {
              type: 'topology',
              layout: 'columns',
              header: 'ARCHITECTURE // BOUNDED CONTEXT DECISION API',
              meta: '6 TURNS · ≤3,000 CHARS · 251ms',
              ariaLabel: 'Live 발화 종료 800ms 감지와 선택형 판단 선별이 6발화 3000자 제한 문맥으로 독립 Decision API를 호출해 웜 P50 251ms로 응답하고 도메인 반영 및 533발화 그림자 재생 검증으로 이어지는 도면',
              columns: [
                {
                  tag: 'TRIGGER',
                  title: 'Live 전사 · 800ms',
                  sub: ['선택형 턴만 선별', '일반 턴 호출 생략'],
                  tone: 'base',
                  edge: 'BOUND',
                },
                {
                  tag: 'DECISION API',
                  title: 'gpt-6-luna 단건',
                  sub: ['최근 완료 6발화·3KB', '질문별 최소사실 주입', '웜 P50 251 / P95 284ms'],
                  tone: 'own',
                  edge: 'APPLY',
                },
                {
                  parallel: [
                    { title: '도메인 게이트 반영', sub: ['G1~G6 · timeout 1.5s', '모호 답 되묻기 분기'], tone: 'own' },
                    { title: '그림자 재생 검증', sub: ['533발화 재현율 0.84', '헛호출 <7% 유지'], tone: 'ok' },
                  ],
                },
              ],
              footer: 'SCOPE // 웜 호출 53회 단독 지연(P50 251ms)은 발화 종료 800ms 대기 구간과 구분해 측정(말끝→결과 P50 1.08~1.16s)',
            },
          },
        ],
        troubleshooting: [
          {
            title: '전사 조각 토큰 폭주(56.4만→2.1만) & Responses 위임 지연(19.7초→3.1초) 규명',
            problem:
              '초기 실시간 세션 판별에서 57발화 재생 기준 56.4만 토큰(별도 실통화 표본 1건 429회·40.6만 토큰)이 소모됐고, 백엔드 LLM 위임에서 함수 호출 전후 각각 약 9초씩 지연되며 고객 말끝부터 결과 발화까지 19.7초가 걸렸습니다.',
            cause:
              '전사 `delta` 조각마다 세션 전체 문맥을 반복 전송했고, 기본 티어 Responses 호출의 큐잉 지연과 느린 분류 모델 호출(P50 1.3초)이 겹쳤습니다. 대안으로 시험한 `commentary` 단독 재개는 27초 무응답 정지가 확인됐습니다.',
            solution:
              '스파이크(S0~S0d) 단계별 실측으로 `commentary` 단독 경로를 폐기하고 위임 Responses에 `service_tier="priority"`를 적용했으며, 의도 판별은 발화 종료 시 최근 6발화 제한 문맥만 넘기는 독립 Decision API로 분리했습니다.',
            result:
              '동일 57발화 재생 **564,141 → 21,069 토큰**(약 1/27, 별도 실통화 2건 표본 3.4~3.7천), Responses 표본(S0b) 함수 전 **8.9~9.1초 → 0.65초**·결과 후 **8.9초 → 0.5~0.9초**(말끝→발화 **19.7초 → 3.1초**), Decision 웜 **P50 251ms**.',
            diagram: {
              type: 'profiling',
              header: 'PROFILING // TOKEN & RESPONSES LATENCY SPIKE (S0~S0d)',
              meta: 'S0c 57-UTT REPLAY · S0b SAMPLE',
              ariaLabel: '기존 전사 조각마다 56.4만 토큰과 19.7초 위임 응답 지연을 발화 종료 독립 Decision API와 priority 티어로 2.1만 토큰, 251ms, 3.1초로 단축한 비례 프로파일링 차트',
              before: {
                label: 'AS-IS // delta 반복 트리거(56.4만 tok) + 일반 티어 위임(19.7초)',
                total: '56.4만 tok · 19.7초',
                segments: [
                  { pct: 68, label: '전사 delta 반복 입력 (56.4만 tok)', tone: 'warn' },
                  { pct: 15, label: '호출전 ~9s', tone: 'warn' },
                  { pct: 15, label: '결과후 8.9s', tone: 'base' },
                ],
              },
              after: {
                label: 'TO-BE // 독립 Decision(6발화) + Responses priority (commentary 27s 폐기)',
                total: '2.1만 tok · 3.1초',
                segments: [
                  { pct: 5, label: '', tone: 'ok' },
                  { pct: 6, label: '', tone: 'own' },
                ],
                callout: '← 토큰 1/27 · 위임 전 0.65s / 후 0.5~0.9s · 웜 251ms',
              },
              ticks: [
                { pct: 0, label: '0%' },
                { pct: 25, label: '25%' },
                { pct: 50, label: '50%' },
                { pct: 75, label: '75%' },
                { pct: 100, label: 'AS-IS 100%' },
              ],
              footer: {
                label: 'EVIDENCE // CONTROLLED REPLAY vs REAL CALL SAMPLE',
                text: '57발화 재생 564,141→21,069 tok · 별도 실통화 2건 3.4~3.7천 tok · S0b 표본 말끝→발화 19.7s→3.1s',
              },
            },
          },
          {
            title: 'Decision↔도구 비동기 레이스, 32초 침묵·인사 잘림 및 정규식 오탐 경로 해소',
            problem:
              '확정 직후 32초간 침묵하거나 마무리 인사 도중 통화가 끊겼고, 276통화 기록에서 N3 완료 문구 정규식 검사 26회 중 다수가 정상 접수 안내를 번복하는 오탐을 일으켰습니다.',
            cause:
              '무음 구간에도 지속 유입되는 `output_audio.delta`를 발화로 오인해 종료 감지가 밀렸고, 도구 실행이 Decision 반영을 기다리지 않는 비동기 레이스가 생겼습니다. 또한 모델 자율 발화를 정규식으로 사후 판정해 표현 변형에 취약했습니다.',
            solution:
              '종료 감지를 전사(`output_transcript.delta`) 기준으로 바꾸고, 도구 실행이 판단 반영까지 대기하는 `asyncio.Event` 동기화 게이트(`Runtime.deciding`)와 되읽기 대기 재발급·저신뢰도 되묻기를 구현했습니다. N3 정규식 경로를 폐기하고 업무 백엔드 `status=READY` 응답으로 완료를 확정했습니다.',
            result:
              '오디오 무음 오인·도구 선행 레이스·정규식 사후 판정 경로를 구조적으로 제거했고 114통화 무음 패턴 분류와 확인 대기 소실 경로를 보완했습니다(실통화 장기 0재발 여부는 별도 재측정 필요).',
            diagram: {
              type: 'sequence',
              beforeTitle: 'BEFORE // AUDIO.DELTA RACE & N3 REGEX',
              afterTitle: 'AFTER // Runtime.deciding + READY',
              ariaLabel: 'Live-1, AI Core, Backend 수직 라이프라인에서 오디오 델타 무음 지연과 도구 선행 레이스, N3 정규식 오탐 경로가 output_transcript.delta, Runtime.deciding 동기화 게이트, Backend READY 응답 확정으로 해소된 시퀀스 도면',
              before: {
                actors: ['Live-1', 'AI Core', 'Backend'],
                events: [
                  { kind: 'msg', from: 0, to: 1, y: 74, label: 'audio.delta(무음포함)', tone: 'warn' },
                  { kind: 'box', x: 64, y: 84, w: 184, h: 32, title: '✕ 도구 선행 실행 레이스', sub: 'Decision 반영 전 호출', tone: 'warn' },
                  { kind: 'box', x: 16, y: 126, w: 196, h: 32, title: '32초 침묵 · 인사 잘림', sub: '오디오 종료 신호 지연', tone: 'warn' },
                  { kind: 'box', x: 34, y: 168, w: 204, h: 32, title: '✕ N3 정규식 사후 판정', sub: '276통화 중 26회 다수 오탐', tone: 'warn' },
                ],
              },
              after: {
                actors: ['Live-1', 'AI Core', 'Backend'],
                events: [
                  { kind: 'msg', from: 0, to: 1, y: 74, label: 'output_transcript.delta', tone: 'own' },
                  { kind: 'box', x: 54, y: 86, w: 158, h: 34, title: 'GATE: Runtime.deciding', sub: 'asyncio.Event 판단 대기', tone: 'own' },
                  { kind: 'msg', from: 1, to: 2, y: 140, label: 'POST /orders (멱등)', tone: 'base' },
                  { kind: 'msg', from: 2, to: 1, y: 162, label: 'status=READY 확정', tone: 'ok' },
                  { kind: 'box', x: 36, y: 174, w: 206, h: 28, title: '✓ 레이스·정규식 경로 제거', tone: 'ok' },
                ],
              },
            },
          },
          {
            title: '전국 70만 건물명 FTS5 P95 5배 악화(525→181ms) & 로컬 지번 조인(392→7.7ms) 해결',
            problem:
              '전국 70만 건물명 FTS5 Trigram 검색을 도입한 직후 기존 주소 조회 P95가 100ms → 525ms로 5배 느려졌고, 로컬 지번·행정동 역조회 역시 P50 392ms가 걸려 외부 API 호출 시간과 맞먹었습니다.',
            cause:
              'FTS5 쿼리가 고빈도 일반 지명까지 포함한 모든 3글자 Trigram 포스팅 리스트를 전부 스캔하며 디스크 I/O가 폭증했고, 지번 조회는 819만 행 테이블을 복합 인덱스 없이 풀스캔해 조인했습니다.',
            solution:
              '`fts5vocab`(`names_vocab`)으로 Trigram별 문서 빈도(`df`)를 먼저 조회해 드문 Trigram부터 `50,000` posting 예산 내(4~6개)만 선별하는 `search_names`를 구현하고, SQLite에 `jibun_building`·`roads(road, sido)` 복합 인덱스와 `thread-local` 읽기 전용 연결을 적용했습니다.',
            result:
              'FTS5 v1 웜 벤치 **P95 525ms → 181ms**(−65.5%, v1 106/106 동일 유지), 로컬 지번 조회 **P50 392ms → 7.7ms**(약 50.9배, 카카오 146주소 대조 비교가능 145건 일치·불일치 0·카카오없음 1).',
            diagram: {
              type: 'faultpath',
              header: 'FAULT ISOLATION // FTS5 POSTING SCAN & JIBUN FULL SCAN',
              meta: 'FTS5 525→181ms · JIBUN 392→7.7ms',
              ariaLabel: 'FTS5 전체 Trigram 포스팅 스캔 P95 525ms와 819만 행 지번 풀스캔 P50 392ms를 fts5vocab df 기반 5만 posting 예산 선별 181ms와 복합 인덱스 7.7ms로 해결한 단면도',
              before: {
                label: 'BOTTLENECK // FTS5 전체 Trigram 스캔 + 819만 행 지번 무인덱스 조인',
                nodes: [
                  { title: 'FTS5 전체 MATCH', sub: '고빈도 3글자 풀스캔', fault: true, tone: 'warn' },
                  { title: '지번 819만행 조인', sub: '복합 인덱스 부재', fault: true, tone: 'warn' },
                ],
                result: ['FTS P95 525ms', '지번 P50 392ms'],
              },
              after: {
                label: 'OPTIMIZED // fts5vocab df 예산 선별 + 복합 인덱스·thread-local RO',
                nodes: [
                  { title: 'names_vocab df', sub: '5만 posting 예산 선별', tone: 'own', db: true },
                  { title: '복합 인덱스·RO연결', sub: 'jibun_building·roads', tone: 'own', db: true },
                ],
                result: ['FTS P95 181ms', '지번 P50 7.7ms'],
              },
            },
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '직렬 STT→LLM→TTS 대신 `gpt-live-1`과 `Responses priority` 티어 위임을 채택해 끼어들기와 응답 속도를 확보했습니다. 642만 건물 주소 DB(859MB)는 읽기 전용 볼륨으로 분리하고 로컬 음운·FTS5 검색과 카카오 교차 검증을 병렬화해 오인식과 외부 지연을 함께 줄였습니다.',
          },
          {
            title: '한계와 개선 방향',
            body: '잘못 전사된 건물번호가 같은 도로에 실재하는 경우는 DB만으로 탐지할 수 없어 주문 전 되읽기로 완화했고, 완료 안내는 백엔드 `READY` 응답으로 통제하되 Live 음성 재생 자체를 사전 차단하는 구조는 아닙니다. 인계 시점에 임시 관제(`/monitor`)와 회귀 테스트 자산이 정리된 만큼, 향후 재생 제어·회귀 자산 복원과 과거 배송 이력 기반 리랭킹이 과제입니다.',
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
      period: '2026.08~09 · SSAFY 15기 특화 프로젝트 최우수상',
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
      subtitle: '촬영한 인물을 다른 배경에\n합성하는 영상 AI 파이프라인',
      art: {
        model: 'layers',
        ariaLabel: 'MOTIF 홈 피드, 챌린지 슬롯 선택(중앙), 모티프 아티스트 패스 실제 앱 화면 3D 구성',
        fallbackSrc: './assets/motif-ui-challenge.jpg',
        fallbackWidth: 496,
        fallbackHeight: 1080,
        caption: '홈 피드 · 챌린지 슬롯 선택 · 모티프 아티스트 패스',
      },
      description:
        '서로 다른 공간에서 촬영한 아티스트와 팬의 영상을 자연스럽게 합성하는 AI 2인 팀 프로젝트입니다. SAM 2.1·MatAnyone 영상 분할 PoC 검증부터 연구용 멀티 모델 파이프라인의 Cloud Run GPU 서비스화와 가중치 I/O·CPU 프레임 보정 최적화까지 맡았습니다.',
      role: '영상 객체 분할 PoC · 멀티 모델 GPU 파이프라인 서비스화 · 추론/보정 최적화',
      stack: ['SAM 2.1', 'MatAnyone', 'SVOR', 'RelightVid', 'GVHMR', 'Cloud Run GPU'],
      award: 'SSAFY 15기 특화 프로젝트 최우수상',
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
        title: '연구용 멀티 모델 영상 AI를 온디맨드 GPU 서비스로',
        meta: '2026.08~09 · SSAFY 15기 특화 프로젝트 최우수상',
        summary:
          '서로 다른 공간에서 촬영한 아티스트와 팬의 영상을 자연스럽게 합성하는 AI 2인 팀 프로젝트입니다. 착수 단계의 영상 객체 분할·매팅·제거 GPU PoC(SAM 2.1·EfficientTAM-S·MatAnyone·ProPainter) 검증을 맡았고, 연구용 멀티 모델 파이프라인(SVOR·GVHMR·RelightVid)을 Cloud Run 온디맨드 GPU Job으로 서비스화하며 GCS FUSE 가중치 랜덤 I/O 병목과 Farneback CPU 직렬 보정 병목을 프로파일링으로 해결했습니다. 원 모델 연구와 팀원의 핵심 합성 본체·백엔드 업무 큐·앱 UI는 제 서빙·최적화 기여와 분리해 기술합니다.',
        diagram: {
          templateId: 'diagram-motif',
          title: '배경 사전계산(Job 1)과 요청 시 GPU 합성(Job 2) 분리',
          scrollLabel: 'MOTIF 구조도 · 가로 스크롤 가능',
          ariaLabel:
            'CHALLENGE 오프라인 사전계산 단계에서 GPU Job 1이 SVOR과 light_worker로 아티스트 배경 분석과 인페인팅을 49분 40초 내 1회 선계산해 S3 precomputed에 저장하고, 온라인 요청 단계에서 Cloud Run GPU Job 2가 seq_load 순차 RAM 로딩, Farneback 18워커 춤보정 병렬화, GVHMR 3D 포즈 및 RelightVid 합성을 실행해 QC 검증 후 S3 results에 저장하는 구조도',
          caption:
            'CHALLENGE 모드에서 아티스트 배경 분석·인페인팅을 오프라인 Job 1으로 분리하고, 온라인 Job 2에서는 가중치 순차 로딩과 Farneback 병렬화로 동일 입력 compose 내부 처리를 38.69분 → 25.82분(−33.3%)으로 단축했습니다.',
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
          title: 'GPU 가중치 I/O 및 CPU 프레임 보정 병목 최적화',
          caption:
            'Cloud Run GPU 실행 로그 계측 기준입니다. SVOR 1인 9청크 전체는 44분 → 13분, light_worker(22분 → 2.6분)까지 적용해 2인 오프라인 사전계산(precompute)을 49분 40초에 완주했습니다. 동일 입력 compose 내부 처리는 2,321.3초 → 1,548.9초(−33.3%)로 줄었습니다.',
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
            title: '영상 객체 분할·매팅·제거 GPU PoC (SAM 2.1 · EfficientTAM · MatAnyone)',
            summary:
              '본 파이프라인 착수 전, 클릭 프롬프트 기반 특정 인물 추적·알파 매팅·객체 제거와 마스크 외부 원본 화질 보존을 검증하는 GPU PoC(`SAM2_for_GPUserver`)를 직접 구현·벤치마킹했습니다.',
            points: [
              '**다중 세그멘테이션·매팅 백엔드 & 세션 상태 유지**: 특정 인물 클릭 추적이 불가능한 YOLO26 대신 `SAM 2.1 Base+`, `EfficientTAM-S`, `EdgeTAM`, `MatAnyone`, `ProPainter` 어댑터를 구축하고 세션별 `inference_state`를 유지해 Apple MPS 단일 클릭 **약 71ms**, H200 CUDA 720p60 순수 추적 **20fps**를 계측했습니다.',
              '**연속 교정(`EfficientTAM-S → MatAnyone`)**: 장시간 매팅 드리프트를 막기 위해 매 프레임 IoU 저하·마스크 소실·면적 급변 및 60프레임 주기를 감지하면 MatAnyone 메모리를 자동 재초기화하도록 구현했습니다.',
              '**경계 연산 분리 & 원본 알파 블렌딩**: 인물 분리(`erode`/좁은 feather)와 제거(`dilate`/넓은 feather)를 분리하고, 저해상도 추론 결과를 마스크 영역만 원본 해상도에 알파 블렌딩해 PoC 중간 합성 기준 마스크 외부 **PSNR = ∞**를 확인했습니다.',
            ],
            outcome: 'PoC 마스크 외부 **PSNR = ∞**(원본 픽셀 100% 보존), MPS 단일 클릭 **약 71ms**, H200 순수 추적 **20fps**',
            diagram: {
              type: 'trace',
              header: 'TRACE // VIDEO SEGMENTATION & MATTING POC (SAM2_for_GPUserver)',
              meta: 'H200 20fps · MPS ~71ms · PSNR = ∞',
              ariaLabel: '클릭 좌표 입력이 SAM 2.1/EfficientTAM 저해상도 추적, MatAnyone IoU/60프레임 연속 교정, 원본 해상도 마스크 알파 블렌딩을 거쳐 PSNR 무한대 원본 보존 출력으로 이어지는 트레이스 도면',
              steps: [
                {
                  step: '01. PROMPT',
                  title: '클릭 (x, y, 1)',
                  sub: ['대상/제외 지정', 'MPS 약 71ms'],
                  tone: 'base',
                },
                {
                  step: '02. TRACKING',
                  title: 'SAM 2.1 / ETAM',
                  sub: ['저해상도 마스크', 'H200 20fps'],
                  tone: 'own',
                },
                {
                  step: '03. MATTING',
                  title: 'MatAnyone 교정',
                  sub: ['IoU·면적 급변 감지', '60f 메모리 리셋'],
                  tone: 'own',
                },
                {
                  step: '04. COMPOSITE',
                  title: '원본 알파 합성',
                  sub: ['erode/dilate 분리', '외부 PSNR = ∞'],
                  tone: 'ok',
                },
              ],
              formula: {
                label: 'CONTINUOUS CORRECTION TRIGGER (MatAnyone + EfficientTAM-S)',
                code: 'reset if (IoU < τ) ∨ (area_drop) ∨ (frame % 60 == 0)',
                note: '매팅 드리프트 누적 방지 · 다중 인물 시 최고 신뢰도 자동 선택',
              },
              verify: {
                label: 'POC QUALITY & SPEED',
                lines: ['중간 합성 마스크 외부 PSNR = ∞', 'MPS 약 71ms · H200 추적 20fps'],
              },
            },
          },
          {
            title: '연구용 멀티 모델 영상 AI 파이프라인의 온디맨드 GPU Job 서비스화',
            summary:
              '노트북 중심의 연구용 영상 AI 파이프라인(SVOR · GVHMR · RelightVid · DWPose · SAM 2)을 모델별 격리 환경과 오프라인/온라인 분기 구조로 재편해 요청 시에만 기동되는 Cloud Run GPU Job으로 이식했습니다.',
            points: [
              '**`CHALLENGE` 2단계 분리 ↔ `job_type=MOTIF` 경량 분기**: CHALLENGE 모드는 아티스트 배경 분석·인페인팅을 오프라인 사전계산(Job 1, portable artifact + `ready.json`)으로 분리해 compose 중 배경 재인페인팅을 차단(`background_inference=disabled`)했고, 단일 배경 합성인 `MOTIF`는 SVOR·GVHMR 없이 경량 경로로 분기했습니다.',
              '**멀티 모델 격리 venv & CUDA 12.8 공용 이미지**: 충돌하는 모델 의존성을 전용 venv(메인·SVOR·GVHMR·RelightVid)로 격리하고 CUDA 12.8 기반 Hopper/Blackwell 공용 이미지(`pytorch3d`·static ffmpeg ≥5.1)와 GCS FUSE 가중치 외부 마운트를 구축했습니다.',
              '**AI 2인 팀 알고리즘 이식 & 입력 정책 통일**: 팀이 설계한 저주파 명암 전달·GVHMR 3D 자세/접지·깊이 가림 모듈을 서비스 계약에 맞게 이식하고, 다중 인물 검출 시 최고 신뢰도 선택 정책과 portable 경로 복원을 통합했습니다.',
            ],
            outcome: '상시 GPU 유휴 실행 회피 구조 구축, `CHALLENGE` 배경 재인페인팅 0회 및 Hopper·Blackwell 공용 서빙 확보',
            diagram: {
              type: 'topology',
              layout: 'columns',
              header: 'ARCHITECTURE // MULTI-MODEL ON-DEMAND GPU JOB',
              meta: 'CUDA 12.8 · ISOLATED VENVS · GCS FUSE',
              ariaLabel: 'CHALLENGE 오프라인 사전계산과 MOTIF 경량 요청이 모델별 격리 venv와 GCS FUSE 가중치 마운트를 갖춘 Cloud Run GPU Job으로 분기되어 QC 검증 후 S3 결과로 저장되는 도면',
              columns: [
                {
                  parallel: [
                    { title: 'CHALLENGE 사전계산', sub: ['배경·인페인팅 1회', 'S3 precomputed/'], tone: 'own', db: true },
                    { title: 'MOTIF 경량 경로', sub: ['assets/ + raw/', 'SVOR·GVHMR 생략'], tone: 'base' },
                  ],
                  edge: 'ROUTE',
                },
                {
                  tag: 'ISOLATED VENVS',
                  title: 'Cloud Run GPU Job',
                  sub: ['CUDA 12.8 Universal', 'SVOR·GVHMR·RelightVid', 'GCS FUSE 가중치 마운트'],
                  tone: 'own',
                  edge: 'VERIFY',
                },
                {
                  title: 'S3 results/ · QC',
                  sub: ['freeze·black 0/0 검증', '최종 합성 MP4 저장'],
                  tone: 'ok',
                  db: true,
                },
              ],
              footer: 'ISOLATION // 메인·SVOR·GVHMR·RelightVid venv 격리 · CHALLENGE compose 배경 재인페인팅 disabled 강제',
            },
          },
          {
            title: '공통 순차 RAM 로딩(seq_load.py), 멀티워커 보정 & 출력 자동 QC',
            summary:
              '대형 Diffusion/Transformer 가중치의 I/O 병목과 CPU 후처리 병목을 개별 모델 수정이 아닌 공통 런타임 계층으로 추상화하고, 합성 결과 무결성을 자동 검증하는 QC 경로를 구축했습니다.',
            points: [
              '**공통 가중치 순차 로더(`seq_load.py`)**: 최초 SVOR 몽키패치 검증 후 `safetensors.torch.load_file`·`torch.load`의 파일 경로 호출을 가로채 순차 RAM 읽기로 전환하는 idempotent 모듈로 공통화해 SVOR·RelightVid·GVHMR 경로에 일괄 적용했습니다.',
              '**CUDA 안전 `spawn` 멀티워커 병렬화**: GPU 추론 부모 프로세스의 `fork` 충돌을 피하기 위해 `spawn` 컨텍스트(최대 18워커, 워커당 OpenCV·BLAS 1스레드 제한)로 Farneback 광학 흐름 프레임 보정을 병렬화했습니다.',
              '**출력 영상 자동 QC**: 합성 완료 직후 프레임 수·해상도·FPS·오디오 정합성과 freeze/black frame 0/0 여부를 자동 점검해 깨진 영상이 결과 버킷에 올라가지 않도록 차단했습니다.',
            ],
            outcome: '가중치 로딩 SVOR **29.3→1.9분**·`light_worker` **22→2.6분**, compose 내부 처리 **2,321.3→1,548.9초(−33.3%)**',
            diagram: {
              type: 'topology',
              layout: 'hub',
              header: 'RUNTIME // SHARED SEQ_LOAD · SPAWN WORKERS · AUTO QC',
              meta: 'ZERO CORE-LOGIC DRIFT',
              ariaLabel: 'GCS FUSE 대형 가중치와 CUDA 추론 프레임이 공통 GPU 런타임 허브의 seq_load 순차 RAM 로딩과 spawn 18워커 병렬화를 거쳐 SVOR/RelightVid 단축, 춤보정 815에서 146초 단축, freeze/black 0/0 QC로 이어지는 도면',
              inputs: [
                { title: 'GCS FUSE 가중치', sub: ['6.66GiB safetensors', '랜덤 mmap 회피'], tone: 'base', db: true },
                { title: 'CUDA 추론 프레임', sub: ['DWPose 14ms/f', 'Farneback 보정 대기'], tone: 'base' },
              ],
              inEdge: 'HOOK',
              hub: {
                tag: 'RUNTIME OPT',
                title: '공통 GPU 런타임',
                sub: ['seq_load.py 순차 RAM', 'spawn 18워커·1스레드', 'idempotent 로더 패치'],
                tone: 'own',
              },
              outputs: [
                { title: 'SVOR · RelightVid', sub: '29.3→1.9m · 22→2.6m', tone: 'ok' },
                { title: '춤보정 CPU 병렬', sub: '815.3s → 145.8s', tone: 'ok' },
                { title: '출력 자동 QC', sub: 'freeze·black 0/0 · SHA', tone: 'own' },
              ],
              footer: 'PRINCIPLE // 핵심 합성 알고리즘 무변경 원칙 유지 · 런타임 로딩·병렬화·QC 계층만 분리 최적화',
            },
          },
        ],
        troubleshooting: [
          {
            title: 'GCS FUSE 6.66GiB 랜덤 mmap 병목 규명과 3차 실험: 2인 사전계산 49분 40초 완주',
            problem:
              '당시 Cloud Run GPU Job의 60분 실행 한도 안에서 2인 오프라인 사전계산(`precompute`)이 약 85분 소요로 반복 타임아웃됐고, compose의 RelightVid 단계에서도 약 16분간 무음 정지가 발생했습니다.',
            cause:
              'Blackwell GPU 추론 속도를 의심했으나 단계 계측 결과 SVOR 실제 추론은 3.55분에 불과했고, GCS FUSE 마운트 위 6.66GiB Transformer safetensors의 랜덤 접근(`mmap`) 로딩이 29.3분(SVOR 전체의 66%)을 점유했습니다.',
            solution:
              '1차 `low_cpu_mem_usage=False`(19.8분+ 지속)와 2차 `tmpfs` 스테이징(ENOSPC 실패)을 거쳐, 3차로 `safetensors.load_file`을 가로채 파일을 통째로 순차 RAM 읽기(`io.BytesIO`)로 적재하는 패치를 작성하고 RelightVid(compose 및 precompute `light_worker`)까지 확장했습니다.',
            result:
              'SVOR Transformer 로딩 **29.3분 → 1.9분**(−93.5%, 1인 9청크 SVOR **44분 → 13분**), RelightVid compose **1,463초 → 536.9초** · `light_worker` **22분 → 2.6분**, 2인 **오프라인 사전계산 49분 40초** 완주.',
            diagram: {
              type: 'profiling',
              header: 'PROFILING // GCS FUSE RANDOM MMAP → SEQUENTIAL RAM READ',
              meta: '2-PERSON PRECOMPUTE · LIMIT 60m',
              ariaLabel: 'Cloud Run 60분 한도선 대비 85분 초과로 실패하던 2인 오프라인 사전계산에서 SVOR 29.3분과 light_worker 22분 랜덤 mmap 로딩을 순차 RAM 읽기로 1.9분과 2.6분으로 줄여 49분 40초 완주한 프로파일링 바',
              limit: { pct: 70.6, label: 'LIMIT 60m' },
              before: {
                label: 'AS-IS // 2인 사전계산 약 85분 타임아웃 (SVOR 29.3m + light_worker 22m)',
                total: '~85분 · 타임아웃 ✕',
                segments: [
                  { pct: 34.5, label: 'SVOR 로딩 29.3m', tone: 'warn' },
                  { pct: 25.9, label: 'light_worker 22m', tone: 'warn' },
                  { pct: 38.0, label: '추론·후처리 → 60m 초과 ✕', tone: 'base' },
                ],
              },
              after: {
                label: 'TO-BE // seq_load.py 순차 RAM 읽기 적용 (SVOR 1.9m + light 2.6m)',
                total: '49분 40초 · 완주 ✓',
                segments: [
                  { pct: 3.5, label: '', tone: 'ok' },
                  { pct: 4.0, label: '', tone: 'ok' },
                  { pct: 50.9, label: '추론·후처리 포함 49m 40s 완주', tone: 'own' },
                ],
                callout: '✓ 통과',
              },
              ticks: [
                { pct: 0, label: '0m' },
                { pct: 23.5, label: '20m' },
                { pct: 47.1, label: '40m' },
                { pct: 70.6, label: '60m (한도)' },
                { pct: 100, label: '85m' },
              ],
              footer: {
                label: 'EXPERIMENTS // 1ST low_cpu_mem(FAIL) → 2ND tmpfs ENOSPC → 3RD RAM READ(WIN)',
                text: '실추론은 3.55분 · RelightVid compose도 1,463s→536.9s 단축 · GPU 스펙 교체 없이 I/O 패턴으로 해결',
              },
            },
          },
          {
            title: 'GPU 서버 춤보정 815.3초 → 145.8초 병렬화 & 180PNG SHA-256 결정론 검증',
            problem:
              'compose 실행에서 춤보정 단계가 815.3초(13.6분)를 점유하며 전체 처리 시간의 병목이 됐습니다. 초기에는 DWPose ONNX Runtime의 CPU fallback을 의심했고, 병렬 전환 시 부동소수점·프레임 순서 차이로 출력이 달라질 위험도 있었습니다.',
            cause:
              '계측으로 DWPose가 CUDA에서 프레임당 14ms로 정상 동작함을 확인해 CPU fallback 가설을 반증했고, 진짜 병목이 21 vCPU 중 1코어만 쓰는 단일 스레드 OpenCV Farneback 광학 흐름 루프임을 규명했습니다.',
            solution:
              'CUDA 부모 프로세스의 `fork` 충돌을 피하기 위해 `spawn` 방식 멀티프로세싱(최대 18워커, 워커당 OpenCV/BLAS 1스레드 제한)으로 전환하고, 실제 GPU 노드의 90프레임 합성 fixture에서 직렬(`WORKERS=1`) 대비 출력 PNG 180장의 **SHA-256 해시**를 1:1 대조 검증했습니다.',
            result:
              '90프레임 시험 **123.9초 → 12.2초**(10.2배, **PNG 180장 SHA-256 100% 일치**), 실서비스 춤보정 **815.3초 → 145.8초**(~5.6배), 동일 입력 compose 내부 처리 **2,321.3초 → 1,548.9초(38.69분 → 25.82분, −33.3%)**.',
            diagram: {
              type: 'profiling',
              header: 'PROFILING // FARNEBACK OPTICAL FLOW PARALLELIZATION',
              meta: 'SERVICE v30→v31 · 180 PNG SHA-256',
              ariaLabel: '실서비스 춤보정 단일 스레드 815.3초를 spawn 18워커 병렬화로 145.8초까지 5.6배 단축하고 90프레임 시험 123.9에서 12.2초 10.2배 및 180 PNG SHA-256 일치를 검증한 프로파일링 차트',
              before: {
                label: 'AS-IS // Farneback 단일 스레드 직렬 (v30 · 20 vCPU 유휴 · DWPose 14ms 정상)',
                total: '815.3초 (1.0×)',
                segments: [{ pct: 95, label: '직렬 프레임 보정 루프 · 815.3s (1 vCPU)', tone: 'warn' }],
              },
              after: {
                label: 'TO-BE // spawn 18워커 · 워커당 OpenCV/BLAS 1스레드 (v31)',
                total: '145.8초 (~5.6×)',
                segments: [{ pct: 17.0, label: '145.8s', tone: 'ok' }],
                callout: '← ~5.6배 단축 · 90f 시험 10.2배 · 180 PNG SHA-256 100% 일치 ✓',
              },
              ticks: [
                { pct: 0, label: '0s' },
                { pct: 23.3, label: '200s' },
                { pct: 46.6, label: '400s' },
                { pct: 69.9, label: '600s' },
                { pct: 95, label: '815s' },
              ],
              footer: {
                label: 'END-TO-END IMPACT // SAME-INPUT COMPOSE INTERNAL TIME',
                text: '동일 입력 compose 내부 2,321.3s → 1,548.9s (38.69분 → 25.82분, −33.3%) · fixture 123.9→12.2s',
              },
            },
          },
          {
            title: '영상 AI 런타임 메모리·포즈 추정·알파 검증 장애 계측 해결',
            problem:
              'Cloud Run 실행 중 ffmpeg 인코딩이 `BrokenPipe`로 중단됐고, 정지·저시차 카메라 입력에서 GVHMR 포즈 추정이 `None.matrix` 예외로 크래시했으며, 투명 WebM 출력 검증에서 알파 채널이 불투명으로 오판됐습니다.',
            cause:
              '`MemAvailable`(77GB 정상)과 단계별 `df`/`du` 계측으로 ffmpeg 실패가 메인 RAM 부족이 아닌 output 3Gi 소형 디스크 볼륨 ENOSPC임을 규명했습니다. GVHMR은 저시차에서 two-view VO 상대 포즈가 `None`을 반환해 크래시했고, WebM 검증은 기본 ffmpeg VP9 디코더가 `alpha_mode=1`을 무시하고 불투명으로 읽는 문제였습니다.',
            solution:
              'output 볼륨을 16Gi Memory 볼륨으로 전환하고 static ffmpeg(≥5.1)을 내장했으며, GVHMR two-view VO 실패 시 `4×4` 항등 행렬(identity) 폴백과 `pycolmap==4.0.4`·`opencv-python==4.11.0.86` 버전 고정을 적용했습니다. 투명 WebM 검증은 명시적 `libvpx-vp9` 디코더와 `alphaextract` 기준으로 정립했습니다.',
            result:
              'ffmpeg ENOSPC 중단 및 저시차 GVHMR 크래시 경로 해소, 투명 WebM 알파 보존 검증 기준 정립.',
            diagram: {
              type: 'faultpath',
              header: 'FAULT ISOLATION // ENOSPC · GVHMR VO · VP9 ALPHA CHECK',
              meta: 'df/MemAvailable · 4×4 ID · libvpx-vp9',
              ariaLabel: 'output 3Gi 디스크 ENOSPC ffmpeg 중단, GVHMR 저시차 None.matrix 크래시, 기본 VP9 디코더 알파 오판을 16Gi Memory 볼륨, 4x4 항등 폴백과 버전 고정, libvpx-vp9 alphaextract 검증으로 해소한 단면도',
              before: {
                label: 'FAULT PATH // 3Gi 디스크 ENOSPC · 저시차 포즈 크래시 · VP9 알파 오판',
                nodes: [
                  { title: 'ffmpeg BrokenPipe', sub: 'output 3Gi ENOSPC', fault: true, tone: 'warn' },
                  { title: 'GVHMR 저시차 VO', sub: 'None.matrix 크래시', fault: true, tone: 'warn' },
                  { title: '기본 VP9 디코더', sub: 'alpha_mode=1 오판', tone: 'warn' },
                ],
                result: ['인코딩 중단', '포즈 크래시'],
              },
              after: {
                label: 'FIXED PATH // 16Gi Memory 볼륨 · 4×4 항등 폴백 · libvpx-vp9 검증',
                nodes: [
                  { title: 'Memory 16Gi 전환', sub: 'RAM 77GB·df 계측', tone: 'own' },
                  { title: '4×4 항등 폴백', sub: 'pycolmap·cv2 고정', tone: 'own' },
                  { title: 'libvpx-vp9 검증', sub: 'alphaextract 확인', tone: 'own' },
                ],
                result: ['인코딩 완주 ✓', '포즈·알파 안정'],
              },
            },
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '상시 GPU 서버 유휴 실행을 피하기 위해 Cloud Run GPU Job 온디맨드 구조와 `CHALLENGE` 배경 사전계산을 채택했습니다. 특정 인물 클릭 추적이 불가능한 YOLO26 대신 `SAM 2.1 Base+`·`EfficientTAM-S`·`MatAnyone`을 검증했고, 핵심 합성 알고리즘은 유지한 채 `seq_load`·`spawn` 병렬화 계층으로 실행 성능을 개선했습니다.',
          },
          {
            title: '한계와 개선 방향',
            body: 'compose 단계에서도 사용자 리라이팅(`RelightVid` 20-step, 약 537초)이 남아 있어 전체 처리가 25분대 비동기 대기를 요구하며, 저조도·복잡 배경에서 경계가 흔들리는 한계가 있습니다. 추후 비활성 상태인 T5 임베딩 캐시 활성화, 독립 단계 DAG 병렬 컨테이너화, 세그멘테이션 입력 저조도 보정(CLAHE)이 남은 과제입니다.',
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
      period: '2026.07~08 · SSAFY 15기 공통 프로젝트 최우수상 · 팀장',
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
        '캡처한 스크린샷을 멀티모달 LLM으로 분석·종합 문서화하고 자연어로 다시 찾습니다. OpenSearch(BM25+bge-m3) 자연어 검색과 pgvector 연관 추천의 품질 보정, 768d 카테고리 Centroid 저장소, 역할 분리형 멀티 모델 LLM 아키텍처를 주도했습니다.',
      role: '팀장 · 멀티모달 AI 서버 코어 · 카테고리 벡터 저장소 · 검색/연관 보정',
      stack: ['Gemini 2.5 / 3.5 Flash', 'Vertex AI', 'pgvector', 'OpenSearch', 'FastAPI', 'google-genai'],
      award: 'SSAFY 15기 공통 프로젝트 최우수상',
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
          detail: '+31% · 혼입 ~13→3~4% (최종 0.65 절충)',
        },
        {
          label: '문장형 검색 복구',
          value: 'E2E 5/5 복구',
          detail: 'nori 불용어·단조성 가드 · OCR 30/41건 규명',
        },
      ],
      caseStudy: {
        title: '스크린샷을 검색·문서화 가능한 지식 벡터로',
        meta: '2026.07~08 · SSAFY 15기 공통 프로젝트 최우수상 · 팀장 · AI 리드',
        summary:
          '갤러리에 묻힌 쿠폰·일정·오류 화면을 멀티모달 LLM으로 분석해 자연어로 검색하고 Markdown으로 종합하는 서비스입니다. 팀장으로 기획·발표를 맡았고 AI 서버 초기 골격, OpenSearch 768d 카테고리 Centroid 저장소·재분석·공유 아이콘, 복수 이미지 종합 문서화, 역할 분리형 멀티 모델 LLM(Vertex AI/GMS), 문장형 BM25 검색 복구와 pgvector 연관 추천 보정을 주도했습니다. 팀원이 구현한 분석 융합(3콜→1콜)과 기본 OpenSearch 하이브리드 검색(BM25+bge-m3 kNN/RRF), 백엔드 비즈니스·안드로이드 UI는 경계를 분리해 기술합니다.',
        diagram: {
          templateId: 'diagram-modera',
          title: '멀티모달 분석·문서화와 벡터 검색·연관 경계',
          scrollLabel: 'MODERA 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '앱과 비동기 워커 계층에서 전달된 분석·문서 요청을 FastAPI AI 서버가 MinIO 원본 이미지와 함께 처리하고, 역할 분리된 Gemini 2.5 및 3.5 Flash(Vertex AI 생성)와 OpenSearch 768d 카테고리 Centroid·nori BM25 검색, pgvector 768d 합성 벡터 연관 추천으로 연결하는 구조도',
          caption:
            '자연어 하이브리드 검색은 OpenSearch(BM25+bge-m3 kNN/RRF), 연관 이미지·문서화 추천은 pgvector(768d 합성 벡터)로 책임을 분리해 운영했습니다.',
          labels: {
            extTitle: '앱 · 워커 계층',
            extSub1: '비동기 큐 · OCR',
            extSub2: '(타 파트 연동)',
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
            '좌측은 8월 9일 개인 보정 실험(2,367쌍, 하한 0.72/0.68) 결과이며 이후 팀이 시연 recall 우선 판단으로 최종 서비스 컷을 0.65/0.65로 재조정했습니다. 우측은 당시 단가표 기준 비교이며 실호출 로그에서 thoughts=None(thinking 0)을 검증했습니다.',
          groups: [
            {
              heading: '연관 이미지 무관 혼입률 (2,367쌍 개인 보정 실험)',
              scale: ['0%', '20%'],
              bars: [
                { label: '기존 · 요약 단독 임베딩 (하한 0.68)', value: '~13%', width: '65%' },
                { label: '보정 · 제목+태그+요약 합성 (하한 0.72)', value: '3~4%', width: '18%' },
              ],
            },
            {
              heading: '대량 분석(AGENT) 출력 단가 (1M 토큰, 당시 단가표)',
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
            title: 'OpenSearch 768d 카테고리 Centroid 저장소, 재분석 API & CRC32 공유 아이콘',
            summary:
              '재기동마다 휘발되던 인메모리 카테고리 벡터를 본문(bge-m3 1024d)과 분리된 Gemini 768d 전용 OpenSearch 인덱스로 영속화하고, 낙관적 동시성 제어·비전 무재호출 재분석·공유 아이콘 생성을 설계했습니다.',
            points: [
              '**전용 768d 인덱스 & 전역 시드 격리(`category_store.py`)**: 본문 검색 공간과 다른 Gemini 768d 전용 `{index}_categories` 인덱스를 구축해 전역 시드(`0:{name}`, `count=0`)와 사용자 누적 가중평균(`{uid}:{name}`)을 분리해 콜드스타트 단어 임베딩이 사용자 centroid를 오염시키지 않게 막았습니다.',
              '**낙관적 동시성 제어 & 매핑 자가 교정**: `if_seq_no` + `if_primary_term` 낙관적 락(409 충돌 시 3회 재시도)으로 동시 갱신 유실을 방지하고, auto-create `text` 매핑 드리프트(400)는 동명 Index Template 강제와 기동 시 `old→tmp→재생성→건수 대조` 자가 교정으로 복구했습니다.',
              '**거부 3중 배제 재분석 & CRC32 공유 아이콘**: 카테고리 변경 시 거부 목록(Spring ID·해시·현재값)을 3중 배제해 기존 텍스트·벡터만으로 재분류(원본 비전 재호출 0회)하며, 정규화 이름 CRC32 해시 기반 `gpt-image-1-mini` `{CRC32}.png` 1장을 전 사용자가 공유하도록 구성했습니다.',
            ],
            outcome: '카테고리 벡터 재기동 영속화, 매핑 드리프트 자가 교정 및 거부 재분석 비전 재호출 0회(단위 17케이스 검증)',
            diagram: {
              type: 'topology',
              layout: 'hub',
              header: 'ARCHITECTURE // OPENSEARCH 768d CENTROID & CRC32 ICON',
              meta: 'if_seq_no LOCK · 1024d ↔ 768d SPLIT',
              ariaLabel: 'Gemini 768d 요약 및 카테고리 임베딩이 OpenSearch 768d 카테고리 Centroid 저장소의 if_seq_no 낙관적 락을 거쳐 전역 시드 0:*, 사용자 누적 가중평균, 비전 0회 재분석과 CRC32 공유 아이콘으로 분기되는 도면',
              input: {
                tag: 'GEMINI 768d',
                title: '요약·카테고리 벡터',
                sub: ['정규화 CRC32 키', '본문 1024d와 분리'],
                tone: 'base',
              },
              inEdge: 'UPSERT',
              hub: {
                title: 'OpenSearch 768d',
                sub: ['{index}_categories', 'if_seq_no 409 재시도', 'Template 자가교정'],
                tone: 'own',
                db: true,
              },
              outputs: [
                { title: '전역 시드 (0:*)', sub: 'count=0 · 혼입 차단', tone: 'own' },
                { title: '사용자 Centroid', sub: '{uid}:* 누적 가중평균', tone: 'own' },
                { title: '재분석 · 공유 아이콘', sub: '비전 0회 · {CRC32}.png', tone: 'ok' },
              ],
              footer: 'REANALYZE // 거부 3중 배제(Spring ID·해시·현재값) · 원본 이미지 비전 재호출 0회 · 단위 17케이스 검증',
            },
          },
          {
            title: '복수 이미지 종합 문서화 API & 프롬프트/출력 계약 정제',
            summary:
              '검색 인덱스 사본에 의존하지 않고 사용자가 고른 1~30장 스크린샷의 분석 결과를 단일 프롬프트로 종합해 근거 링크가 연결된 Markdown 문서를 생성하는 파이프라인을 구축했습니다.',
            points: [
              '**검색 사본 비의존 문서화(`/internal/v1/documents`)**: 검색 색인 동기화 지연 영향을 없애기 위해 선택된 이미지의 제목·요약·태그·OCR 발췌를 직접 입력받아 주제별 종합 본문과 `sections[].imageIds` 근거 매핑을 구조화 JSON으로 생성합니다.',
              '**생성 품질 저하 패턴 프롬프트 교정**: 초기 모델이 이미지별 분절 나열, 메타데이터 직복사, 내부 ID(`[image_12]`) 본문 노출, 앱 헤더와 중복되는 `# title`을 반복 생성하는 문제를 스키마·프롬프트 규칙으로 제거해 AI 생성과 앱 렌더링 책임을 분리했습니다.',
              '**대용량 입력 안전장치**: 다수 이미지 종합 시 프롬프트 절단과 응답 지연 급증을 막기 위해 입력 필드별 길이 상한과 전용 문서 생성 모델(`gemini-3.5-flash`) 라우팅을 적용했습니다.',
            ],
            outcome: '검색 사본 비의존 1~30장 종합 문서화 API 구축, `sections[].imageIds` 근거 매핑 및 출력 구조 정비',
            diagram: {
              type: 'trace',
              header: 'TRACE // MULTI-IMAGE DOCUMENT SYNTHESIS (/internal/v1/documents)',
              meta: '1~30 IMAGES · STRUCTURED JSON',
              ariaLabel: '1에서 30장 이미지 분석 입력이 종합 프롬프트 규칙과 스키마 검증, Vertex AI Gemini 3.5 Flash 종합 생성을 거쳐 sections imageIds 근거 매핑이 포함된 구조화 Markdown으로 출력되는 트레이스 도면',
              steps: [
                {
                  step: '01. INPUT',
                  title: '1~30장 분석결과',
                  sub: ['제목·태그·요약·OCR', '검색사본 비의존'],
                  tone: 'base',
                },
                {
                  step: '02. PROMPT',
                  title: '종합 규칙·스키마',
                  sub: ['분절·직복사 금지', 'ID·헤더중복 제거'],
                  tone: 'own',
                },
                {
                  step: '03. SYNTHESIS',
                  title: '3.5-flash',
                  sub: ['Vertex AI 생성', '주제별 통합 서술'],
                  tone: 'own',
                },
                {
                  step: '04. OUTPUT',
                  title: '구조화 Markdown',
                  sub: ['sections[].imageIds', '앱 렌더링 분리'],
                  tone: 'ok',
                },
              ],
              formula: {
                label: 'OUTPUT CONTRACT // STRUCTURED JSON + EVIDENCE MAPPING',
                code: '{ title, markdown, sections: [{ heading, imageIds[] }] }',
                note: '메타데이터 직복사·내부ID 노출 차단 · 문단별 근거 이미지 ID 1:1 연결',
              },
              verify: {
                label: 'BOUNDARY SEPARATION',
                lines: ['검색 색인 동기화 지연 영향 0', 'AI(본문) ↔ 앱(헤더·출처 UI) 분리'],
              },
            },
          },
          {
            title: '역할 분리형 멀티 모델 LLM 아키텍처 (google-genai · thinking=0 · Vertex/GMS)',
            summary:
              '단일 고가 모델과 기본 thinking 활성화로 생기는 토큰 낭비를 줄이기 위해 작업 난이도별 모델 라우팅, 세대별 thinking 제어, 생성·임베딩 클라이언트 이원화를 구현했습니다.',
            points: [
              '**작업 역할별 모델 라우팅 & `google-genai` 이전**: 대량 이미지 분석(`gemini-2.5-flash`), 종합 문서화(`gemini-3.5-flash`), 경량 검색 질의 파싱(`gemini-2.5-flash-lite`)으로 역할을 나누고 `google-genai` SDK로 이전해 호출별 usage 계측 로그를 통합했습니다.',
              '**세대별 thinking 제어(`budget=0` 실측)**: `2.5` 계열은 `thinking_budget=0`, `3.x` 계열은 `thinking_level`로 세대 분기하고, 실호출 로그에서 `thoughts=None`(thinking 토큰 0)을 직접 검증했습니다.',
              '**Vertex AI 생성 / GMS 768d 임베딩 이원화**: 생성 호출은 Vertex AI Agent Platform(`enterprise=True`, `global`)으로 전환하되, 기존 pgvector·OpenSearch 적재 벡터 공간과 호환성을 지키기 위해 임베딩 클라이언트는 GMS `768d` 경로로 분리 유지했습니다.',
            ],
            outcome: '당시 단가표 기준 대량 분석 출력 **$9.00 → $2.50/1M**(−72%, 실제 월 청구액과 구분), 실호출 **thinking 0** 검증',
            diagram: {
              type: 'trace',
              header: 'TRACE // MULTI-MODEL ROUTING & THINKING CONTROL',
              meta: '$9.00 → $2.50/1M · thinking=0',
              ariaLabel: '요청이 google-genai SDK 라우터에서 대량 분석 2.5-flash budget=0, 종합 문서 3.5-flash Vertex AI, GMS 768d 임베딩으로 분리 라우팅되는 트레이스 도면',
              steps: [
                {
                  step: '01. ROUTER',
                  title: 'google-genai',
                  sub: ['세대별 thinking 분기', 'usage INFO 계측'],
                  tone: 'base',
                },
                {
                  step: '02. AGENT',
                  title: '2.5-flash',
                  sub: ['THINKING_BUDGET=0', 'thoughts=None 실측'],
                  tone: 'ok',
                },
                {
                  step: '03. DOCS / GEN',
                  title: 'Vertex AI',
                  sub: ['enterprise=True', '3.5-flash 종합문서'],
                  tone: 'own',
                },
                {
                  step: '04. EMBED',
                  title: 'GMS 768d',
                  sub: ['기존 벡터공간 보존', '불일치 단건 폴백'],
                  tone: 'own',
                  db: true,
                },
              ],
              formula: {
                label: 'UNIT PRICE BASIS // OUTPUT TOKEN (PER 1M, 당시 단가표)',
                code: '3.5-flash ($9.00, think ON) → 2.5-flash ($2.50, budget=0)',
                note: 'GMS_KEY(768d 임베딩) · GEMINI_API_KEY(Vertex 생성) 클라이언트 분리',
              },
              verify: {
                label: 'VERIFIED TELEMETRY',
                lines: ['당시 단가표 기준 출력 −72%', '실호출 thoughts=None (thinking 0)'],
              },
            },
          },
        ],
        troubleshooting: [
          {
            title: 'nori 문장형 자연어 검색 0건 복구 & OpenSearch 매핑 드리프트 자가 교정',
            problem:
              '팀의 기본 OpenSearch 하이브리드 검색(BM25 + bge-m3 kNN/RRF)에서 `"싸피와 관련된 사진"` 같은 문장형 자연어 질의가 0건을 반환했고, 초기 인덱스 자동 생성 시 카테고리 필드가 `text`로 고정되며 검색 400 오류가 발생했습니다.',
            cause:
              'OpenSearch `nori` 형태소 분석기가 문장형 질의를 조사·일반어 포함 8토큰으로 분해하며 BM25 `minimum_should_match`(75%) 조건을 통과하지 못했고, 후보풀과 승격 임계값의 비단조성이 겹쳤습니다. 매핑 오류는 템플릿 적용 전 문서 적재로 타입이 고착된 탓이었습니다.',
            solution:
              'BM25 불용어 스트립(F4c), 하이브리드 후보풀 `dis_max` msm 완화(`strict` 정확 검색 보호), F4b 승격 단조성 가드를 구현했습니다. 매핑 드리프트는 동명 Index Template 강제 및 기동 시 `old→tmp→재생성→이관 건수 대조` 자가 교정으로 해결했습니다.',
            result:
              '문장형 자연어 질의 OpenSearch 2.17 + nori 실코드 E2E **5/5 복구**(단위 12/12, 당시 검증 기준), 매핑 드리프트 기동 자동 복구 확보.',
            diagram: {
              type: 'faultpath',
              header: 'FAULT ISOLATION // NORI SENTENCE QUERY & MAPPING DRIFT',
              meta: 'E2E 5/5 · UNIT 12/12 · SELF-HEAL',
              ariaLabel: 'nori 8토큰 분해와 BM25 msm 75% 0건 차단, auto-create text 매핑 드리프트 400 오류를 불용어 스트립 F4c, 승격 단조성 가드 F4b, Index Template 기동 자가교정으로 복구한 단면도',
              before: {
                label: 'FAULT PATH // nori 8토큰 분해 · BM25 msm 75% 차단 · 매핑 드리프트',
                nodes: [
                  { title: 'nori 8토큰 분해', sub: '조사·일반어 포함', fault: true, tone: 'warn' },
                  { title: 'BM25 msm 75%', sub: '후보풀 0건 차단', fault: true, tone: 'warn' },
                  { title: 'auto-create text', sub: '매핑 드리프트 400', tone: 'warn' },
                ],
                result: ['자연어 0건', '검색 400'],
              },
              after: {
                label: 'FIXED PATH // 불용어 스트립(F4c) · 승격 단조성(F4b) · 기동 자가교정',
                nodes: [
                  { title: '불용어 스트립', sub: 'dis_max·strict 보호', tone: 'own' },
                  { title: '단조성 가드 F4b', sub: '후보·승격 일관성', tone: 'own' },
                  { title: 'Template 자가교정', sub: '재생성·건수 대조', tone: 'own', db: true },
                ],
                result: ['E2E 5/5 ✓', '단위 12/12'],
              },
            },
          },
          {
            title: 'pgvector 연관 추천 다중 컷 왜곡 해소 & 2,367쌍 코사인 분포 재보정',
            problem:
              'Spring worker의 pgvector 연관 이미지·문서화 추천에서 무관한 스크린샷이 약 13% 혼입됐고, 기준 이미지를 여러 장 선택할수록 오히려 무관한 이미지가 더 많이 통과하는 현상이 나타났습니다.',
            cause:
              '운영 2,218쌍 코사인 분포를 실측한 결과 요약(`summary`) 단독 임베딩의 문체 편향(무관 쌍 p50=0.529, p90=0.626)이 컸고, 다중 선택 시 기준 벡터 평균(`centroid`)으로 컷을 적용해 개별 이미지와 멀어도 평균 근처면 통과하는 기하학적 왜곡이 발생했습니다.',
            solution:
              '다중 선택의 순위(`centroid`)와 컷(기준 이미지별 개별 최대 cosine `max`)을 분리하도록 `SimilarImageRepository`를 수정하고, 카테고리 centroid(slot0)를 보존한 채 `제목+태그+요약` 합성 `documentVector`(slot1) 재임베딩과 백필 SQL을 적용한 뒤 2,367쌍 분포로 0.72/0.68 보정 실험을 수행했습니다.',
            result:
              '8월 9일 개인 보정 실험(2,367쌍, 0.72/0.68)에서 무관 혼입 **~13% → 3~4%**·유효 연관 **131 → 172쌍(+31%)**을 확인했습니다. 이후 팀이 시연 recall 우선 판단으로 최종 서비스 컷을 **0.65/0.65**로 재조정했습니다.',
            diagram: {
              type: 'distribution',
              header: 'CALIBRATION // pgvector 2,367 PAIRS & MULTI-SELECT MAX CUT',
              meta: 'EXP 0.68→0.72 · FINAL TEAM 0.65',
              ariaLabel: 'pgvector 2,367쌍 개인 보정 실험에서 무관 쌍 p50=0.53 대비 임계값을 0.68에서 0.72로 조정해 무관 혼입을 13%에서 3~4%로 줄이고, 우측에 다중 선택 순위(avg)와 컷(max) 분리 및 합성 재임베딩 파이프라인을 표시한 도면',
              plotTitle: 'pgvector 코사인 분포 (2,367쌍 보정 실험)',
              negLabel: '무관 쌍 (p50=0.53)',
              posLabel: '유효 연관 (합성벡터)',
              oldCut: '구 0.68 (~13%)',
              newCut: '보정 0.72 (3~4%)',
              plotNote: '합성 재임베딩 · 유효 +31% (최종 팀 컷 0.65 절충)',
              sideTitle: '다중 컷 왜곡 & 합성벡터',
              sideSteps: [
                { title: '요약 단독 + centroid컷', sub: '문체편향 · k↑ 왜곡', tone: 'warn' },
                { title: '순위(avg) ↔ 컷(max)', sub: '개별 최대 cosine 분리', tone: 'own' },
                { title: '제목+태그+요약 합성', sub: 'slot1 백필 · +31%', tone: 'ok' },
              ],
            },
          },
          {
            title: 'GMS 배치 임베딩 1건 회귀, 장문 OCR 중복(30/41건) 경계 규명 & 아이콘 레이스 완화',
            problem:
              '`google-genai` 이전 직후 GMS 프록시 배치 임베딩이 입력 개수와 무관하게 1개 벡터만 반환해 시드 적재가 깨졌고, 장문 OCR 중복이 프롬프트 절단(3,000/1,500자) 시 정상 한글을 밀어냈으며, 신규 아이콘 생성(~20초) 직전 콜백으로 2일간 404가 37건 발생했습니다.',
            cause:
              'GMS 프록시의 `batchEmbedContents` 응답 직렬화가 단건으로 축약되는 비호환이 있었고, 운영 OpenSearch·PostgreSQL 80자 이상 41건을 SQL 대조한 결과 41건 모두 AI 진입 전 Spring DB `rawText`와 길이가 100% 일치·30건에서 중복 서명이 확인돼 AI 진입 전 상류 입력 단계 문제임이 드러났습니다.',
            solution:
              '배치 임베딩에 반환 개수 불일치 시 조건부 단건 폴백·차원(768d)/순서 가드를 구현했습니다. OCR은 AI 측 단순 중복 제거가 이중언어 텍스트를 훼손할 위험을 피해 상류 입력 원인 리포트와 장당 토큰 기준선(2,871~3,526)을 공유했고, 아이콘은 완료까지 대기하는 `wait_pending(max 30s)`(`completedAt` 대기 전 고정)을 적용했습니다.',
            result:
              'GMS 배치 임베딩 회귀·무음 손상 차단(직접 Google 경로 17→1 RTT 유지), 41건 SQL 대조로 30건 상류 OCR 경계 규명 및 아이콘 선행 콜백 레이스 완화(배포 후 정량 재측정은 미수행).',
            diagram: {
              type: 'sequence',
              beforeTitle: 'BEFORE // GMS 1-VEC · RACE · OCR',
              afterTitle: 'AFTER // FALLBACK · WAIT · AUDIT',
              ariaLabel: 'AI Core, GMS/Icon, DB/App 수직 라이프라인에서 GMS 배치 임베딩 1건 반환 회귀, 아이콘 선행 콜백 404 37건, 상류 rawText OCR 중복 30/41건을 조건부 단건 폴백과 차원 가드, wait_pending 30초 대기, AI 경계 보존 리포트로 해결한 시퀀스 도면',
              before: {
                actors: ['AI Core', 'GMS·Icon', 'DB·App'],
                events: [
                  { kind: 'msg', from: 0, to: 1, y: 72, label: 'batchEmbed(17건)', tone: 'base' },
                  { kind: 'msg', from: 1, to: 0, y: 94, label: '✕ 1개 벡터만 반환', tone: 'warn' },
                  { kind: 'msg', from: 0, to: 2, y: 120, label: '아이콘 전 콜백 → 404×37', tone: 'warn' },
                  { kind: 'box', x: 14, y: 140, w: 236, h: 58, title: '✕ 상류 rawText 중복 유입', sub: ['OS·PG 41건 대조→30건 AI이전', '절단 시 정상 한글 탈락 위험'], tone: 'warn' },
                ],
              },
              after: {
                actors: ['AI Core', 'GMS·Icon', 'DB·App'],
                events: [
                  { kind: 'msg', from: 0, to: 1, y: 72, label: '개수 불일치→단건 폴백', tone: 'own' },
                  { kind: 'box', x: 14, y: 84, w: 176, h: 32, title: '768d 차원·순서 가드', sub: '직접경로 17→1 RTT 유지', tone: 'own' },
                  { kind: 'msg', from: 0, to: 2, y: 136, label: 'wait_pending(30s) 후 콜백', tone: 'ok' },
                  { kind: 'box', x: 14, y: 150, w: 236, h: 48, title: '✓ AI 경계·계약 보호 완료', sub: ['이중언어 훼손 dedupe 회피', '상류 리포트·토큰 기준선 공유'], tone: 'ok' },
                ],
              },
            },
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '생성 호출은 Vertex AI(Agent Platform)로 옮기되 임베딩은 GMS 768차원 경로로 유지해 기존 적재 벡터 공간과의 충돌을 피했습니다. 카테고리 벡터는 본문(`bge-m3` 1024d)과 분리된 전용 768d 인덱스로 격리했고 아이콘은 `{CRC32}.png` 공유 키로 매핑 테이블 없이 전 사용자 1장을 재사용했습니다.',
          },
          {
            title: '한계와 개선 방향',
            body: '개인 보정 실험(0.72/0.68) 이후 팀이 시연 recall을 우선해 최종 연관 컷을 0.65/0.65로 조정한 만큼 동일 익명 표본 기준 재측정이 남아 있습니다. 또한 인메모리 작업 저장소(`JobStore`)와 재기동 재큐잉은 단일 프로세스 전제이며 아이콘 대기가 분석 세마포어 슬롯(4개)을 점유하므로, Redis 상태 이전과 세마포어 분리가 후속 과제입니다.',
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
