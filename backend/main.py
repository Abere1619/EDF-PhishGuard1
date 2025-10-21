from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
from pathlib import Path

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

BASE_DIR = Path(__file__).parent / "data"

# Load tracker history
with open(BASE_DIR / "tracker_history.json") as f:
    tracker_history = json.load(f)

# Load drone data
with open(BASE_DIR / "drones.json") as f:
    drones = json.load(f)

@app.get("/tracker-history/")
async def get_tracker_history():
    return tracker_history

@app.get("/drones/")
async def get_drones():
    return drones

@app.get("/status/")
async def status():
    return {"status": "Digital Activity Watcher API is running!"}
