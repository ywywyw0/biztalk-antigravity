# STEP 2. 백엔드 구현 실행 계획 (Plan)

> **관련 문서**: [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) · [AGENTS.md](../AGENTS.md)
> **목표**: FastAPI 백엔드 서버, LangChain + Upstage `solar-pro4` 연동, `/api/convert`·`/health`·`/docs`·정적 페이지 라우팅을 구현하고 로컬에서 검증한다.

---

## 1. 사전 조사 결과 (Context7 기준)

- **`langchain-upstage` (`0.7.7`)**:
  - `from langchain_upstage import ChatUpstage`
  - `from langchain_core.messages import SystemMessage, HumanMessage`
  - `UPSTAGE_API_KEY` 환경 변수를 자동 인식하며, `ChatUpstage(model="solar-pro4")` 인스턴스에 `[SystemMessage(...), HumanMessage(...)]`를 전달해 `chat.invoke(...)` 호출 후 `response.content`를 반환한다.
- **`fastapi` (`0.169.1`)**:
  - API 라우트(`/api/convert`, `/health`, `/docs`)를 우선 매칭하고, 정적 프론트엔드 디렉토리(`../frontend`)를 서빙하기 위해 `app.frontend("/", directory=..., fallback="index.html", check_dir=False)`를 사용할 수 있다.

---

## 2. 구현 대상 파일 및 세부 설계

1. **`backend/models/schemas.py`**
   - `ConvertRequest(BaseModel)`:
     - `text: str` — 최소 1자 이상(공백만 입력 시에도 422 유효성 오류 반환하도록 `Field(min_length=1)` 및 strip 검증 적용)
     - `target_audience: Literal["boss", "colleague", "client", "team"]`
   - `ConvertResponse(BaseModel)`:
     - `converted_text: str`
     - `target_audience: str`
     - `original_text: str`

2. **`backend/prompts/templates.py`**
   - 수신 대상 4종(`boss`, `colleague`, `client`, `team`)에 대한 시스템 프롬프트 딕셔너리 `PROMPTS` 정의 (PRD §5 기준)
   - 원문의 의미를 왜곡하지 않고 변환 결과만 깔끔하게 반환하도록 지시 포함

3. **`backend/services/tone_converter.py`**
   - `python-dotenv`의 `load_dotenv()`로 루트 `.env` 로드 (`UPSTAGE_API_KEY`)
   - `ChatUpstage(model="solar-pro4")` 및 `SystemMessage`, `HumanMessage`를 사용해 `convert_tone(text: str, target_audience: str) -> str` 구현

4. **`backend/routers/convert.py`**
   - `APIRouter` 생성 및 `@router.post("/convert", response_model=ConvertResponse)` 구현
   - 변환 성공 시 `ConvertResponse(converted_text=..., target_audience=..., original_text=...)` 반환
   - 예외 발생 시 HTTP `500` (`detail="LLM API 호출 중 오류가 발생했습니다."`) 반환

5. **`backend/main.py`**
   - `FastAPI` 앱 인스턴스 생성
   - `CORSMiddleware` 등록 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
   - `GET /health` 엔드포인트 구현 (`{"status": "ok"}`)
   - `app.include_router(convert.router, prefix="/api")` 등록
   - `app.frontend("/", directory=FRONTEND_DIR, fallback="index.html", check_dir=False)`로 정적 페이지 라우팅 구성 (STEP 3에서 `frontend/index.html` 작성 시 자동 서빙)

6. **문서 최신화**
   - [PRD_업무말투변환기.md](../PRD_업무말투변환기.md) `2. 완료 체크리스트`의 백엔드 항목(정적 페이지 라우팅은 STEP 3 연동 확인 후 또는 라우팅 구현 기준에 따라 표시) 및 `8. 단계별 구현 순서`의 `STEP 2. 백엔드 구현` 체크 표시(`[x]`) 반영
   - [AGENTS.md](../AGENTS.md) 현재 상태 최신화

---

## 3. 검증 기준 (Verification)

1. `backend/` 디렉토리에서 `.venv\Scripts\uvicorn.exe main:app --port 8000` 기동 확인
2. `GET /health` → `200 OK`, `{"status": "ok"}` 확인
3. `GET /docs` → `200 OK` (Swagger UI 응답 확인)
4. `POST /api/convert`:
   - 4종 `target_audience`(`boss`, `colleague`, `client`, `team`) 정상 `200 OK` 및 `converted_text` 반환 확인
   - 빈 `text` 또는 잘못된 `target_audience` 요청 시 `422 Unprocessable Entity` 확인
5. 서버 종료 후 `git status` 점검 (`.env` 등 민감 파일 노출 없음 확인)
