import sqlite3
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)
DATABASE = "students.db"

def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection

def initialise_database():
    with get_db() as db:
        db.execute("""
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                course TEXT NOT NULL
            )
        """)

@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        email = request.form.get("email", "").strip()
        course = request.form.get("course", "").strip()
        if name and email and course:
            try:
                with get_db() as db:
                    db.execute(
                        "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
                        (name, email, course)
                    )
            except sqlite3.IntegrityError:
                return "This email is already registered.", 400
        return redirect(url_for("index"))

    with get_db() as db:
        students = db.execute("SELECT * FROM students ORDER BY id DESC").fetchall()
    return render_template("index.html", students=students)

@app.route("/edit/<int:student_id>", methods=["GET", "POST"])
def edit(student_id):
    with get_db() as db:
        student = db.execute("SELECT * FROM students WHERE id=?", (student_id,)).fetchone()
        if student is None:
            return "Student not found", 404
        if request.method == "POST":
            name = request.form.get("name", "").strip()
            email = request.form.get("email", "").strip()
            course = request.form.get("course", "").strip()
            db.execute(
                "UPDATE students SET name=?, email=?, course=? WHERE id=?",
                (name, email, course, student_id)
            )
            return redirect(url_for("index"))
    return render_template("edit.html", student=student)

@app.route("/delete/<int:student_id>", methods=["POST"])
def delete(student_id):
    with get_db() as db:
        db.execute("DELETE FROM students WHERE id=?", (student_id,))
    return redirect(url_for("index"))

if __name__ == "__main__":
    initialise_database()
    app.run(debug=True)