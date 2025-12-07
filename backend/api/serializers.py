from rest_framework import serializers
from .models import *

class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = ['username', 'roll', 'name', 'dept', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        student = Student(**validated_data)
        student.set_password(validated_data['password'])
        student.save()
        return student

    def update(self, instance, validated_data):
        if 'password' in validated_data:
            instance.set_password(validated_data.pop('password'))
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance

class ParticipantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Participant
        fields = ['username', 'name', 'college_name', 'address', 'contact', 'email', 'food', 'accomodation', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        participant = Participant(**validated_data)
        participant.set_password(validated_data['password'])
        participant.save()
        return participant

    def update(self, instance, validated_data):
        if 'password' in validated_data:
            instance.set_password(validated_data.pop('password'))
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance

class OrganizerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Organizer
        fields = ['username', 'name', 'email', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        organizer = Organizer(**validated_data)
        organizer.set_password(validated_data['password'])
        organizer.save()
        return organizer

    def update(self, instance, validated_data):
        if 'password' in validated_data:
            instance.set_password(validated_data.pop('password'))
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance

class AdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Admin
        fields = ['username', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        admin = Admin(**validated_data)
        admin.set_password(validated_data['password'])
        admin.save()
        return admin

class EventSerializer(serializers.ModelSerializer):
    org_name = serializers.CharField()

    class Meta:
        model = Event
        fields = ['event_name', 'date', 'time', 'description', 'first_prize_amt',
                  'second_prize_amt', 'third_prize_amt', 'winner_1', 'winner_2', 'winner_3', 'org_name']

    def create(self, validated_data):
        org_name = validated_data.pop('org_name')
        organizer = Organizer.objects.get(username=org_name)
        event = Event.objects.create(org_name=organizer, **validated_data)
        return event

class StudentEventSerializer(serializers.ModelSerializer):
    username = serializers.CharField()
    event_name = serializers.CharField()

    class Meta:
        model = StudentEvent
        fields = ['username', 'event_name']

    def create(self, validated_data):
        student = Student.objects.get(username=validated_data['username'])
        event = Event.objects.get(event_name=validated_data['event_name'])
        return StudentEvent.objects.create(username=student, event_name=event)

class ParticipantEventSerializer(serializers.ModelSerializer):
    username = serializers.CharField()
    event_name = serializers.CharField()

    class Meta:
        model = ParticipantEvent
        fields = ['username', 'event_name']

    def create(self, validated_data):
        participant = Participant.objects.get(username=validated_data['username'])
        event = Event.objects.get(event_name=validated_data['event_name'])
        return ParticipantEvent.objects.create(username=participant, event_name=event)

class VolunteerEventSerializer(serializers.ModelSerializer):
    username = serializers.CharField()
    event_name = serializers.CharField()

    class Meta:
        model = VolunteerEvent
        fields = ['username', 'event_name', 'status']

    def create(self, validated_data):
        student = Student.objects.get(username=validated_data['username'])
        event = Event.objects.get(event_name=validated_data['event_name'])
        status = validated_data.get('status', 'pending')
        return VolunteerEvent.objects.create(username=student, event_name=event, status=status)

class GuestHouseSerializer(serializers.ModelSerializer):
    class Meta:
        model = GuestHouse
        fields = ['guest_house_name', 'total_rooms', 'available_rooms', 'price']
