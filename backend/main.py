from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from routes import predict, summarize, analyze

app = FastAPI(
    title="NewsClassifier API",
    description="Dummy backend for the NewsClassifier project. Returns realistic ML results.",
    version="1.0.0",
)

# Allow all origins during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict.router)
app.include_router(summarize.router)
app.include_router(analyze.router)

@app.get("/")
def root():
    return {"message": "NewsClassifier API is running 🚀", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "ok"}
