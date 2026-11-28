from flask import Flask, request, jsonify

app = Flask(__name__)

# In-memory data is used for this API demonstration.
students = {}
next_id = 1

@app.route("/api/students", methods=["GET"])
def get_students():
    return jsonify(list(students.values())), 200

@app.route("/api/students/<int:student_id>", methods=["GET"])
def get_student(student_id):
    student = students.get(student_id)
    if student is None:
        return jsonify({"error": "Student not found"}), 404
    return jsonify(student), 200

@app.route("/api/students", methods=["POST"])
def create_student():
    global next_id
    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    course = str(data.get("course", "")).strip()

    if not name or not course:
        return jsonify({"error": "name and course are required"}), 400

    student = {"id": next_id, "name": name, "course": course}
    students[next_id] = student
    next_id += 1
    return jsonify(student), 201

@app.route("/api/students/<int:student_id>", methods=["PUT"])
def update_student(student_id):
    if student_id not in students:
        return jsonify({"error": "Student not found"}), 404

    data = request.get_json(silent=True) or {}
    name = str(data.get("name", "")).strip()
    course = str(data.get("course", "")).strip()
    if not name or not course:
        return jsonify({"error": "name and course are required"}), 400

    students[student_id] = {"id": student_id, "name": name, "course": course}
    return jsonify(students[student_id]), 200

@app.route("/api/students/<int:student_id>", methods=["DELETE"])
def delete_student(student_id):
    if student_id not in students:
        return jsonify({"error": "Student not found"}), 404
    del students[student_id]
    return jsonify({"message": "Student deleted successfully"}), 200

if __name__ == "__main__":
    app.run(debug=True)