from django.contrib import admin
from .models import *

admin.site.register(Student)
admin.site.register(Participant)
admin.site.register(Organizer)
admin.site.register(Admin)
admin.site.register(Event)
admin.site.register(StudentEvent)
admin.site.register(ParticipantEvent)
admin.site.register(VolunteerEvent)
admin.site.register(GuestHouse)
