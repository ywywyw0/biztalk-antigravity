# Swagger UI API 테스트 결과 보고서

- **테스트 일시**: 2026-12-28 15:46 ~ 15:48 (KST)
- **테스트 대상**: `http://localhost:8000/docs` (FastAPI Swagger UI)
- **테스트 도구**: Playwright MCP (Chromium, `1280x900`)
- **종합 결과**: **PASS (2/2 엔드포인트 정상 동작)**

---

## 1. 테스트 요약

| 번호 | 엔드포인트 | 메서드 | 요청 내용 | HTTP 상태 코드 | 결과 |
|---|---|---|---|---|---|
| 1 | `/health` | `GET` | 파라미터 없음 | `200 OK` | PASS |
| 2 | `/api/convert` | `POST` | `{"text": "내일까지 보고서 제출 어려울 것 같음", "target_audience": "boss"}` | `200 OK` | PASS |

---

## 2. 상세 테스트 결과

### 2.1. `GET /health`
- **요청 URL**: `http://localhost:8000/health`
- **응답 코드**: `200`
- **응답 본문**:
  ```json
  {
    "status": "ok"
  }
  ```
- **응답 헤더**: `content-type: application/json`, `server: uvicorn`
- **실행 화면 캡처**:

![GET /health 테스트 결과](./swagger_health-2026-12-28T06-46-55-138Z.png)

---

### 2.2. `POST /api/convert`
- **요청 URL**: `http://localhost:8000/api/convert`
- **요청 본문**:
  ```json
  {
    "text": "내일까지 보고서 제출 어려울 것 같음",
    "target_audience": "boss"
  }
  ```
- **응답 코드**: `200`
- **응답 본문**:
  ```json
  {
    "converted_text": "내일 보고서 제출이 어려울 것 같습니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출 어려울 것 같음"
  }
  ```
- **응답 헤더**: `access-control-allow-origin: *`, `content-type: application/json`, `server: uvicorn`
- **실행 화면 캡처**:

![POST /api/convert 테스트 결과](./swagger_convert-2026-12-28T06-47-59-231Z.png)
