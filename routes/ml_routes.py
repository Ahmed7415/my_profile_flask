from dataclasses import asdict

from flask import Blueprint, jsonify, request, session

from models.quote_model import save_quote_prediction
from services.blueprint_service import build_project_blueprint
from services.project_ml_service import predict_project_success


ml_bp = Blueprint("ml", __name__)


@ml_bp.post("/api/project-prediction")
def project_prediction():
    payload = request.get_json(silent=True) or {}
    prediction = predict_project_success(payload)
    prediction_data = asdict(prediction)
    prediction_id = save_quote_prediction(session.get("user_id"), payload, prediction_data)
    return jsonify({"ok": True, "prediction": prediction_data, "prediction_id": prediction_id})


@ml_bp.post("/api/project-blueprint")
def project_blueprint():
    payload = request.get_json(silent=True) or {}
    idea = (payload.get("idea") or "").strip()
    if len(idea) < 20:
        return jsonify({"ok": False, "error": "Write at least 20 characters about the project idea."}), 400
    return jsonify({"ok": True, "blueprint": build_project_blueprint(payload)})
