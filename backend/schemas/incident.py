from mongoengine import Document, EmbeddedDocument, EmbeddedDocumentField, EmailField, StringField, ValidationError, BooleanField, DictField, DateTimeField
import datetime

class Symptoms(EmbeddedDocument):
    pain_location = StringField(required=True)
    duration = StringField(required=True)
    fever = StringField(required=False)
    allergies = StringField(required=False)
    medical_history = StringField(required=False)

class Appointment(Document):
    created_at = DateTimeField(default=datetime.datetime.now(datetime.UTC))
    updated_at = DateTimeField(default=datetime.datetime.now(datetime.UTC))
    created_by = StringField(required=True)
    nurse_id = StringField(required=True)
    appointment_time = StringField(required=True)
    symptoms = EmbeddedDocumentField(Symptoms, required=True)
    symptoms_summary = StringField(required=False)
    resolved = BooleanField(default=False)
    
    meta = {"db_alias": "appointment_db"}