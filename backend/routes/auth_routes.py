from flask import Blueprint, request, jsonify
from models import verify_admin

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({
            "message": "Username and password are required"
        }), 400

    if verify_admin(username, password):
        return jsonify({
            "message": "Login successful",
            "status": "success"
        }), 200

    return jsonify({
        "message": "Invalid username or password",
        "status": "error"
    }), 401