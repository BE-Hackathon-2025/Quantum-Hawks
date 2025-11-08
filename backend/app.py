import os
import json
import datetime
import jwt
from dotenv import load_dotenv
from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from mongoengine import connect, register_connection, ValidationError
import bcrypt
from functools import wraps

from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi

from google import genai
from google.genai import types

from schemas.student import Student
from schemas.nurse import Nurse
from schemas.incident import Appointment, Symptoms
from schemas.nurseSchedule import NurseScheduleTemplate

load_dotenv()

app = Flask(__name__)
CORS(app)
SECRET_KEY = os.getenv("JWT_SECRET", "supersecret")
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
# connect(db="student", host=os.getenv("MONGODB_URI"))
register_connection(
    alias="student_db",
    name="student",
    host=os.getenv("MONGODB_URI")
)
register_connection(
    alias="nurse_db",
    name="nurse",
    host=os.getenv("MONGODB_URI")
)
register_connection(
    alias="appointment_db",
    name="appointment",
    host=os.getenv("MONGODB_URI")
)
register_connection(
    alias="nurses_schedule_db",
    name="nurse_schedule",
    host=os.getenv("MONGODB_URI")
)

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")

        if not token:
            return jsonify({"error": "Token missing"}), 401

        try:
            token = token.replace("Bearer ", "")
            data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401

        return f(data, *args, **kwargs)   # pass decoded payload to route

    return decorated


@app.route("/")
def home():
    return "hello world!!"


@app.route("/register", methods=["POST"])
def register():
    data = request.json
    try:
        hashed = bcrypt.hashpw(data["password"].encode(), bcrypt.gensalt())
        data["password"] = hashed
        user = Student(**data)
        user.save()
        return jsonify({"message": "User registered successfully!"}), 201
    except ValidationError as e:
        return jsonify(e.to_dict()), 400
    except Exception as e:
        # handles duplicate email error
        return jsonify({"error": str(e)}), 400
    
@app.route("/nurse/register", methods=["POST"])
def nurseRegister():
    data = request.json
    try:
        hashed = bcrypt.hashpw(data["password"].encode(), bcrypt.gensalt())
        data["password"] = hashed
        user = Nurse(**data)
        user.save()
        return jsonify({"message": "Nurse registered successfully!"}), 201
    except ValidationError as e:
        return jsonify(e.to_dict()), 400
    except Exception as e:
        # handles duplicate email error
        return jsonify({"error": str(e)}), 400

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    user = Student.objects(email = email).first()
    if not user:
        return jsonify({"error": "Invalid email or password"}), 401

    if not bcrypt.checkpw(password.encode(), user.password.encode()):
        return jsonify({"error": "Invalid email or password"}), 401
    
    token = jwt.encode({
        "user_id": str(user.id),
        "email": user.email,
        "exp": datetime.datetime.now(datetime.UTC) + datetime.timedelta(hours=6)
    }, SECRET_KEY, algorithm="HS256")

    response = make_response(jsonify({"message": "Login successful", "token": token}))
    response.set_cookie("auth_token", token, httponly=True, samesite="Strict")
    return response

@app.route("/student/dashboard", methods=["GET"])
def dashboard():
    token = request.cookies.get("auth_token")
    if not token:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return data
    except jwt.ExpiredSignatureError:
        return jsonify({"error": "Token expired"}), 401
    except jwt.InvalidTokenError:
        return jsonify({"error": "Invalid token"}), 401

@app.route("/nurse/login", methods=["POST"])
def nurseLogin():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    user = Nurse.objects(email=email).first()
    if not user:
        return jsonify({"error": "Invalid email or password"}), 401

    if not bcrypt.checkpw(password.encode(), user.password.encode()):
        return jsonify({"error": "Invalid email or password"}), 401
    
    token = jwt.encode({
        "user_id": str(user.id),
        "email": user.email,
        "exp": datetime.datetime.now(datetime.UTC) + datetime.timedelta(hours=6)
    }, SECRET_KEY, algorithm="HS256")

    return jsonify({"message": "Nurse login successful", "token": token, "id": str(user.id)})

