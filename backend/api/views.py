from rest_framework import status, generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.db.models import Q
from .models import *
from .serializers import *

@api_view(['POST'])
@permission_classes([AllowAny])
def register_student(request):
    serializer = StudentSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Student registered successfully'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def register_participant(request):
    serializer = ParticipantSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Participant registered successfully'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def register_organizer(request):
    serializer = OrganizerSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Organizer registered successfully'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_student(request):
    username = request.data.get('username')
    password = request.data.get('password')
    try:
        student = Student.objects.get(username=username)
        if student.check_password(password):
            refresh = RefreshToken()
            refresh['username'] = student.username
            refresh['role'] = 'student'
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'role': 'student',
                'username': student.username,
                'name': student.name
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
    except Student.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_participant(request):
    username = request.data.get('username')
    password = request.data.get('password')
    try:
        participant = Participant.objects.get(username=username)
        if participant.check_password(password):
            refresh = RefreshToken()
            refresh['username'] = participant.username
            refresh['role'] = 'participant'
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'role': 'participant',
                'username': participant.username,
                'name': participant.name
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
    except Participant.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_organizer(request):
    username = request.data.get('username')
    password = request.data.get('password')
    try:
        organizer = Organizer.objects.get(username=username)
        if organizer.check_password(password):
            refresh = RefreshToken()
            refresh['username'] = organizer.username
            refresh['role'] = 'organizer'
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'role': 'organizer',
                'username': organizer.username,
                'name': organizer.name
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
    except Organizer.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_admin(request):
    username = request.data.get('username')
    password = request.data.get('password')
    try:
        admin = Admin.objects.get(username=username)
        if admin.check_password(password):
            refresh = RefreshToken()
            refresh['username'] = admin.username
            refresh['role'] = 'admin'
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'role': 'admin',
                'username': admin.username,
                'name': 'Admin'
            })
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
    except Admin.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['GET', 'PUT'])
