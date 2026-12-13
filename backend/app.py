from flask import Flask, jsonify
from flask_cors import CORS
from config.db import mongo
from routes.task_routes import task_routes
import os

app = Flask(__name__)

# Enable CORS
CORS(app)

# MongoDB Configuration
app.config["MONGO_URI"] = os.environ.get(
    "MONGO_URI",
    "mongodb://localhost:27017/taskflow"
)

# Initialize MongoDB
mongo.init_app(app)

# Register Routes
app.register_blueprint(task_routes, url_prefix="/api/tasks")


# Home Route
@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to TaskFlow API"
    })


if __name__ == "__main__":
        app.run(host="0.0.0.0", port=5000, debug=False)