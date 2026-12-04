
import sqlite3

DATABASE_NAME = "student_management.db"


def get_connection():
    conn = sqlite3.connect(DATABASE_NAME)
    conn.row_factory = sqlite3.Row
    return conn


if __name__ == "__main__":
    conn = get_connection()
    print("Database connected successfully!")
    conn.close()
