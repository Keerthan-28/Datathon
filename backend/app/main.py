from fastapi import FastAPI
from app.api.v1.endpoints import router as v1_router  # absolute import
from app.core.config import settings

app = FastAPI(title=settings.APP_NAME)

# Health check endpoint
@app.get("/health")
async def health():
    return {"status": "ok"}

# Include your v1 API router
app.include_router(v1_router, prefix="/v1")
