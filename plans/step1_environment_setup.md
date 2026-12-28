# STEP 1. 환경 준비 실행 계획 (Plan)

> **관련 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) · [AGENTS.md](../AGENTS.md)
> **목표**: `업무 말투 변환기` 개발을 위한 디렉토리 구조, `.gitignore`, Python 가상환경(`.venv`), `backend/requirements.txt`를 준비한다.

---

## 1. 현재 상태 점검 결과

- **GitHub 원격 저장소**: `origin` (`https://github.com/ywywyw0/biztalk-antigravity.git`) 연결 확인
- **Python 버전**: `Python 3.12.10` (`3.11+` 요구사항 충족)
- **`.env` 파일**: 프로젝트 루트에 이미 존재함 (보안 규칙상 내용 조회·출력·수정 없이 유지)
- **`.gitignore` 파일**: 현재 `.env`만 포함되어 있음 → `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 추가 필요
- **미생성 폴더**: `.venv/`, `backend/`, `frontend/` 미존재

---

## 2. 세부 작업 목록

1. **디렉토리 구조 생성**
   - `backend/` (`models/`, `prompts/`, `routers/`, `services/`)
   - `frontend/` (`css/`, `js/`)
   - *(참고: 실제 소스 파일 구현은 STEP 2, STEP 3에서 진행하며, STEP 1에서는 폴더 구조 및 `requirements.txt`만 준비)*

2. **`.gitignore` 업데이트**
   - 기존 `.env` 유지
   - Python/가상환경/OS/프론트엔드 제외 항목(`.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/`) 추가

3. **가상환경(`.venv`) 생성 및 패키지 설치**
   - `python -m venv .venv` 실행
   - PyPI 기준 최신 버전 및 Context7 문서 확인 결과(`fastapi[standard]` 또는 `uvicorn` 별도 지정, `langchain-upstage`, `langchain`)를 반영해 아래 패키지 설치:
     - `fastapi==0.169.1`
     - `uvicorn[standard]==0.58.0`
     - `langchain==1.7.1`
     - `langchain-upstage==0.7.7`
     - `python-dotenv==1.2.5`
     - `pydantic==2.14.4`

4. **`backend/requirements.txt` 작성**
   - 위 PyPI 최신 버전(`fastapi==0.169.1`, `uvicorn[standard]==0.58.0`, `langchain==1.7.1`, `langchain-upstage==0.7.7`, `python-dotenv==1.2.5`, `pydantic==2.14.4`)을 `backend/requirements.txt`에 명시하고, `.venv` 설치 시 의존성 충돌이 없는지 확인

5. **문서 최신화**
   - [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) 내 `2. 완료 체크리스트`의 `.env`/`.gitignore` 항목 및 `8. 단계별 구현 순서`의 `STEP 1. 환경 준비` 체크 표시(`[x]`) 반영
   - 필요 시 [AGENTS.md](../AGENTS.md)의 현재 상태 및 패키지 버전 정보 최신화

---

## 3. 검증 기준 (Verification)

- `backend/`, `frontend/`, `.venv/` 디렉토리가 정상 생성되었는지 확인
- `.venv\Scripts\python.exe -m pip list`로 필수 패키지 6종 설치 확인
- `backend/requirements.txt`에 최신 버전이 누락 없이 명시되었는지 확인
- `.gitignore`에 `.env` 및 `.venv/`가 포함되어 `git status`에서 추적 제외되는지 확인

---

## 4. 주의 필요 작업 (사전 승인 대상)

- **패키지 설치 (`pip install`)**: 가상환경(`.venv`) 내부에 `fastapi`, `uvicorn[standard]`, `langchain`, `langchain-upstage`, `python-dotenv`, `pydantic` 설치 실행
