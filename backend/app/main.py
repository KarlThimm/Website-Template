from fastapi import FastAPI

app = FastAPI(title="FatLete Backend")

@app.get("/health")
def health():
    return {"status": "ok"}
