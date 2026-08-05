"""
FastAPI backend serving the XGBoost model.
Run with: uvicorn app.main:app --reload
Then open: http://127.0.0.1:8000/docs
"""

import os
import joblib
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="ROGII TVT Prediction API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model ONCE at startup — not per request
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(BASE_DIR, "models")

model = joblib.load(os.path.join(MODELS_DIR, "final_model_deploy.pkl"))
scaler = joblib.load(os.path.join(MODELS_DIR, "scaler.pkl"))
feature_cols = joblib.load(os.path.join(MODELS_DIR, "feature_cols.pkl"))

print("Model, scaler, and feature list loaded successfully.")
print("Expected features:", feature_cols)


class WellDataInput(BaseModel):
    MD: float = Field(..., description="Measured Depth (ft)")
    X: float = Field(..., description="Easting (ft)")
    Y: float = Field(..., description="Northing (ft)")
    Z: float = Field(..., description="True Vertical Depth (ft)")
    GR: float = Field(..., description="Gamma Ray (API)")
    typewell_TVT_match: float = Field(..., description="GR-matched typewell TVT")
    MD_norm: float = Field(..., description="MD normalised 0-1 within the well")
    GR_rolling_mean: float = Field(..., description="5-point rolling mean of GR")


class PredictionOutput(BaseModel):
    predicted_tvt: float


@app.get("/")
def health_check():
    return {"status": "ok", "message": "ROGII TVT Prediction API is running"}


@app.post("/predict", response_model=PredictionOutput)
def predict_tvt(data: WellDataInput):
    try:
        input_dict = data.dict()
        input_row = np.array([[input_dict[col] for col in feature_cols]])
        input_scaled = scaler.transform(input_row)
        prediction = model.predict(input_scaled)[0]
        return PredictionOutput(predicted_tvt=float(prediction))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))