@app.route("/student/appointment")
@token_required
def createAppointment(decoded):
    # return decoded
    data = request.get_json(force=True)
    created_by = decoded["user_id"]
    required_fields = ["nurse_id", "appointment_time", "symptoms"]
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing required field: {field}"}), 400
    
    symptoms_data = data.get("symptoms")
    symptoms = Symptoms(**symptoms_data)
    prompt_query = json.dumps(symptoms_data)
    response = client.models.generate_content(
    model="gemini-2.5-flash", contents=prompt_query, config=types.GenerateContentConfig(
        thinking_config=types.ThinkingConfig(thinking_budget=0),
        system_instruction="You are a helpful nurse's assistant capable of interpreting js objects to give a short detailed summary of the patient's condition based on the provided data."
        )
)
    symptoms_summary = response.text
    # appointment = Appointment(**data, created_by=created_by)
    appointment = Appointment(
        created_by=created_by,
        nurse_id=data["nurse_id"],
        appointment_time=data["appointment_time"],
        symptoms=symptoms,
        symptoms_summary=symptoms_summary,
        resolved=data.get("resolved", False),
        created_at=datetime.datetime.now(datetime.UTC),
        updated_at=datetime.datetime.now(datetime.UTC)
    )
    appointment.save()
    return jsonify({"message": "appointment maded successfullysion", "id": str(appointment.id), "summary": appointment.symptoms_summary}), 201

@app.route("/admin/addNurseSchedule", methods=["POST"])
def addNurseSchedule():
    data = request.json
    nurse_email = data.get("nurse_email")
    # weekly_availability = data.get("weekly_availability")
    weekly_availability = {
    "Monday": ["08:00", "16:00"],
    "Tuesday": ["08:00", "16:00"],
    "Wednesday": ["08:00", "16:00"],
    "Thursday": ["08:00", "16:00"],
    "Friday": ["08:00", "16:00"]
  }

    if not nurse_email or not weekly_availability:
        return jsonify({"error": "nurse_email and weekly_availability required"}), 400

    nurse = Nurse.objects(email=nurse_email).first()
    if not nurse:
        return jsonify({"error": "Nurse not found"}), 404

    schedule = NurseScheduleTemplate.objects(nurse_id=str(nurse.id)).first()

    if schedule:
        schedule.weekly_availability = weekly_availability
    else:
        schedule = NurseScheduleTemplate(
            nurse_id=str(nurse.id),
            weekly_availability=weekly_availability
        )

    schedule.save()
    return jsonify({
        "message": "Schedule saved for nurse",
        "nurse": nurse_email,
        "weekly_availability": weekly_availability
    }), 201

@app.route("/student/book", methods=["POST"])
@token_required
def book_appointment(decoded):
    data = request.json
    nurse_id = data.get("nurse_id")
    appointment_time = data.get("appointment_time")
    symptoms_data = data.get("symptoms")

    template = NurseScheduleTemplate.objects(nurse_id=nurse_id).first()
    if not template:
        return jsonify({"error": "Nurse not found"}), 404

    existing = Appointment.objects(
        nurse_id=nurse_id,
        appointment_time=appointment_time
    ).first()

    if existing:
        return jsonify({"error": "Nurse already booked"}), 400

    symptoms = Symptoms(**symptoms_data)
    prompt_query = json.dumps(symptoms_data)
    response = client.models.generate_content(
    model="gemini-2.5-flash", contents=prompt_query, config=types.GenerateContentConfig(
        thinking_config=types.ThinkingConfig(thinking_budget=0),
        system_instruction="You are a helpful nurse's assistant capable of interpreting js objects to give a short detailed summary of the patient's condition based on the provided data."
        )
)
    symptoms_summary = response.text

    appt = Appointment(
        created_by=decoded["user_id"],
        nurse_id=nurse_id,
        appointment_time=appointment_time,
        symptoms=symptoms,
        symptoms_summary=symptoms_summary
    )
    appt.save()

    return jsonify({"message": "Appointment booked"}), 201

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0')