def student_profile(request):
    username = request.GET.get('username') or request.data.get('username')
    try:
        student = Student.objects.get(username=username)
        if request.method == 'GET':
            serializer = StudentSerializer(student)
            return Response(serializer.data)
        elif request.method == 'PUT':
            serializer = StudentSerializer(student, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Student.DoesNotExist:
        return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET', 'PUT'])
def participant_profile(request):
    username = request.GET.get('username') or request.data.get('username')
    try:
        participant = Participant.objects.get(username=username)
        if request.method == 'GET':
            serializer = ParticipantSerializer(participant)
            return Response(serializer.data)
        elif request.method == 'PUT':
            serializer = ParticipantSerializer(participant, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Participant.DoesNotExist:
        return Response({'error': 'Participant not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET', 'PUT'])
def organizer_profile(request):
    username = request.GET.get('username') or request.data.get('username')
    try:
        organizer = Organizer.objects.get(username=username)
        if request.method == 'GET':
            serializer = OrganizerSerializer(organizer)
            return Response(serializer.data)
        elif request.method == 'PUT':
            serializer = OrganizerSerializer(organizer, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Organizer.DoesNotExist:
        return Response({'error': 'Organizer not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def events_list(request):
    events = Event.objects.all().values(
        'event_name', 'date', 'time', 'description',
        'first_prize_amt', 'second_prize_amt', 'third_prize_amt',
        'winner_1', 'winner_2', 'winner_3', 'org_name'
    )
    return Response(list(events))

@api_view(['GET'])
def student_dashboard(request):
    username = request.GET.get('username')

    registered_events = StudentEvent.objects.filter(username=username).select_related('event_name')
    registered_data = [
        {
            'event_name': se.event_name.event_name,
            'date': se.event_name.date,
            'time': se.event_name.time,
            'description': se.event_name.description,
            'first_prize_amt': se.event_name.first_prize_amt,
            'second_prize_amt': se.event_name.second_prize_amt,
            'third_prize_amt': se.event_name.third_prize_amt,
            'org_name': se.event_name.org_name.username
        }
        for se in registered_events
    ]

    volunteer_pending = VolunteerEvent.objects.filter(username=username, status='pending').select_related('event_name')
    pending_data = [
        {
            'event_name': ve.event_name.event_name,
            'date': ve.event_name.date,
            'time': ve.event_name.time,
            'description': ve.event_name.description,
        }
        for ve in volunteer_pending
    ]

    volunteer_sanctioned = VolunteerEvent.objects.filter(username=username, status='sanctioned').select_related('event_name')
    sanctioned_data = [
        {
            'event_name': ve.event_name.event_name,
            'date': ve.event_name.date,
            'time': ve.event_name.time,
            'description': ve.event_name.description,
        }
        for ve in volunteer_sanctioned
    ]

    registered_event_names = [se.event_name.event_name for se in registered_events]
    volunteer_event_names = [ve.event_name.event_name for ve in VolunteerEvent.objects.filter(username=username)]

    available_events = Event.objects.exclude(
        Q(event_name__in=registered_event_names) | Q(event_name__in=volunteer_event_names)
    ).values(
        'event_name', 'date', 'time', 'description',
        'first_prize_amt', 'second_prize_amt', 'third_prize_amt', 'org_name'
    )

    return Response({
        'registered_events': registered_data,
        'volunteer_pending': pending_data,
        'volunteer_sanctioned': sanctioned_data,
        'available_events': list(available_events)
    })

@api_view(['GET'])
def participant_dashboard(request):
    username = request.GET.get('username')

    registered_events = ParticipantEvent.objects.filter(username=username).select_related('event_name')
    registered_data = [
        {
            'event_name': pe.event_name.event_name,
            'date': pe.event_name.date,
            'time': pe.event_name.time,
            'description': pe.event_name.description,
            'first_prize_amt': pe.event_name.first_prize_amt,
            'second_prize_amt': pe.event_name.second_prize_amt,
            'third_prize_amt': pe.event_name.third_prize_amt,
            'org_name': pe.event_name.org_name.username
        }
        for pe in registered_events
    ]

    registered_event_names = [pe.event_name.event_name for pe in registered_events]
    available_events = Event.objects.exclude(event_name__in=registered_event_names).values(
        'event_name', 'date', 'time', 'description',
        'first_prize_amt', 'second_prize_amt', 'third_prize_amt', 'org_name'
    )

    return Response({
        'registered_events': registered_data,
        'available_events': list(available_events)
    })

@api_view(['POST'])
def register_event_student(request):
    username = request.data.get('username')
    event_name = request.data.get('event_name')

    if StudentEvent.objects.filter(username=username, event_name=event_name).exists():
        return Response({'error': 'Already registered for this event'}, status=status.HTTP_400_BAD_REQUEST)

    serializer = StudentEventSerializer(data={'username': username, 'event_name': event_name})
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Successfully registered for event'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def register_event_participant(request):
    username = request.data.get('username')
    event_name = request.data.get('event_name')

    if ParticipantEvent.objects.filter(username=username, event_name=event_name).exists():
        return Response({'error': 'Already registered for this event'}, status=status.HTTP_400_BAD_REQUEST)

    serializer = ParticipantEventSerializer(data={'username': username, 'event_name': event_name})
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Successfully registered for event'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def volunteer_event(request):
    username = request.data.get('username')
    event_name = request.data.get('event_name')

    if VolunteerEvent.objects.filter(username=username, event_name=event_name).exists():
        return Response({'error': 'Already applied to volunteer for this event'}, status=status.HTTP_400_BAD_REQUEST)

    serializer = VolunteerEventSerializer(data={'username': username, 'event_name': event_name, 'status': 'pending'})
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Successfully applied to volunteer'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def organizer_events(request):
    username = request.GET.get('username')
    events = Event.objects.filter(org_name=username).values(
        'event_name', 'date', 'time', 'description',
        'first_prize_amt', 'second_prize_amt', 'third_prize_amt',
        'winner_1', 'winner_2', 'winner_3'
    )
    return Response(list(events))

@api_view(['POST'])
def create_event(request):
    serializer = EventSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Event created successfully'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
def delete_event(request, event_name):
    try:
        event = Event.objects.get(event_name=event_name)
        event.delete()
        return Response({'message': 'Event deleted successfully'}, status=status.HTTP_200_OK)
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def event_details(request, event_name):
    try:
        event = Event.objects.get(event_name=event_name)
        event_data = {
            'event_name': event.event_name,
            'date': event.date,
            'time': event.time,
            'description': event.description,
            'first_prize_amt': event.first_prize_amt,
            'second_prize_amt': event.second_prize_amt,
            'third_prize_amt': event.third_prize_amt,
            'winner_1': event.winner_1,
            'winner_2': event.winner_2,
            'winner_3': event.winner_3,
            'org_name': event.org_name.username
        }

        pending_volunteers = VolunteerEvent.objects.filter(event_name=event_name, status='pending').select_related('username')
        pending_data = [
            {
                'username': ve.username.username,
                'name': ve.username.name,
                'roll': ve.username.roll,
                'dept': ve.username.dept,
                'email': ve.username.email
            }
            for ve in pending_volunteers
        ]

        sanctioned_volunteers = VolunteerEvent.objects.filter(event_name=event_name, status='sanctioned').select_related('username')
        sanctioned_data = [
            {
                'username': ve.username.username,
                'name': ve.username.name,
                'roll': ve.username.roll,
                'dept': ve.username.dept,
                'email': ve.username.email
            }
            for ve in sanctioned_volunteers
        ]

        return Response({
            'event': event_data,
            'pending_volunteers': pending_data,
            'sanctioned_volunteers': sanctioned_data
        })
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def approve_volunteer(request):
    username = request.data.get('username')
    event_name = request.data.get('event_name')

    try:
        volunteer = VolunteerEvent.objects.get(username=username, event_name=event_name)
        volunteer.status = 'sanctioned'
        volunteer.save()
        return Response({'message': 'Volunteer approved successfully'}, status=status.HTTP_200_OK)
    except VolunteerEvent.DoesNotExist:
        return Response({'error': 'Volunteer application not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['POST'])
def reject_volunteer(request):
    username = request.data.get('username')
    event_name = request.data.get('event_name')

    try:
        volunteer = VolunteerEvent.objects.get(username=username, event_name=event_name)
        volunteer.delete()
        return Response({'message': 'Volunteer rejected successfully'}, status=status.HTTP_200_OK)
    except VolunteerEvent.DoesNotExist:
        return Response({'error': 'Volunteer application not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def event_participants(request, event_name):
    student_participants = StudentEvent.objects.filter(event_name=event_name).select_related('username')
    student_data = [
        {
            'username': se.username.username,
            'name': se.username.name,
            'type': 'student'
        }
        for se in student_participants
    ]

    participant_participants = ParticipantEvent.objects.filter(event_name=event_name).select_related('username')
    participant_data = [
        {
            'username': pe.username.username,
            'name': pe.username.name,
            'type': 'participant'
        }
        for pe in participant_participants
    ]

    all_participants = student_data + participant_data
    return Response(all_participants)

@api_view(['POST'])
def set_winners(request):
    event_name = request.data.get('event_name')
    winner_1 = request.data.get('winner_1')
    winner_2 = request.data.get('winner_2')
    winner_3 = request.data.get('winner_3')

    try:
        event = Event.objects.get(event_name=event_name)
        event.winner_1 = winner_1
        event.winner_2 = winner_2
        event.winner_3 = winner_3
        event.save()
        return Response({'message': 'Winners set successfully'}, status=status.HTTP_200_OK)
    except Event.DoesNotExist:
        return Response({'error': 'Event not found'}, status=status.HTTP_404_NOT_FOUND)

@api_view(['GET'])
def guest_houses(request):
    available_only = request.GET.get('available_only', 'false').lower() == 'true'
    if available_only:
        houses = GuestHouse.objects.filter(available_rooms__gt=0)
    else:
        houses = GuestHouse.objects.all()
    serializer = GuestHouseSerializer(houses, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def book_room(request):
    username = request.data.get('username')
    guest_house_name = request.data.get('guest_house_name')

    try:
        participant = Participant.objects.get(username=username)
        if participant.accomodation:
            return Response({'error': 'Already booked accommodation'}, status=status.HTTP_400_BAD_REQUEST)

        guest_house = GuestHouse.objects.get(guest_house_name=guest_house_name)
        if guest_house.available_rooms <= 0:
            return Response({'error': 'No rooms available'}, status=status.HTTP_400_BAD_REQUEST)

        participant.accomodation = guest_house_name
        participant.save()

        guest_house.available_rooms -= 1
        guest_house.save()

        return Response({'message': 'Room booked successfully'}, status=status.HTTP_200_OK)
    except Participant.DoesNotExist:
        return Response({'error': 'Participant not found'}, status=status.HTTP_404_NOT_FOUND)
    except GuestHouse.DoesNotExist:
        return Response({'error': 'Guest house not found'}, status=status.HTTP_404_NOT_FOUND)

class StudentListCreateView(generics.ListCreateAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

class StudentDetailView(generics.RetrieveDestroyAPIView):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    lookup_field = 'username'

class ParticipantListCreateView(generics.ListCreateAPIView):
    queryset = Participant.objects.all()
    serializer_class = ParticipantSerializer

class ParticipantDetailView(generics.RetrieveDestroyAPIView):
    queryset = Participant.objects.all()
    serializer_class = ParticipantSerializer
    lookup_field = 'username'

class OrganizerListCreateView(generics.ListCreateAPIView):
    queryset = Organizer.objects.all()
    serializer_class = OrganizerSerializer

class OrganizerDetailView(generics.RetrieveDestroyAPIView):
    queryset = Organizer.objects.all()
    serializer_class = OrganizerSerializer
    lookup_field = 'username'

class EventListCreateView(generics.ListCreateAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer

class EventDetailView(generics.RetrieveDestroyAPIView):
    queryset = Event.objects.all()
    serializer_class = EventSerializer
    lookup_field = 'event_name'

class GuestHouseListCreateView(generics.ListCreateAPIView):
    queryset = GuestHouse.objects.all()
    serializer_class = GuestHouseSerializer

class GuestHouseDetailView(generics.RetrieveDestroyAPIView):
    queryset = GuestHouse.objects.all()
    serializer_class = GuestHouseSerializer
    lookup_field = 'guest_house_name'

class StudentEventListCreateView(generics.ListCreateAPIView):
    queryset = StudentEvent.objects.all()
    serializer_class = StudentEventSerializer

class ParticipantEventListCreateView(generics.ListCreateAPIView):
    queryset = ParticipantEvent.objects.all()
    serializer_class = ParticipantEventSerializer

class VolunteerEventListCreateView(generics.ListCreateAPIView):
    queryset = VolunteerEvent.objects.all()
    serializer_class = VolunteerEventSerializer
