from django.core.management.base import BaseCommand
from api.models import Admin, GuestHouse

class Command(BaseCommand):
    help = 'Setup initial data'

    def handle(self, *args, **kwargs):
        admin_users = ['swapnil', 'raj', 'soumojit', 'sukhomay', 'shashwat']
        for username in admin_users:
            if not Admin.objects.filter(username=username).exists():
                admin = Admin(username=username)
                admin.set_password('admin123')
                admin.save()
                self.stdout.write(self.style.SUCCESS(f'Created admin: {username}'))

        guest_houses = [
            {'guest_house_name': 'TGH Deluxe Room', 'total_rooms': 50, 'available_rooms': 50, 'price': 5000},
            {'guest_house_name': 'TGH Super Deluxe Room', 'total_rooms': 50, 'available_rooms': 50, 'price': 10000},
            {'guest_house_name': 'SAM Deluxe Room', 'total_rooms': 50, 'available_rooms': 50, 'price': 2500},
            {'guest_house_name': 'SAM Super Deluxe Room', 'total_rooms': 50, 'available_rooms': 50, 'price': 5000},
            {'guest_house_name': 'VGH Deluxe Room', 'total_rooms': 4, 'available_rooms': 4, 'price': 2000},
            {'guest_house_name': 'VGH Super Deluxe Room', 'total_rooms': 50, 'available_rooms': 50, 'price': 4000},
        ]

        for gh_data in guest_houses:
            if not GuestHouse.objects.filter(guest_house_name=gh_data['guest_house_name']).exists():
                GuestHouse.objects.create(**gh_data)
                self.stdout.write(self.style.SUCCESS(f'Created guest house: {gh_data["guest_house_name"]}'))

        self.stdout.write(self.style.SUCCESS('Initial data setup completed'))
