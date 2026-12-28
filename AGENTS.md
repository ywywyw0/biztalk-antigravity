# AGENTS.md — 업무 말투 변환기 (BizTalk)

이 문서는 `biztalk_antigravity` 프로젝트의 개요와, 이 프로젝트에서 **Antigravity**가 코드를 계획·작성·수정·검증할 때 반드시 지켜야 할 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (One Day Vibe Coding 프로젝트)
- **목적**: 사용자가 전달하고 싶은 내용을 편하게 입력하고 수신 대상을 선택하면, AI가 상황에 맞는 적절한 한국어 비즈니스 말투로 변환해 주는 웹 서비스
- **현재 상태**: STEP 2 백엔드 구현 완료 (`backend/` FastAPI 서버, `solar-pro4` 연동, `/api/convert`·`/health`·`/docs`·정적 라우팅 구현 및 검증 완료, STEP 3 프론트엔드 구현 예정)
- **참고 문서**:
  - [개요서_업무말투변환기.md](./개요서_업무말투변환기.md): 서비스 목적, 사용자, 핵심 흐름
  - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md): 완료 체크리스트, 기술 스택, API 명세, 구현 순서

---

## 2. 기술 스택 및 아키텍처

```text
사용자 화면 (HTML/CSS/JS) ──▶ 백엔드 API (Python FastAPI) ──▶ AI 모델 (Upstage solar-pro4)
```

| 영역 | 기술 | 비고 |
|---|---|---|
| **프론트엔드** | HTML5 / CSS3 / JavaScript (ES6+) | 프레임워크 없음 (Vanilla) |
| **백엔드** | Python 3.11+ / FastAPI / Uvicorn | Swagger UI(`/docs`), 정적 페이지(`index.html`) 라우팅 포함 |
| **AI 연동** | `langchain`, `langchain-upstage` | Upstage `solar-pro4` 모델 사용 |
| **환경 변수** | `python-dotenv` | `.env` 내 `UPSTAGE_API_KEY` 관리 |
| **배포** | GitHub / Vercel | 프론트엔드·백엔드 배포 |

---

## 3. 프로젝트 구조

### 현재 루트 구성
- `.agents/mcp_config.json`: MCP 서버 설정 (`github`, `context7`, `playwright`)
- `.agents/skills/karpathy-guidelines/SKILL.md`: 코딩 행동 지침
- `.agents/skills/frontend-design/SKILL.md`: UI/UX 디자인 지침
- `.env`: API 키 등 환경 변수 (Git 추적 제외)
- `.gitignore`: `.env` 등 제외 목록
- `개요서_업무말투변환기.md`, `PRD_업무말투변환기.md`: 기획/요구사항 문서

### 구현 목표 디렉토리 구조 (`PRD_업무말투변환기.md` 기준)
```text
biztalk_antigravity/
├── .venv/                      # Python 가상환경
├── backend/
│   ├── main.py                 # FastAPI 앱 + CORS + 정적 페이지 라우팅
│   ├── routers/
│   │   └── convert.py          # /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py   # LangChain + solar-pro4 연동
│   ├── prompts/
│   │   └── templates.py        # 수신 대상별 프롬프트 템플릿
│   ├── models/
│   │   └── schemas.py          # Pydantic 요청/응답 스키마
│   └── requirements.txt        # 의존성 목록
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
├── .env
├── .gitignore
├── AGENTS.md
├── 개요서_업무말투변환기.md
└── PRD_업무말투변환기.md
```

---

## 4. 핵심 기능 및 API 명세 요약

### 필수 기능 범위 (In-Scope)
- **수신 대상 4종**:
  - `boss` (상사 / 임원): 격식 있는 경어체, 공손하고 간결하게
  - `colleague` (타팀 동료): 정중하고 협조적인 업무 어조
  - `client` (고객 / 외부): 친절하고 신뢰감을 주는 서비스 어조
  - `team` (팀 내 동료): 간결하고 실무적인 어조
- **API 엔드포인트**:
  - `POST /api/convert`: `{ text, target_audience }` → `{ converted_text, target_audience, original_text }` (422 / 500 에러 응답 포함)
  - `GET /health`: `{ "status": "ok" }`
  - `GET /docs`: FastAPI Swagger UI
- **프론트엔드 UX**: 텍스트 입력창, 수신 대상 4종 선택 버튼, `[변환하기]` 호출 및 로딩 표시, 결과 출력, `[복사하기]` 클립보드 복사

