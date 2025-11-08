from mongoengine import Document, StringField, DictField, ListField

class NurseScheduleTemplate(Document):
    nurse_id = StringField(required=True)
    weekly_availability = DictField(required=True)

    meta = {"db_alias": "nurses_schedule_db"}
