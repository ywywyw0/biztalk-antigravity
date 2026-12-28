from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import convert

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

app = FastAPI(title="업무 말투 변환기 API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["health"])
def health_check() -> dict[str, str]:
    """서버 상태 확인용 헬스 체크 엔드포인트."""
    return {"status": "ok"}


app.include_router(convert.router, prefix="/api")
app.frontend("/", directory=str(FRONTEND_DIR), fallback="index.html", check_dir=False)
