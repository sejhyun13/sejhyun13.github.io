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
      implLead: '직접 설계하고 구현한 핵심 구조와 알고리즘입니다.',
      troubleTitle: '트러블슈팅',
      troubleLead: '실제 로그와 속도 계측, DB 대조로 원인을 찾아 구조적으로 해결한 문제들입니다.',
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
        "디지털 물류·퀵서비스 플랫폼 '디버(Dver)' 기업 연계 프로젝트입니다. 실시간 음성 모델(gpt-live-1)이 고객과 자연스럽게 통화하고, 별도의 의도 판별 API와 한국어 주소 복원 엔진·서버 확인 관문(G1~G6)이 정확한 주문을 보장합니다.",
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
              '초기 LangGraph 42노드 고정 흐름(가상 1,800통화·41,064행동 검증)은 고객이 말 순서를 바꾸거나 되묻기만 해도 대화가 막혔습니다. 이를 풀기 위해 말은 음성 모델이 이끌고 상태 변경과 주문 확정은 서버가 통제하는 v2 구조로 전면 개편했습니다.',
            points: [
              '**정책 파일 하나로 규칙 통일(`policy/workflow.toml`)**: 음성 지시문, 업무 위임 규칙, 의도 판별 질문 세트를 한 파일에서 함께 생성합니다. 관리자 말투(페르소나)와 핵심 업무 안전 규칙을 분리해 프롬프트가 서버 규칙과 어긋나는 문제를 막았습니다.',
              '**6단계 확인 관문(`G1~G6`)과 확정 직전 재검사**: 외부 의존성이 없는 순수 상태 모델(`app/domain`) 위에 대기 ID·필드 버전·질문 시점·신뢰도·통화 상태·위임 완료를 점검하는 6단계 관문과 확정 직전 재검사를 넣었습니다.',
              '**중복 방지 도구 실행과 버전 충돌 차단**: 도구 호출마다 `call_id` 중복 실행 방지(멱등) 캐시와 필드 버전 대조를 적용해, 비동기로 늦게 돌아온 주소 보정 결과가 최신 상태를 덮어쓰지 않게 막았습니다.',
            ],
            outcome: '불필요한 상태 조회 **4/10 → 0/10** 감소, 개발 단계 회귀 테스트 **680~936개** 구간 검증',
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
            title: '전사 조각마다 토큰 폭주(56.4만→2.1만) & 업무 위임 지연(19.7초→3.1초) 해결',
            problem:
              '초기 실시간 판별에서 57발화 재생 기준 56.4만 토큰(별도 실통화 1건 429회·40.6만 토큰)이 쓰였습니다. 또한 업무 LLM 위임 시 도구 호출 전후로 각각 약 9초씩 밀리며 고객 말끝부터 응답까지 19.7초가 걸렸습니다.',
            cause:
              '말이 끝나기도 전에 들어오는 전사 조각(`delta`)마다 전체 대화 문맥을 반복 전송했고, 일반 등급 `Responses` 호출의 대기 지연과 느린 분류 모델(P50 1.3초)이 겹쳤습니다. 대안으로 시험한 `commentary` 단독 재개는 27초간 멈추는 문제가 확인됐습니다.',
            solution:
              '단계별 실험(S0~S0d)으로 `commentary` 단독 방식을 버리고 위임 호출에 `service_tier="priority"`를 적용했습니다. 의도 판별은 말이 끝난 뒤 최근 6발화만 보내는 독립 Decision API로 분리했습니다.',
            result:
              '같은 57발화 재생 토큰 **564,141 → 21,069**(약 1/27, 별도 실통화 2건 표본 3.4~3.7천), 위임 표본(S0b) 호출 전 **8.9~9.1초 → 0.65초**·결과 후 **8.9초 → 0.5~0.9초**(말끝→응답 **19.7초 → 3.1초**), Decision 웜 **P50 251ms**.',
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
            title: '판별↔도구 실행 순서 충돌, 32초 침묵·인사 잘림 및 정규식 오탐 해소',
            problem:
              '주문 확정 직후 32초간 침묵하거나 마무리 인사 도중 전화가 끊겼습니다. 276통화 기록에서는 AI 발화를 정규식으로 검사하는 경로가 26회 작동하며 정상 접수 안내까지 번복하는 오탐을 냈습니다.',
            cause:
              '무음 구간에도 계속 들어오는 오디오 신호(`output_audio.delta`)를 말하는 중으로 오인해 종료 감지가 밀렸고, 도구 실행이 의도 판별 반영보다 먼저 돌아 상태가 꼬였습니다. 완료 여부도 백엔드 응답이 아니라 모델 발화 문구의 정규식에 의존했습니다.',
            solution:
              '발화 종료 기준을 텍스트 전사(`output_transcript.delta`)로 바꾸고, 도구가 판별 반영을 기다리도록 `asyncio.Event` 동기화 게이트(`Runtime.deciding`)와 되읽기 대기 재발급·애매한 답변 되묻기를 넣었습니다. 정규식 검사는 없애고 백엔드 `status=READY` 응답만으로 완료를 확정했습니다.',
            result:
              '무음 오인, 도구 선행 충돌, 정규식 사후 판정 원인을 구조에서 제거하고 114통화 로그 분석으로 확인 대기 누락 경로까지 보완했습니다.',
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
            title: '전국 70만 건물명 FTS5 속도 5배 저하(525→181ms) & 지번 조회(392→7.7ms) 해결',
            problem:
              '전국 70만 건물명 FTS5 검색을 추가하자 기존 주소 조회 P95가 100ms → 525ms로 5배 느려졌고, 로컬 지번·행정동 조회도 P50 392ms가 걸려 외부 API만큼 느렸습니다.',
            cause:
              'FTS5 쿼리가 흔한 지명 3글자 조합까지 전부 읽으며 디스크 I/O가 급증했고, 지번 조회는 819만 행 테이블을 인덱스 없이 처음부터 끝까지 훑고 있었습니다.',
            solution:
              '`fts5vocab`(`names_vocab`)으로 3글자 조합별 등장 빈도(`df`)를 먼저 보고, 드문 조합부터 50,000건 예산 안(4~6개)만 고르는 `search_names`를 만들었습니다. 지번 테이블에는 복합 인덱스(`jibun_building`, `roads(road, sido)`)와 스레드별 읽기 전용 연결을 적용했습니다.',
            result:
              'FTS5 웜 벤치 **P95 525ms → 181ms**(−65.5%, v1 106/106 정확도 유지), 로컬 지번 조회 **P50 392ms → 7.7ms**(약 50.9배, 카카오 146주소 대조 145건 일치·불일치 0·카카오없음 1).',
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
        '서로 다른 공간에서 촬영한 아티스트와 팬의 영상을 자연스럽게 합성하는 서비스입니다. SAM 2.1·MatAnyone 영상 인물 분할 PoC부터 여러 영상 AI 모델의 Cloud Run GPU 서비스화, 가중치 로딩·CPU 프레임 보정 속도 최적화까지 맡았습니다.',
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
        title: '연구용 멀티 모델 영상 AI를 요청형 GPU 서비스로',
        meta: '2026.08~09 · SSAFY 15기 특화 프로젝트 최우수상',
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
            title: 'GCS FUSE 6.66GiB 랜덤 로딩 병목 3차 실험: 2인 사전계산 49분 40초 완주',
            problem:
              'Cloud Run GPU Job 실행 한도(60분) 안에서 2인 오프라인 사전계산(`precompute`)이 약 85분 걸려 계속 타임아웃됐고, compose의 RelightVid 단계에서도 약 16분간 로그 없이 멈추는 구간이 발생했습니다.',
            cause:
              '처음엔 GPU 추론 속도를 의심했지만 단계별 시간을 재 보니 SVOR 실제 추론은 3.55분에 불과했습니다. 진짜 병목은 GCS FUSE 마운트 위 6.66GiB 가중치 파일을 랜덤 접근(`mmap`)으로 읽는 로딩(29.3분, SVOR의 66%)이었습니다.',
            solution:
              '1차 `low_cpu_mem_usage=False`(19.8분+ 지속)와 2차 `tmpfs` 임시 복사(용량 부족 실패)를 거쳐, 3차로 `safetensors.load_file`을 가로채 파일을 RAM으로 한 번에 순차 읽기(`io.BytesIO`)하는 패치를 만들었고 RelightVid(`light_worker` 포함)까지 넓혔습니다.',
            result:
              'SVOR 가중치 로딩 **29.3분 → 1.9분**(−93.5%, 1인 9청크 SVOR **44분 → 13분**), RelightVid compose **1,463초 → 536.9초** · `light_worker` **22분 → 2.6분**, 2인 **오프라인 사전계산 49분 40초** 완주.',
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
            title: '춤보정 815.3초 → 145.8초 병렬화 & PNG 180장 해시 100% 동일성 검증',
            problem:
              '합성 실행에서 춤보정 단계 혼자 815.3초(13.6분)를 차지했습니다. 처음에는 포즈 모델(DWPose)이 CPU로 느리게 도는 줄 알았고, 병렬로 바꿨을 때 출력 영상이 미세하게 달라질 위험도 걱정됐습니다.',
            cause:
              '직접 시간을 재 보니 DWPose는 GPU(CUDA)에서 프레임당 14ms로 정상 동작하고 있었습니다. 진짜 병목은 21개 vCPU 중 1코어만 쓰며 직렬로 도는 OpenCV Farneback 광학 흐름 보정 루프였습니다.',
            solution:
              'CUDA 프로세스 충돌을 피하는 `spawn` 방식 멀티프로세싱(최대 18워커, 워커당 OpenCV·BLAS 1스레드 제한)으로 전환했습니다. 실제 GPU 노드의 90프레임 시험 영상에서 기존 직렬 출력과 병렬 출력 PNG 180장의 **SHA-256 해시**를 1:1 대조해 결과가 완전히 같은지 검증했습니다.',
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
            title: '영상 AI 실행 중 디스크 부족·고정 카메라 포즈 오류·투명 채널 검증 장애 해결',
            problem:
              'Cloud Run 실행 중 ffmpeg 인코딩이 `BrokenPipe`로 멈췄고, 움직임이 적은 고정 카메라 영상에서 GVHMR 포즈 추정이 `None.matrix` 오류로 중단됐으며, 투명 WebM 출력이 불투명으로 잘못 판정됐습니다.',
            cause:
              '메모리(`MemAvailable` 77GB 여유)와 디스크(`df`/`du`)를 단계별로 확인해 보니 RAM 부족이 아니라 output 3Gi 소형 디스크 용량 초과(ENOSPC)였습니다. GVHMR은 카메라 움직임이 거의 없을 때 상대 포즈가 `None`으로 나와 멈췄고, WebM은 기본 ffmpeg VP9 디코더가 투명 정보(`alpha_mode=1`)를 무시하고 읽고 있었습니다.',
            solution:
              'output 경로를 16Gi 메모리 볼륨으로 바꾸고 최신 static ffmpeg(≥5.1)을 넣었습니다. GVHMR 포즈가 `None`이면 변화 없음을 뜻하는 `4×4` 기본 행렬(identity)로 안전하게 넘어가게 고치고 `pycolmap`·`opencv` 버전을 고정했으며, 투명 WebM 검증은 `libvpx-vp9` 디코더와 `alphaextract` 기준으로 바로잡았습니다.',
            result:
              '인코딩 중단과 고정 카메라 포즈 크래시를 막고, 투명 WebM 알파 보존 검증 기준을 안정화했습니다.',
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
        '캡처한 스크린샷을 멀티모달 LLM으로 분석·종합 문서화하고 자연어로 다시 찾는 서비스입니다. OpenSearch 문장형 검색 개선, pgvector 연관 추천 보정, 768차원 카테고리 대표 벡터 저장소, 역할별 멀티 모델 LLM 구조를 주도했습니다.',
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
        meta: '2026.07~08 · SSAFY 15기 공통 프로젝트 최우수상 · 팀장 · AI 리드',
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
                  sub: ['MRL 3072→768 축소', '벡터 호환·단건 폴백'],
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
            title: 'nori 문장형 검색 0건 복구 & OpenSearch 인덱스 타입 오류 자동 복구',
            problem:
              'OpenSearch 하이브리드 검색에서 `"싸피와 관련된 사진"` 같은 자연어 문장을 검색하면 결과가 0건으로 나왔고, 초기 자동 생성된 인덱스의 카테고리 필드가 `text`로 고정되며 검색 400 오류가 발생했습니다.',
            cause:
              '한국어 형태소 분석기(`nori`)가 문장을 조사·일반어 포함 8개 토큰으로 잘게 쪼개면서 BM25 최소 일치 조건(`75%`)에 걸렸습니다. 타입 오류는 인덱스 템플릿이 적용되기 전에 문서가 먼저 들어가 매핑이 굳어 버린 탓이었습니다.',
            solution:
              'BM25 불용어 제거(F4c), 후보풀 `dis_max` 일치 기준 완화(정확 검색 `strict` 보호), 승격 순서가 뒤집히지 않게 막는 단조성 가드(F4b)를 넣었습니다. 매핑 오류는 동명 템플릿 강제와 기동 시 자동 재생성·건수 대조 복구로 해결했습니다.',
            result:
              '문장형 검색 OpenSearch 2.17 + `nori` E2E **5/5 복구**(단위 12/12), 인덱스 타입 오류 기동 자동 복구 확보.',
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
            title: 'pgvector 연관 추천 다중 선택 왜곡 해소 & 2,367쌍 유사도 분포 재보정',
            problem:
              '연관 이미지·문서화 추천에서 상관없는 스크린샷이 약 13% 섞여 나왔고, 기준 이미지를 여러 장 고를수록 오히려 무관한 이미지가 더 많이 딸려 나왔습니다.',
            cause:
              '운영 2,218쌍 점수를 직접 뽑아 보니 요약문만 임베딩하면 비슷한 문체 때문에 무관한 쌍도 점수가 높게 나왔습니다(무관 p50=0.529, p90=0.626). 또 여러 장을 고를 때 평균 벡터로 걸러내면 개별 이미지와 멀어도 평균 근처면 통과하는 왜곡이 생겼습니다.',
            solution:
              '여러 장을 고를 때 순위는 평균 벡터로 정하되, 통과 기준은 각 기준 이미지와의 **최대 유사도(`max`)**로 분리하도록 `SimilarImageRepository`를 고쳤습니다. 또 카테고리 벡터(slot0)는 유지한 채 `제목+태그+요약` 합성 `documentVector`(slot1)로 다시 임베딩(백필 SQL)하고 2,367쌍으로 기준값(0.72/0.68)을 보정했습니다.',
            result:
              '2,367쌍 보정 실험(0.72/0.68)에서 무관 혼입을 **~13% → 3~4%**로 줄이고 유효 연관을 **131 → 172쌍(+31%)**으로 늘렸습니다. 최종 서비스에서는 시연 누락을 줄이려 기준을 **0.65**로 완화해 적용했습니다.',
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
            title: 'GMS 배치 임베딩 1건 오류, 장문 OCR 중복(30/41건) 규명 & 아이콘 404 충돌 완화',
            problem:
              'SDK 이전 직후 GMS 배치 임베딩이 여러 건을 보내도 벡터 1개만 돌려주어 시드 적재가 깨졌습니다. 또 긴 OCR 중복 문자열이 프롬프트 절단 시 정상 한글을 밀어냈고, 신규 아이콘이 만들어지기 전 콜백이 먼저 나가 2일간 404가 37건 생겼습니다.',
            cause:
              'GMS 프록시가 배치 임베딩 응답을 1건으로 줄여 반환하는 비호환이 있었습니다. OCR 중복은 운영 OpenSearch와 PostgreSQL 41건을 직접 대조한 결과 모두 AI 진입 전 원본 DB(`rawText`)와 길이가 100% 같고 30건에 중복 흔적이 있어 AI 이전 입력 단계 문제임이 확인됐습니다.',
            solution:
              '배치 응답 개수가 어긋나면 자동으로 단건 호출로 전환하고 차원(768d)·순서를 검사하게 막았습니다. OCR은 AI 쪽에서 무리하게 지우면 한·영 병기 텍스트까지 훼손될 수 있어 상류 원인 리포트와 토큰 기준선(2,871~3,526)을 공유했고, 아이콘은 생성이 끝날 때까지 콜백을 최대 30초 기다리는 `wait_pending()`을 적용했습니다.',
            result:
              'GMS 배치 임베딩 오류를 차단하고(직접 경로 17→1 RTT 유지), 41건 DB 대조로 30건의 상류 OCR 중복 원인을 규명했으며, 아이콘 선행 콜백 충돌을 완화했습니다.',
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
