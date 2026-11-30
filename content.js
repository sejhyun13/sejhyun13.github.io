// 포트폴리오 페이지의 모든 텍스트와 항목 데이터를 관리하는 파일입니다.
// 본문 인라인 서식: **강조**, `코드`, 줄바꿈(\n)을 지원합니다.

window.PORTFOLIO_CONTENT = {
  // 1. 메타 & 네비게이션
  meta: {
    title: '현승준 | 개발 포트폴리오',
    description:
      '현승준의 개발 포트폴리오. 실시간 음성 AI 에이전트(DVA), 영상 합성 GPU 인프라(MOTIF), 멀티모달 스크린샷 검색(MODERA) 프로젝트를 소개합니다.',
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
    projectNotesSuffix: '상세 기록',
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
            description: 'AI 코어, 비동기 서버, 주소 복원·GPU 서빙 파이프라인 주도',
          },
          {
            name: 'SQL',
            icon: 'tech-sql',
            level: 2,
            description: '행안부 642만 주소 SQLite 복합 인덱스·FTS5 튜닝 및 pgvector·운영 SQL 진단',
          },
          {
            name: 'JavaScript',
            icon: 'tech-js',
            level: 2,
            description: '실시간 관제(/monitor), PoC 브라우저 UI 및 포트폴리오 구현',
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
            description: 'Live-1·Backend LLM 위임, 멱등 도구 실행기 및 서버 확인 관문(G1~G5) 설계',
          },
          {
            name: 'Structured Outputs',
            icon: 'tech-json',
            level: 3,
            description: 'Decision API·Responses·Gemini JSON 출력 스키마 설계 및 검증',
          },
          {
            name: 'OpenAI-compatible API',
            icon: 'tech-openai',
            level: 3,
            description: 'OpenAI Live·Responses·Decision API 및 Google GenAI(Vertex/GMS) 통합',
          },
          {
            name: 'LangGraph',
            icon: 'tech-langgraph',
            level: 2,
            description: 'DVA v1 StateGraph 통화 흐름, 1,800건 동등성 검증 및 Studio 시각화',
          },
          {
            name: 'Vector Search & Retrieval',
            icon: 'tech-rag',
            level: 2,
            description: 'OpenSearch BM25 문장형 질의 복구, 카테고리 Centroid 저장소, pgvector 2,367쌍 재보정',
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
            description: '비동기 AI 코어 구축·리빌드(MODERA·DVA), Outbox 및 대규모 pytest 회귀 체계 운영',
          },
          {
            name: 'REST API',
            icon: 'tech-rest',
            level: 3,
            description: 'BE/AI 계약 설계, 멱등성 키, 세마포어·예산 기반 게이트웨이 구현',
          },
          {
            name: 'WebSocket',
            icon: 'tech-ws',
            level: 3,
            description: 'Full-Duplex 실시간 음성 세션(Sideband) 및 SSE 관제 스트리밍 제어 구현',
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
            description: '642만 건물 로컬 주소 DB, 희소 Trigram 최적화, Durable Outbox 구현',
          },
          {
            name: 'OpenSearch',
            icon: 'tech-opensearch',
            level: 2,
            description: '카테고리 Centroid 인덱스·낙관적 락, 매핑 드리프트 자가 교정 및 BM25 질의 복구',
          },
          {
            name: 'PostgreSQL',
            icon: 'tech-postgres',
            level: 2,
            description: 'pgvector 유사도 쿼리·임계값 실측 재보정(2,367쌍), 재임베딩 백필 및 운영 SQL 진단',
          },
          {
            name: 'Qdrant',
            icon: 'tech-qdrant',
            level: 1,
            description: 'GPU 오프라인 시 로컬 단독 부팅 분리 핫픽스 및 타 파트 RAG 연동',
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
            description: 'AI·Qdrant Compose 구성, 읽기전용 주소DB 볼륨·이미지 경량화 및 서버 캐시 빌드',
          },
          {
            name: 'Jenkins',
            icon: 'tech-jenkins',
            level: 2,
            description: 'flock 배포 잠금, Credential 주입, 서버 캐시 빌드 및 직전 릴리스 자동 롤백',
          },
          {
            name: 'GCP',
            icon: 'tech-gcp',
            level: 2,
            description: 'Cloud Run Job 온디맨드 GPU 서빙·가중치 순차 로딩 및 Vertex AI(Agent Platform) 연동',
          },
          {
            name: 'AWS',
            icon: 'tech-aws',
            level: 2,
            description: 'Lightsail·EC2 배포 및 S3 precomputed/ 사전계산 파이프라인 연동',
          },
          {
            name: 'Nginx',
            icon: 'tech-nginx',
            level: 2,
            description: 'SigV4 /s3/ 업로드 프록시 복구, 웹훅 미러링 및 /monitor SSE 리버스 프록시 연동',
          },
          {
            name: 'Linux',
            icon: 'tech-linux',
            level: 2,
            description: '운영 서버 로그·DB 진단, SSH·Bash 배포/롤백 스크립트 및 컨테이너 환경 운영',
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
            description: 'Python·FastAPI 개발, 원격 SSH·디버깅 및 확장 환경 운영',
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
            description: '두 메인 프로젝트 MR 리뷰, Jenkins 웹훅 자동 배포 연동 및 협업 관리',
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
            description: 'FastAPI·Spring REST API 엔드포인트 검증 및 요청 컬렉션 관리',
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

  // 5. 프로젝트
  projectsSection: {
    title: '프로젝트',
    roleLabel: '담당',
    awardLabel: '수상',
    stackLabel: '본인 담당 주요 기술',
    nextLabel: '다음 프로젝트',
    prsLabels: {
      problem: '문제',
      solution: '해결',
      result: '결과',
    },
  },

  projects: [
    // 5-1. DVA
    {
      id: 'dva',
      title: 'DVA',
      indexSummary: '음성 AI 에이전트 · 기업 연계',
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
      subtitle: '전화로 택배를 접수하는\nAI 상담원',
      art: {
        model: 'wave',
        ariaLabel: 'DVA 운영 콘솔 메인·통계·주문 화면과 실시간 음성 파형 3D 구성',
        fallbackSrc: './assets/dva-screen-home.jpg',
        fallbackWidth: 1100,
        fallbackHeight: 618,
        caption: '실시간 음성 파형 · DVA 운영 콘솔(메인·통계·주문)',
      },
      description:
        "디지털 물류·퀵서비스 플랫폼 '디버(Dver)'와의 기업 연계 프로젝트입니다. 실시간 음성 모델이 고객과 자연스럽게 통화하고 별도의 의도 판단 API와 업무 도구가 접수 의도·주소·주문 정보를 검증합니다.",
      role: 'AI 코어 아키텍처 · 음성 에이전트 서버 및 배포 인프라',
      stack: ['FastAPI', 'gpt-live-1', 'Decision API', 'LangGraph', 'SQLite FTS5', 'Jenkins'],
      caseStudy: {
        title: '전화 상담을 검증 가능한 주문으로',
        meta: '2026.10~11 · 디버(Dver) 기업 연계 · SSAFY 15기 자율 프로젝트',
        summary:
          'AI 코어 아키텍처와 음성 상담 제어·주소 복원·배포 인프라를 주도했습니다. 고객이 접수 순서를 바꾸거나 중간에 질문해도 통화를 자연스럽게 이어가면서 실제 주문 접수·취소는 서버 확인 관문과 백엔드 응답 검증을 거쳐 실행하도록 설계했습니다.',
        metricsLabel: 'DVA 핵심 성과 요약',
        metrics: [
          {
            label: '의도 판별 지연 (P50)',
            value: '1.3초 → 0.25초',
            detail: '80% 단축 · 웜 호출 251ms',
          },
          {
            label: '실통화 판별 토큰',
            value: '40만 → 3.7천',
            detail: '~99% 절감 · 리플레이 1/27',
          },
          {
            label: '지번 로컬 조회 (P50)',
            value: '392ms → 7.7ms',
            detail: '약 50배 단축 · 642만 건물 DB',
          },
        ],
        diagram: {
          templateId: 'diagram-dva',
          title: '음성 응대와 업무 판단의 경계',
          scrollLabel: 'DVA 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '고객 전화가 gpt-live-1로 연결되고, 본인이 설계한 FastAPI AI 코어 서버가 Decision API 의도 판별, gpt-6-luna 및 행안부 642만 주소 복원기(카카오 병렬 검증), SQLite Outbox 및 SSE 관제를 병렬 제어한 뒤 서버 확인 관문(G1~G5)을 거쳐 디버 Spring 서버로 주문을 전달하는 구조도',
          caption:
            '통화 흐름은 음성 모델이 맡고 상태 검증과 주문 실행은 서버의 확인 관문(G1~G5)과 백엔드 응답 검증이 통제합니다.',
          labels: {
            n1Title: '고객 전화',
            n1Sub: 'SIP · G.711 음성',
            n2Title: 'gpt-live-1',
            n2Sub: 'Full-Duplex 응대 · 끼어들기',
            n3Title: '디버 Spring 서버',
            n3Sub: '실제 주문 접수 · 취소',
            scope: '본인 설계 · 구현 범위 (AI 코어 서버 · 주소 복원 · 관제)',
            coreTitle: 'FastAPI AI 코어 서버',
            coreSub: '발화 종료(0.8s) 감지 · 상태·예산 제어',
            b1Title: 'Decision API',
            b1Sub1: '독립 의도 판별',
            b1Sub2: 'P50 250ms · 확인 관문',
            b2Title: 'gpt-6-luna · 주소 복원',
            b2Sub1: '642만 SQLite FTS5',
            b2Sub2: '∥ 카카오 교차 검증',
            b3Title: 'Outbox · 관제',
            b3Sub1: '60초 재전송 · 멱등 키',
            b3Sub2: '14구간 SSE /monitor',
            edgeGate: '확인 관문 (G1~G5)',
          },
        },
        charts: {
          title: '의도 판별 토큰과 응답 지연 개선',
          caption:
            '실통화 기준 토큰은 40만 → 3.4~3.7천(~99% 절감), 웜업 이후 독립 API 단독 호출(53회) 지연은 중앙값 251ms·P95 284ms였습니다.',
          groups: [
            {
              heading: '동일 로그 재생(57발화) 입력 토큰',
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
                { label: '개선 · 독립 Decision API', value: '250ms', width: '16.7%' },
              ],
            },
          ],
        },
        stories: [
          {
            title: '고정 질문 흐름에서 서버 확인 관문으로',
            problem:
              '42노드 LangGraph 고정 흐름은 고객이 순서를 바꾸거나 중간에 요금을 물으면 대화가 막혔고 음성 모델에 전권을 주면 미기록 주문을 완료했다고 답할 위험이 있었습니다.',
            solution:
              '통화 진행은 `gpt-live-1`에 맡기고 발화 종료(0.8s) 시 서버가 독립 Decision API로 의도를 판별하도록 리빌드했습니다. v1의 Two-Key 이중 확인을 거쳐 v2에서는 단일 정책 파일(`workflow.toml`) 기반 서버 확인 관문(G1~G5)과 확정 지연으로 접수·취소를 통제했습니다.',
            result:
              '백엔드 위임 생성 **~9초 → 0.5~0.9초**(`priority` 티어), 불필요한 상태 조회 **4/10 → 0/10** 감소.',
          },
          {
            title: '전국 642만 건물 데이터 기반 전화 주소 복원',
            problem:
              '전화 음질(G.711)에서 도로명·지번 오인식이 잦았고 전국 70만 건물명 FTS5 Trigram(3글자 색인)을 도입하자 기존 주소 조회 P95가 100ms에서 525ms로 악화했습니다.',
            solution:
              '행정안전부 건물 주소 데이터 약 642만 건을 로컬 SQLite로 구성하고 희소한 Trigram만 선별 조회했습니다. 로컬 복원과 카카오 검색을 병렬 실행해 도로명 음운 일치로 교차 검증하고 우편번호와 지번은 로컬에서 직접 조회했습니다.',
            result:
              '지번 조회 중앙값 **392ms → 7.7ms**(약 50배), 지역 생략·건물명 평가셋(v2) **1/55 → 54/55**(오답 0건), 기본 평가셋(v1) **106/106**.',
          },
          {
            title: '실통화 32초 침묵·인사 잘림 및 레이스 해결',
            problem:
              '택배 확정 직후 32초간 침묵하거나 마무리 인사 도중 전화가 끊겼고 운영 276통화 감사에서 정규식 문구 검사 오탐 26건이 나왔습니다.',
            solution:
              '무음 구간에도 이어지는 오디오 델타 대신 텍스트 전사(`output_transcript.delta`) 기준으로 발화 종료를 감지하고 도구 실행이 판단 반영을 기다리는 동기화 게이트(`Runtime.deciding`)를 도입했습니다. 정규식 검사를 폐기하고 백엔드 `READY` 응답으로 완료를 확정했습니다.',
            result:
              '32초 침묵·인사 잘림 및 정규식 오탐 **0건 재발**, 초기 75개에서 AI 파트 전체 **936개** 규모의 자동화 회귀 체계 정착.',
          },
          {
            title: '장애 재전송(Outbox), 기동 분리 및 관제',
            problem:
              '유휴 자동 중지된 외부 GPU 서버를 기동 경로에서 동기 검증하다 운영 컨테이너가 35회 연속 재시작했고 통화 종료 시 백엔드 타임아웃으로 주문이 유실될 위험이 있었습니다.',
            solution:
              '기동 경로에서 GPU 의존성을 제거하고 전송 결과가 불명확한 주문은 통화별 멱등성 키와 SQLite Outbox(재전송 대기 테이블)에 저장해 60초 주기로 재전송했습니다. 14개 구간 지연을 SSE(서버 푸시) `/monitor`로 중계하고 Jenkins에 배포 잠금과 자동 롤백을 넣었습니다.',
            result: 'GPU 오프라인 기동 실패 **35회 → 0회**, Stage 2 통화 등록 연쇄 유실 차단.',
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '직렬 STT→LLM→TTS 대신 `gpt-live-1`과 `priority` 티어 위임을 채택해 끼어들기와 응답 속도를 확보했습니다. 859MB 주소 DB는 읽기 전용 볼륨으로 마운트해 Docker 이미지를 111MB로 유지했습니다.',
          },
          {
            title: '한계와 개선 방향',
            body: '잘못 전사된 건물번호가 같은 도로에 실재하는 경우(약 15~27/60건)는 DB만으로 탐지할 수 없어 주문 전 되읽기로 완화했습니다. 향후 과거 배송 이력 기반 사전 확률 리랭킹과 편집 거리 연산의 Rust(PyO3) 분리를 검토하고 있습니다.',
          },
        ],
      },
    },

    // 5-2. MOTIF
    {
      id: 'motif',
      title: 'MOTIF',
      indexSummary: '영상 AI · 온디맨드 GPU 서빙',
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
      subtitle: '촬영한 인물을 다른 배경에\n합성하는 영상 AI',
      art: {
        model: 'layers',
        ariaLabel: 'MOTIF 홈 피드, 챌린지 슬롯 선택(중앙), 모티프 아티스트 패스 실제 앱 화면 3D 구성',
        fallbackSrc: './assets/motif-ui-challenge.jpg',
        fallbackWidth: 496,
        fallbackHeight: 1080,
        caption: '홈 피드 · 챌린지 슬롯 선택 · 모티프 아티스트 패스',
      },
      description:
        '서로 다른 공간에서 촬영한 아티스트와 팬의 영상을 자연스럽게 합성합니다. 영상 객체 분할·제거 PoC 검증부터 온디맨드 GPU 서빙 연동과 파이프라인 병목 최적화까지 맡았습니다.',
      role: '영상 AI 파이프라인 · 온디맨드 GPU 서빙 · 백엔드 연동',
      stack: ['GCP Cloud Run Job', 'SAM 2.1', 'SVOR', 'RelightVid', 'AWS S3', 'FastAPI'],
      award: 'SSAFY 15기 특화 프로젝트 최우수상',
      caseStudy: {
        title: '영상 합성을 요청마다 처리하는 GPU 서비스로',
        meta: '2026.08~09 · SSAFY 15기 특화 프로젝트 최우수상',
        summary:
          '팬이 한 번 촬영한 춤 영상을 아티스트 영상에 합성하는 플랫폼입니다. 브라우저 객체 분리·제거 PoC 구축, AWS EC2와 GCP Cloud Run Job 온디맨드 GPU 서빙 연동, 가중치 로딩·프레임 병렬화 최적화를 주도했습니다.',
        metricsLabel: 'MOTIF 핵심 성과 요약',
        metrics: [
          {
            label: 'SVOR 가중치 로딩',
            value: '29.3분 → 1.9분',
            detail: '93.5% 단축 · SVOR 44분 → 13분',
          },
          {
            label: '프레임 보정 병렬화',
            value: '123.9초 → 12.2초',
            detail: '10.2배 단축 · PNG 180장 일치',
          },
          {
            label: 'PoC 원본 화질 보존',
            value: 'PSNR = ∞',
            detail: '마스크 외부 100% 보존 · ±71ms',
          },
        ],
        diagram: {
          templateId: 'diagram-motif',
          title: '사전 계산과 요청 시 합성 분리',
          scrollLabel: 'MOTIF 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '오프라인 사전 계산 단계에서 GPU Job 1이 SAM 2.1, SVOR, RelightVid 저주파 데이터를 만들어 S3 precomputed에 저장하고, 온라인 요청 단계에서 팬 촬영본과 Spring Boot Job Call JSON이 본인이 연동·최적화한 GCP Cloud Run Job 2를 실행해 자세·접지·명암 보정과 프레임 병렬화 후 S3 결과로 저장하는 구조도',
          caption:
            '무거운 아티스트 영상 분석을 사전에 1회 계산해 두고 팬 요청 시에만 온디맨드 GPU Job을 실행해 유휴 비용을 없앴습니다.',
          labels: {
            offlineLabel: '오프라인 사전 계산 (아티스트 영상별 1회)',
            n1Title: '아티스트 영상',
            n1Sub: '34개 슬롯 원본',
            n2Title: 'GPU Job 1 · 사전 처리',
            n2Sub: 'SAM 2.1 · SVOR · RelightVid 저주파',
            n3Title: 'S3 precomputed/',
            n3Sub: '깊이 · 명암 · 기준 관절',
            onlineLabel: '온라인 요청 합성 (온디맨드 GPU 워커)',
            extTitle: 'AWS EC2 · Spring',
            extSub: 'Job Call JSON 비동기 호출',
            fanTitle: '팬 원테이크 영상',
            fanSub: 'AWS S3 raw/',
            scope: '본인 연동 · 최적화 구간',
            job2Title: 'GPU Job 2 · Cloud Run',
            job2Sub1: '순차 가중치 로딩 (seq_load)',
            job2Sub2: '자세(GVHMR) · 접지 · 명암 합성',
            job2Sub3: '멀티 워커 프레임 병렬 보정',
            job2Sub4: '60분 한도 내 49분 40초 완주',
            resTitle: 'S3 results/',
            resSub: '최종 합성 영상',
          },
        },
        charts: {
          title: 'GPU 파이프라인 병목 최적화',
          caption:
            '빌드 45회·Job 실행 37회 프로파일링 결과입니다. SVOR 전체 단계는 약 44분 → 13분, 별도 전체 합성 비교는 동일 입력 기준 38.69분 → 25.81분으로 줄었습니다.',
          groups: [
            {
              heading: 'SVOR Transformer 가중치 로딩 (Cloud Run Job)',
              scale: ['0분', '30분'],
              bars: [
                { label: '기존 · 랜덤 접근 로딩', value: '29.3분', width: '97.7%' },
                { label: '개선 · 순차 읽기 패치(seq_load)', value: '1.9분', width: '6.3%' },
              ],
            },
            {
              heading: '프레임 보정 시간 (90프레임 시험 영상)',
              scale: ['0초', '130초'],
              bars: [
                { label: '기존 · 단일 스레드 직렬 처리', value: '123.9초', width: '95.3%' },
                { label: '개선 · 멀티 워커 병렬화', value: '12.2초', width: '9.4%' },
              ],
            },
          ],
        },
        stories: [
          {
            title: '60분 제한을 넘기던 2인 영상 합성 완주',
            problem:
              'Cloud Run Job의 최대 실행 시간은 60분인데 비디오 인페인팅(SVOR) 단계만 44.2분이 걸려 2인 영상 합성 작업이 반복 타임아웃으로 실패했습니다.',
            solution:
              '단계별 소요 시간을 직접 프로파일링해 추론(3.55분)이 아니라 Transformer 가중치 로딩(29.3분)이 핵심 병목임을 확인했습니다. 상위 GPU 교체 대신 가중치를 순차적으로 읽어 메모리에 올리는 패치(`seq_load.py`)를 적용했습니다.',
            result:
              '가중치 로딩 **29.3분 → 1.9분**(93.5% 단축), SVOR 단계 **44분 → 13분**, 2인 영상 합성 **49분 40초** 완주.',
          },
          {
            title: '프레임 병렬화와 바이트 단위 동일성 검증',
            problem:
              '광학 흐름(Farneback) 기반 프레임 보정이 단일 스레드로 실행되어 21개 vCPU 중 대부분이 유휴 상태였고 병렬 전환 시 출력 프레임이 미세하게 달라질 위험이 있었습니다.',
            solution:
              '프레임 보정을 멀티 워커 병렬 구조로 전환하고 기존 직렬 경로(`WORKERS=1`)와 새 병렬 경로의 결과 이미지 전체를 SHA-256 해시로 대조했습니다.',
            result:
              '시험 영상(90프레임) 보정 시간 **123.9초 → 12.2초**(10.2배), 직렬·병렬 결과 **PNG 180장 바이트 단위 일치**.',
          },
          {
            title: '얼굴·의상은 유지하고 저주파 조명만 전달',
            problem:
              '생성형 Diffusion 리라이팅 모델을 인물에 직접 적용하면 얼굴과 옷 무늬가 흐려졌고 2D 바운딩 박스 기반 스케일 추정에서는 숙이거나 무릎을 굽힐 때 인물 크기가 요동쳤습니다.',
            solution:
              'RelightVid 참조 영상에서 넓은 영역의 완만한 명암 변화(저주파 성분)만 추출해 S3 `precomputed/`에 사전 저장하고 원본 인물에 적용했습니다. 3D 자세 추정(GVHMR)과 발 접촉 정보로 크기 요동과 발 미끄러짐을 줄였습니다.',
            result: '얼굴·의상 원본 선명도 보존 및 요청당 RelightVid 재추론 제거.',
          },
          {
            title: '브라우저 PoC 원본 화질 검증과 예외 처리',
            problem:
              '초기 PoC에서 ffmpeg `-shortest` 옵션으로 프레임이 탈락하고 4중 해상도 좌표계 혼선과 투명 WebM 알파 채널 증발이 발생했습니다.',
            solution:
              '낮은 해상도에서 SAM 2.1·LaMa를 실행하되 편집한 마스크 영역만 원본 해상도에 알파 블렌딩했고 `-vsync 0`·`yuva420p`로 프레임 수·FPS·오디오를 검증했습니다. 여러 인물이 잡힌 단일 촬영본은 최고 신뢰도 인물을 선택하도록 처리했습니다.',
            result:
              '마스크 외부 픽셀 **원본 100% 일치(PSNR = ∞)**, 클릭 응답 **±71ms**, H200 GPU 환경 **20fps** 실측.',
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '상시 GPU 서버의 유휴 비용을 없애려고 AWS EC2에서 요청 시에만 GCP Cloud Run Job을 기동하는 온디맨드 구조를 설계했습니다. 특정 인물 클릭 추적이 불가능한 YOLO26 대신 SAM 2.1 Base+를 선정했습니다.',
          },
          {
            title: '한계와 개선 방향',
            body: '저조도·복잡 배경에서 마스크 경계가 흔들리는 한계와 수십 분 단위의 비동기 대기 시간이 남아 있습니다. 앞으로 세그멘테이션 입력에만 저조도 보정(CLAHE)을 적용하고 깊이·관절·조명 같은 독립 단계를 DAG로 병렬 컨테이너화할 계획입니다.',
          },
        ],
      },
    },

    // 5-3. MODERA
    {
      id: 'modera',
      title: 'MODERA',
      indexSummary: '멀티모달 AI · 검색 인프라',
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
      subtitle: '스크린샷을 정리하고\n자연어로 다시 찾는 앱',
      art: {
        model: 'phone',
        ariaLabel: 'MODERA 자연어 검색 홈 스마트폰과 주변 멀티모달 분석 결과 카드 3D 구성',
        fallbackSrc: './assets/modera-screen-home.jpg',
        fallbackWidth: 320,
        fallbackHeight: 693,
        caption: '자연어 검색 홈 · 멀티모달 분석·문서화 카드',
      },
      description:
        '캡처한 이미지를 Gemini로 분석해 제목·태그·카테고리를 붙입니다. OpenSearch 한국어 형태소 검색과 pgvector 임베딩 검색을 결합해 기억나는 문장만으로도 스크린샷을 찾을 수 있습니다.',
      role: '팀장 · AI 분석 서버와 검색·스토리지·배포 인프라',
      stack: ['FastAPI', 'Gemini 2.5 / 3.5 Flash', 'pgvector', 'OpenSearch', 'MinIO', 'Jenkins'],
      award: 'SSAFY 15기 공통 프로젝트 최우수상',
      caseStudy: {
        title: '스크린샷을 검색 가능한 기록으로',
        meta: '2026.07~08 · SSAFY 15기 공통 프로젝트 최우수상 · 팀장 · AI·인프라 리드',
        summary:
          '갤러리에 묻힌 쿠폰·일정·오류 화면을 자연어로 다시 찾고 Markdown으로 정리하는 앱입니다. 팀장으로 기획과 발표를 맡았고 AI 분석 서버 골격, 카테고리 벡터·아이콘, 복수 이미지 문서화, LLM 비용 최적화, 검색·연관 추천 개선, 스토리지·배포 인프라를 개발했습니다. 안드로이드 UI와 백엔드 비즈니스 로직, 팀원이 맡은 분석 융합과 기본 하이브리드 검색 구현은 제외했습니다.',
        metricsLabel: 'MODERA 핵심 성과 요약',
        metrics: [
          {
            label: '대량 분석 출력 단가',
            value: '$9.00 → $2.50',
            detail: '단가표 기준 −72% · thinking 0 실측',
          },
          {
            label: '연관 이미지 무관 혼입',
            value: '~13% → 3~4%',
            detail: '2,367쌍 재보정 · 유효 연관 +31%',
          },
          {
            label: 'OCR 중복 원인 규명',
            value: '41건 중 30건',
            detail: '운영 DB·OpenSearch 대조 확정',
          },
        ],
        diagram: {
          templateId: 'diagram-modera',
          title: '업로드에서 분석·검색까지의 경로',
          scrollLabel: 'MODERA 구조도 · 가로 스크롤 가능',
          ariaLabel:
            '안드로이드 앱이 메타데이터를 Nginx 경유로 FastAPI AI 서버에 등록하고 이미지는 서명 URL로 MinIO에 직접 전송하면, 본인이 개발·최적화한 AI 서버가 파일 존재 확인 후 역할 분리된 Gemini 2.5 및 3.5 Flash로 분석·문서화를 수행하고 OpenSearch 카테고리 Centroid 저장소 및 pgvector 재임베딩과 연동하는 구조도',
          caption:
            '이미지 바이너리가 AI 서버 메모리를 거치지 않도록 서명 URL로 MinIO에 직송하고 파일 존재를 확인한 뒤 분석·문서화와 벡터 색인을 실행합니다.',
          labels: {
            extTitle: 'Android 앱',
            extSub1: 'ML Kit OCR',
            extSub2: '(클라이언트 팀)',
            scope: '본인 설계 · 구현 범위 (AI 서버 · 벡터/문서화 · 스토리지)',
            edge1: '① 메타 등록',
            edge2: '② 직송 PUT',
            n1Title: 'FastAPI · Nginx',
            n1Sub: 'SigV4 발급 · 완료 검증',
            n2Title: 'MinIO Storage',
            n2Sub: 'Presigned PUT · 아이콘',
            edge3: '③ 파일 존재 확인',
            n3Title: 'Gemini 2.5 · 3.5',
            n3Sub: '역할 분리 · thinking=0',
            n4Title: 'OpenSearch',
            n4Sub: 'Centroid · BM25 복구',
            n5Title: 'pgvector (768d)',
            n5Sub: '합성 재임베딩 · 임계값',
          },
        },
        charts: {
          title: '연관 이미지 품질과 LLM 단가 개선',
          caption:
            '운영 pgvector 2,367쌍 재보정으로 유효 연관 결과도 131 → 172쌍(+31%)으로 늘었고 google-genai SDK 이전 후 실호출 로그에서 thinking 토큰 0(thoughts=None)을 검증했습니다.',
          groups: [
            {
              heading: '연관 이미지 무관 혼입률 (운영 pgvector 실측)',
              scale: ['0%', '20%'],
              bars: [
                { label: '기존 · 요약 단독 임베딩 (하한 0.68)', value: '~13%', width: '65%' },
                { label: '개선 · 제목+태그+요약 합성 (하한 0.72)', value: '3~4%', width: '18%' },
              ],
            },
            {
              heading: '대량 분석(AGENT) 출력 단가 (1M 토큰, 단가표 기준)',
              scale: ['$0', '$10'],
              bars: [
                { label: '기존 · gemini-3.5-flash (thinking 기본 ON)', value: '$9.00', width: '90%' },
                { label: '개선 · gemini-2.5-flash (budget=0)', value: '$2.50', width: '25%' },
              ],
            },
          ],
        },
        stories: [
          {
            title: '업로드 전 구간 장애 3계층 동시 복구',
            problem:
              '등록 API는 200 OK를 반환했지만 MinIO 버킷에는 파일이 저장되지 않았고 안드로이드 PUT 요청에서 403(`SignatureDoesNotMatch`)과 재시도 불가 오류가 연쇄 발생했습니다.',
            solution:
              'Nginx에 `/s3/ → minio:9000`과 `/api/v1/` 라우팅을 복구하고 AI 컨테이너를 MinIO 네트워크(`infra_default`)에 연결했습니다. 코드에서는 `s3v4` 서명 명시, `uploaded_at` 기반 중복 판정 교정, 미업로드·스토리지 장애 분리, 전건 실패 시 실패 응답을 적용했습니다.',
            result:
              '서명 URL 발급 → PUT → 완료 검증 → 썸네일 생성 **전 구간 E2E 복구** 및 MinIO 비의존 단위 회귀 테스트 구축.',
          },
          {
            title: '문장형 검색 복구와 연관 이미지 실측 재보정',
            problem:
              '문장형 자연어 질의(`"싸피와 관련된 사진"`)가 BM25 `minimum_should_match`(75%)에 걸려 0건이 됐고 OpenSearch 매핑 드리프트(400)와 연관 추천 무관 혼입(약 13%)이 발생했습니다.',
            solution:
              'OpenSearch 동명 index template·기동 시 매핑 자가 교정과 BM25 불용어 스트립·후보풀 완화·승격 단조성 가드를 구현했습니다. 연관 추천은 Spring `pgvector` 다중 컷을 기준별 최대 유사도로 분리하고 `documentVector`를 제목+태그+요약 합성으로 재임베딩한 뒤 운영 2,367쌍으로 임계값을 재조정했습니다.',
            result:
              '문장형 질의 e2e 5/5 복구, 연관 이미지 무관 혼입 **약 13% → 3~4%** 감소 및 유효 연관 **131 → 172쌍(+31%)**.',
          },
          {
            title: 'LLM 비용 구조 재설계, Centroid 영속화 및 OCR 중복 규명',
            problem:
              '대량 분석이 고단가 `gemini-3.5-flash`($9/1M)와 기본 활성화된 thinking 토큰을 소비했고 메모리 기반 카테고리 벡터는 재기동마다 휘발됐으며 장문 OCR 중복이 프롬프트 절단 시 정상 한글을 밀어냈습니다.',
            solution:
              '`google-genai` SDK 이전과 기능별 모델 역할 분리로 `GEMINI_THINKING_BUDGET=0`·토큰 계측을 적용하고 생성 경로를 Vertex AI(Agent Platform)로 분리했습니다. 카테고리 centroid를 OpenSearch에 영속화해 배치 임베딩하고 운영 OpenSearch·PostgreSQL 41건을 SQL 대조해 30건의 OCR 중복이 안드로이드 전송 단계에서 발생함을 확정했습니다.',
            result:
              '대량 분석 출력 단가 **−72%**(단가표 기준)·thinking **0** 실측, 시드 임베딩 **17 RTT → 1 RTT**, OCR 상류 계약 위반 확정.',
          },
          {
            title: '문서화·아이콘 레이스 해소 및 다중 사용자 리팩토링',
            problem:
              '신규 카테고리 생성 시 백그라운드 아이콘 생성(~20초)보다 콜백이 먼저 나가 앱에서 404(이틀간 37건)가 반복됐고 단건 경로 7곳의 소유자 대조 누락과 재기동 시 `PROCESSING` 문서 고립 위험이 있었습니다.',
            solution:
              '복수 이미지 문서화 API를 검색 인덱스 비의존 경로로 구축하고 신규 아이콘 완성까지 콜백을 대기(`wait_pending`, 최대 30초)하도록 보완했습니다. 단건 7경로에 `_owned_image` 소유자 대조와 재기동 재큐잉을 추가하고 `main.py`를 1,321줄→258줄로 무동작변경 분리했습니다.',
            result:
              '신규 카테고리 빈 아이콘 404 레이스 해소, OpenAPI 24경로(4,660줄) **바이트 동일성** 유지, 다중 사용자 격리·복원력 확보.',
          },
        ],
        footer: [
          {
            title: '핵심 기술 선택',
            body: '수백 장 동시 업로드 시 AI 서버 OOM을 막으려고 MinIO Presigned PUT 직송을 채택했습니다. 생성 호출은 Vertex AI(Agent Platform)로 옮기되 임베딩은 GMS 768차원 경로로 유지해 기존 적재 벡터 공간과의 충돌을 피했고 카테고리 아이콘은 `{CRC32}.png` 공유 키로 매핑 테이블 없이 전 사용자 1장을 재사용했습니다.',
          },
          {
            title: '한계와 개선 방향',
            body: '인메모리 작업 저장소(`JobStore`)와 기동 시 끊긴 분석 재큐잉(`requeue_interrupted`)은 단일 프로세스 전제라 다중 워커 확장 시 중복 실행 위험이 있고 아이콘 대기가 분석 세마포어 슬롯(4개)을 점유합니다. 앞으로 Redis 상태 이전과 아이콘 대기 경로의 세마포어 분리를 적용할 계획입니다.',
          },
        ],
      },
    },
  ],

  // 6. 푸터
  footer: {
    name: '현승준',
    englishName: 'Seungjun Hyun',
    topLabel: '맨 위로',
  },
};
