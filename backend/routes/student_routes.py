
from flask import Blueprint, request, jsonify

from models import (
    get_all_students,
    get_student_by_id,
    add_student,
    update_student,
    delete_student
)

student_bp = Blueprint("students", __name__)


@student_bp.route("/", methods=["GET"])
def list_students():
    return jsonify({
        "message": "Students retrieved successfully",
        "students": get_all_students()
    }), 200


@student_bp.route("/<int:student_id>", methods=["GET"])
def student_details(student_id):
    student = get_student_by_id(student_id)

    if student is None:
        return jsonify({"error": "Student not found"}), 404

    return jsonify(student), 200


@student_bp.route("/", methods=["POST"])
def create_student():
    data = request.get_json(silent=True) or {}

    required_fields = ["name", "email", "course", "year"]

    for field in required_fields:
        if field not in data or data[field] in ("", None):
            return jsonify({
                "error": f"{field} is required"
            }), 400

    try:
        year = int(data["year"])
    except (ValueError, TypeError):
        return jsonify({"error": "Year must be a number"}), 400

    if year < 1:
        return jsonify({"error": "Year must be greater than 0"}), 400

    data["year"] = year
    student = add_student(data)

    return jsonify({
        "message": "Student added successfully",
        "student": student
    }), 201


@student_bp.route("/<int:student_id>", methods=["PUT"])
def edit_student(student_id):
    data = request.get_json(silent=True)

    if not isinstance(data, dict) or not data:
        return jsonify({"error": "Provide student details to update"}), 400

    if "year" in data:
        try:
            data["year"] = int(data["year"])
            if data["year"] < 1:
                raise ValueError
        except (ValueError, TypeError):
            return jsonify({"error": "Year must be a positive number"}), 400

    student = update_student(student_id, data)

    if student is None:
        return jsonify({"error": "Student not found"}), 404

    return jsonify({
        "message": "Student updated successfully",
        "student": student
    }), 200


@student_bp.route("/<int:student_id>", methods=["DELETE"])
def remove_student(student_id):
    deleted = delete_student(student_id)

    if not deleted:
        return jsonify({"error": "Student not found"}), 404

    return jsonify({
        "message": "Student deleted successfully"
    }), 200
