#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'palestine_heritage.settings')
django.setup()

from django.contrib.auth.models import User
from django.contrib.auth import authenticate

def test_auth():
    print("Testing authentication...")

    # Check all users
    users = User.objects.all()
    print(f"Total users in DB: {users.count()}")
    for user in users:
        print(f"  - {user.username}: {user.email} (active: {user.is_active})")

    # Test specific user
    try:
        user = User.objects.get(username='yousef')
        print(f"\nTesting user 'yousef':")
        print(f"  Username: {user.username}")
        print(f"  Email: {user.email}")
        print(f"  Active: {user.is_active}")
        print(f"  Password hash: {user.password[:20]}...")

        # Test authentication
        auth_result = authenticate(username='yousef', password='7addadjoe2020')
        print(f"  Authentication result: {auth_result}")

        if auth_result:
            print("  ✅ Authentication successful!")
        else:
            print("  ❌ Authentication failed!")

        # Test with email
        auth_email = authenticate(username='yossefhaddad20@gmail.com', password='7addadjoe2020')
        print(f"  Email authentication result: {auth_email}")

    except User.DoesNotExist:
        print("User 'yousef' does not exist!")

if __name__ == '__main__':
    test_auth()