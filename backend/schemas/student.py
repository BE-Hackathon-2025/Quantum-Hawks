from mongoengine import Document, EmailField, StringField, ValidationError
import re

def validate_student_email(value):
    if not re.match(r".+@.+\.edu$", value):
        raise ValidationError("Email must be a .edu student email.")

class Student(Document):
    email = EmailField(required=True, unique=True, validation=validate_student_email)
    password = StringField(required=True, min_length=6)
    meta = {"db_alias": "student_db"}
