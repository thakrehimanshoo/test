from django.db import models
from django.contrib.auth.hashers import make_password, check_password

class Student(models.Model):
    username = models.CharField(max_length=50, primary_key=True)
    password = models.CharField(max_length=255)
    roll = models.CharField(max_length=9, unique=True)
    name = models.CharField(max_length=100)
    dept = models.CharField(max_length=50)
    email = models.EmailField(max_length=100, unique=True)

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        return check_password(raw_password, self.password)

    class Meta:
        db_table = 'student'

class Participant(models.Model):
    username = models.CharField(max_length=50, primary_key=True)
    password = models.CharField(max_length=255)
    name = models.CharField(max_length=100)
    college_name = models.CharField(max_length=100, blank=True, null=True)
    address = models.CharField(max_length=100, blank=True, null=True)
    contact = models.CharField(max_length=10, blank=True, null=True)
    email = models.EmailField(max_length=100, unique=True)
    food = models.CharField(max_length=100, blank=True, null=True)
    accomodation = models.CharField(max_length=100, blank=True, null=True)

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        return check_password(raw_password, self.password)

    class Meta:
        db_table = 'participant'

class Organizer(models.Model):
    username = models.CharField(max_length=50, primary_key=True)
    password = models.CharField(max_length=255)
    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=100, unique=True)

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        return check_password(raw_password, self.password)

    class Meta:
        db_table = 'organizer'

class Admin(models.Model):
    username = models.CharField(max_length=50, primary_key=True)
    password = models.CharField(max_length=255)

    def set_password(self, raw_password):
        self.password = make_password(raw_password)

    def check_password(self, raw_password):
        return check_password(raw_password, self.password)

    class Meta:
        db_table = 'admin'

class Event(models.Model):
    event_name = models.CharField(max_length=50, primary_key=True)
    date = models.DateField()
    time = models.TimeField()
    description = models.CharField(max_length=1024, blank=True, null=True)
    first_prize_amt = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    second_prize_amt = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    third_prize_amt = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    winner_1 = models.CharField(max_length=50, blank=True, null=True)
    winner_2 = models.CharField(max_length=50, blank=True, null=True)
    winner_3 = models.CharField(max_length=50, blank=True, null=True)
    org_name = models.ForeignKey(Organizer, on_delete=models.CASCADE, db_column='org_name', to_field='username')

    class Meta:
        db_table = 'event'

class StudentEvent(models.Model):
    username = models.ForeignKey(Student, on_delete=models.CASCADE, db_column='username', to_field='username')
    event_name = models.ForeignKey(Event, on_delete=models.CASCADE, db_column='event_name', to_field='event_name')

    class Meta:
        db_table = 'student_event'
        unique_together = ('username', 'event_name')

class ParticipantEvent(models.Model):
    username = models.ForeignKey(Participant, on_delete=models.CASCADE, db_column='username', to_field='username')
    event_name = models.ForeignKey(Event, on_delete=models.CASCADE, db_column='event_name', to_field='event_name')

    class Meta:
        db_table = 'participant_event'
        unique_together = ('username', 'event_name')

class VolunteerEvent(models.Model):
    username = models.ForeignKey(Student, on_delete=models.CASCADE, db_column='username', to_field='username')
    event_name = models.ForeignKey(Event, on_delete=models.CASCADE, db_column='event_name', to_field='event_name')
    status = models.CharField(max_length=20, default='pending')

    class Meta:
        db_table = 'volunteer_event'
        unique_together = ('username', 'event_name')

class GuestHouse(models.Model):
    guest_house_name = models.CharField(max_length=100, primary_key=True)
    total_rooms = models.IntegerField()
    available_rooms = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        db_table = 'guest_house'
