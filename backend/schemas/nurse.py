from mongoengine import Document, EmailField, StringField, ValidationError
import re

def validate_nurse_email(value):
    if not re.match(r".+@.+\.edu$", value):
        raise ValidationError("Email must be a .edu student email.")

class Nurse(Document):
    email = EmailField(required=True, unique=True, validation=validate_nurse_email)
    password = StringField(required=True, min_length=6)
    name = StringField(required=True)
    meta = {"db_alias": "nurse_db"}
