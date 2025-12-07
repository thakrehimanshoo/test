from django.urls import path
from . import views

urlpatterns = [
    path('register/student/', views.register_student, name='register_student'),
    path('register/participant/', views.register_participant, name='register_participant'),
    path('register/organizer/', views.register_organizer, name='register_organizer'),

    path('login/student/', views.login_student, name='login_student'),
    path('login/participant/', views.login_participant, name='login_participant'),
    path('login/organizer/', views.login_organizer, name='login_organizer'),
    path('login/admin/', views.login_admin, name='login_admin'),

    path('profile/student/', views.student_profile, name='student_profile'),
    path('profile/participant/', views.participant_profile, name='participant_profile'),
    path('profile/organizer/', views.organizer_profile, name='organizer_profile'),

    path('events/', views.events_list, name='events_list'),
    path('events/<str:event_name>/', views.event_details, name='event_details'),
    path('events/<str:event_name>/participants/', views.event_participants, name='event_participants'),

    path('student/dashboard/', views.student_dashboard, name='student_dashboard'),
    path('participant/dashboard/', views.participant_dashboard, name='participant_dashboard'),
    path('organizer/events/', views.organizer_events, name='organizer_events'),

    path('event/create/', views.create_event, name='create_event'),
    path('event/delete/<str:event_name>/', views.delete_event, name='delete_event'),
    path('event/register/student/', views.register_event_student, name='register_event_student'),
    path('event/register/participant/', views.register_event_participant, name='register_event_participant'),
    path('event/volunteer/', views.volunteer_event, name='volunteer_event'),
    path('event/set-winners/', views.set_winners, name='set_winners'),

    path('volunteer/approve/', views.approve_volunteer, name='approve_volunteer'),
    path('volunteer/reject/', views.reject_volunteer, name='reject_volunteer'),

    path('guest-houses/', views.guest_houses, name='guest_houses'),
    path('guest-house/book/', views.book_room, name='book_room'),

    path('admin/students/', views.StudentListCreateView.as_view(), name='admin_students'),
    path('admin/students/<str:username>/', views.StudentDetailView.as_view(), name='admin_student_detail'),
    path('admin/participants/', views.ParticipantListCreateView.as_view(), name='admin_participants'),
    path('admin/participants/<str:username>/', views.ParticipantDetailView.as_view(), name='admin_participant_detail'),
    path('admin/organizers/', views.OrganizerListCreateView.as_view(), name='admin_organizers'),
    path('admin/organizers/<str:username>/', views.OrganizerDetailView.as_view(), name='admin_organizer_detail'),
    path('admin/events/', views.EventListCreateView.as_view(), name='admin_events'),
    path('admin/events/<str:event_name>/', views.EventDetailView.as_view(), name='admin_event_detail'),
    path('admin/guest-houses/', views.GuestHouseListCreateView.as_view(), name='admin_guest_houses'),
    path('admin/guest-houses/<str:guest_house_name>/', views.GuestHouseDetailView.as_view(), name='admin_guest_house_detail'),
    path('admin/student-events/', views.StudentEventListCreateView.as_view(), name='admin_student_events'),
    path('admin/participant-events/', views.ParticipantEventListCreateView.as_view(), name='admin_participant_events'),
    path('admin/volunteer-events/', views.VolunteerEventListCreateView.as_view(), name='admin_volunteer_events'),
]
