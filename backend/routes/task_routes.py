from flask import Blueprint, request, jsonify
from bson.objectid import ObjectId
from config.db import mongo

task_routes = Blueprint("task_routes", __name__)


# Get All Tasks
@task_routes.route("/", methods=["GET"])
def get_tasks():

    tasks = mongo.db.tasks.find()

    tasks_list = []

    for task in tasks:
        tasks_list.append({
            "id": str(task["_id"]),
            "name": task["name"],
            "completed": task["completed"]
        })

    return jsonify(tasks_list), 200


# Add New Task
@task_routes.route("/", methods=["POST"])
def add_task():

    data = request.get_json()

    if not data or not data.get("name", "").strip():
        return jsonify({"error": "Task name is required"}), 400

    new_task = {
        "name": data["name"].strip(),
        "completed": False
    }

    result = mongo.db.tasks.insert_one(new_task)

    return jsonify({
        "message": "Task added successfully",
        "id": str(result.inserted_id),
        "name": new_task["name"],
        "completed": new_task["completed"]
    }), 201


# Update Task
@task_routes.route("/<task_id>", methods=["PUT"])
def update_task(task_id):

    data = request.get_json()

    if not data or not data.get("name", "").strip():
        return jsonify({"error": "Task name is required"}), 400

    try:
        result = mongo.db.tasks.update_one(
            {"_id": ObjectId(task_id)},
            {"$set": {"name": data["name"].strip()}}
        )

        if result.matched_count == 0:
            return jsonify({"error": "Task not found"}), 404

        return jsonify({"message": "Task updated successfully"}), 200

    except Exception:
        return jsonify({"error": "Invalid task ID"}), 400


# Complete or Undo Task
@task_routes.route("/<task_id>", methods=["PATCH"])
def toggle_task(task_id):

    try:
        task = mongo.db.tasks.find_one({
            "_id": ObjectId(task_id)
        })

        if not task:
            return jsonify({"error": "Task not found"}), 404

        new_status = not task["completed"]

        mongo.db.tasks.update_one(
            {"_id": ObjectId(task_id)},
            {"$set": {"completed": new_status}}
        )

        return jsonify({
            "message": "Task status updated successfully",
            "completed": new_status
        }), 200

    except Exception:
        return jsonify({"error": "Invalid task ID"}), 400


# Delete Task
@task_routes.route("/<task_id>", methods=["DELETE"])
def delete_task(task_id):

    try:
        result = mongo.db.tasks.delete_one({
            "_id": ObjectId(task_id)
        })

        if result.deleted_count == 0:
            return jsonify({"error": "Task not found"}), 404

        return jsonify({"message": "Task deleted successfully"}), 200

    except Exception:
        return jsonify({"error": "Invalid task ID"}), 400