#!/usr/bin/env python
import os
import django
from django.test import Client
from django.contrib.auth.models import User

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'palestine_heritage.settings')
django.setup()

def test_login_django():
    print("Testing login API with Django test client...")

    client = Client()

    # Test login
    response = client.post('/api/auth/login/', {
        'username': 'yousef',
        'password': '7addadjoe2020'
    }, content_type='application/json')

    print(f"Status Code: {response.status_code}")
    print(f"Response Content: {response.content.decode()}")

    if response.status_code == 200:
        print("✅ Login API successful!")
        import json
        data = json.loads(response.content.decode())
        print(f"Response data keys: {list(data.keys())}")
        if 'tokens' in data:
            print("✅ Tokens present in response")
        if 'user' in data:
            print("✅ User data present in response")
    else:
        print("❌ Login API failed!")

if __name__ == '__main__':
    test_login_django()