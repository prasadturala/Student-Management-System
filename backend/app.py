
from flask import Flask, jsonify
from flask_cors import CORS

from config import SECRET_KEY, DEBUG, PORT
from routes.auth_routes import auth_bp
from routes.student_routes import student_bp

app = Flask(__name__)
app.config["SECRET_KEY"] = SECRET_KEY

CORS(app)

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(student_bp, url_prefix="/api/students")


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Student Management System Backend is running",
        "status": "success"
    }), 200


@app.errorhandler(404)
def not_found(error):
    return jsonify({"error": "Endpoint not found"}), 404


@app.errorhandler(500)
def server_error(error):
    return jsonify({"error": "Internal server error"}), 500


if __name__ == "__main__":
    app.run(debug=DEBUG, port=PORT)
