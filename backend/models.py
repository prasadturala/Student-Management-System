
# Temporary student data
students = [
    {
        "id": 1,
        "name": "Rahul",
        "email": "rahul@example.com",
        "course": "Computer Science",
        "year": 3
    },
    {
        "id": 2,
        "name": "Priya",
        "email": "priya@example.com",
        "course": "Information Technology",
        "year": 2
    }
]

next_student_id = 3


def get_all_students():
    return students


def get_student_by_id(student_id):
    for student in students:
        if student["id"] == student_id:
            return student
    return None


def add_student(data):
    global next_student_id

    student = {
        "id": next_student_id,
        "name": data["name"],
        "email": data["email"],
        "course": data["course"],
        "year": data["year"]
    }

    students.append(student)
    next_student_id += 1

    return student


def update_student(student_id, data):
    student = get_student_by_id(student_id)

    if student is None:
        return None

    student["name"] = data.get("name", student["name"])
    student["email"] = data.get("email", student["email"])
    student["course"] = data.get("course", student["course"])
    student["year"] = data.get("year", student["year"])

    return student


def delete_student(student_id):
    student = get_student_by_id(student_id)

    if student is None:
        return False

    students.remove(student)
    return True


def verify_admin(username, password):
    # Temporary demo credentials only
    return username == "admin" and password == "admin123"