### 제외 범위 (Non-Goals — 임의 구현 금지)
- 로그인 / 회원 기능
- 변환 이력 저장 (DB 구성)
- 과도한 디자인 고도화 (핵심 기능 우선)
- 복잡한 에러 재시도 로직

---

## 5. Antigravity 준수 규칙

### 5.1. PRD 기반 바이브 코딩 3원칙
1. **완료 기준 우선**: `PRD_업무말투변환기.md`의 체크리스트와 요구사항 범위 내에서만 구현하며, 요청받지 않은 부가 기능(로그인, DB, 이력 저장 등)을 임의로 추가하지 않습니다.
2. **조사 먼저, 구현 나중**: `langchain-upstage`, `solar-pro4`, FastAPI 등 외부 패키지/API를 연동하기 전에 반드시 최신 사용법과 패키지 호환성을 먼저 확인(`context7` MCP 등 활용)한 뒤 코드를 작성합니다.
3. **버그는 분석 먼저, 수정 나중**: 오류 발생 시 임의로 코드를 수정하지 말고, 원인을 먼저 분석해 사용자에게 설명한 뒤 수정을 진행합니다.

### 5.2. 프로젝트 스킬(Skills) 준수
- **코드 작성·수정 시 (`karpathy-guidelines`)**:
  - 모호한 요구사항이나 여러 해석이 가능할 때는 추측하지 말고 먼저 질문합니다.
  - 일회성 코드에 불필요한 추상화·설정을 넣지 않고, 문제를 해결하는 가장 단순한 코드를 작성합니다.
  - 요청과 직접 관련 없는 인접 코드·주석·포맷을 임의로 수정하거나 리팩터링하지 않습니다(외과적 변경).
  - 작업 전 검증 가능한 완료 기준을 세우고, 구현 후 테스트/실행으로 확인합니다.
- **프론트엔드 UI 구현·수정 시 (`frontend-design`)**:
  - 뻔한 AI 템플릿 스타일(무의미한 번호 매기기, 대문자 eyebrow 라벨 남발, 천편일률적 카드/그림자 등)을 피하고 서비스 목적에 맞는 명확한 색상·타이포그래피·레이아웃을 의도적으로 설계합니다.
  - 구현 전 간단한 디자인 계획(색상, 타이포, 레이아웃)을 먼저 세워 검토한 뒤 코드를 작성합니다.
  - 모바일 반응형, 키보드 포커스, 명확한 사용자 관점 UI 카피(예: 능동형 버튼 문구, 구체적인 오류 안내)를 지킵니다.

### 5.3. 환경·보안·패키지 관리
- **민감 정보 보호**: `.env` 파일의 내용을 읽거나 출력하거나 수정하지 않으며, `.gitignore`에 `.env`, `__pycache__/`, `*.pyc`, `.venv/` 등이 유지되도록 합니다.
- **의존성 관리**: `backend/requirements.txt` 작성 시 `context7` 등으로 최신 호환 버전을 확인해 명시하고, 프로젝트 루트의 `.venv` 가상환경에 설치합니다.
- **변경 전 안내**: 다중 파일 생성·수정이나 패키지 설치·외부 연동 작업 전에는 계획과 영향 범위를 먼저 공유하고 확인받습니다.

### 5.4. MCP 도구 활용 (`.agents/mcp_config.json`)
- `context7`: `fastapi`, `langchain`, `langchain-upstage`, `pydantic` 등 라이브러리 최신 문서 및 API 스펙 확인
- `playwright`: 프론트엔드 화면 렌더링, 버튼 동작, API 연동 E2E 검증
- `github`: 레포지토리 업로드, 브랜치/이슈/PR 관리(파괴적·원격 푸시 작업은 사용자 확인 필수)

### 5.5. 구현 후 검증 기준
- **백엔드**: `uvicorn main:app --reload` 실행 후 `GET /health`, `GET /docs`, `POST /api/convert`(4종 `target_audience` 및 422 유효성 오류 케이스 포함) 정상 응답 확인
- **프론트엔드**: 브라우저에서 원문 입력 → 수신 대상 선택 → 변환 중 로딩 표시 → 결과 출력 → 복사 버튼 동작 확인

---

### 6. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

---

## 7. Plan 수립한 결과를 plans/ 폴더에 md 형식으로 저장하세요.
* 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans 폴더 아래에 작성하세요.
* plan을 먼저 작성하고 반드시 확인을 받으세요.