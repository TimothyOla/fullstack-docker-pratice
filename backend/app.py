from flask import Flask, jsonify
from flask_cors import CORS
import os
import pymysql
import time

app = Flask(__name__)
CORS(app)  # Allow React to talk to us

# Wait for MySQL to be ready
time.sleep(10)

connection = pymysql.connect(
    host=os.getenv('DB_HOST', 'db'),
    user=os.getenv('DB_USER', 'appuser'),
    password=os.getenv('DB_PASSWORD', 'apppass'),
    database=os.getenv('DB_NAME', 'myapp'),
    charset='utf8mb4',
    cursorclass=pymysql.cursors.DictCursor
)

@app.route('/')
def home():
    return "Hello from Flask backend! 🚀"

@app.route('/api/health')
def health():
    with connection.cursor() as cursor:
        cursor.execute("SELECT 1")
    return jsonify({"status": "healthy", "db": "connected"})

@app.route('/api/users')
def get_users():
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users LIMIT 5")
        users = cursor.fetchall()
    return jsonify(users)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=3000)