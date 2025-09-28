#!/usr/bin/env python
import os
import django
import requests

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'palestine_heritage.settings')
django.setup()

def test_login_api():
    print("Testing login API...")

    url = 'http://localhost:8000/api/auth/login/'
    data = {
        'username': 'yousef',
        'password': '7addadjoe2020'
    }
    headers = {
        'Content-Type': 'application/json'
    }

    try:
        response = requests.post(url, json=data, headers=headers)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")

        if response.status_code == 200:
            print("✅ Login API successful!")
        else:
            print("❌ Login API failed!")

    except Exception as e:
        print(f"Error calling API: {e}")

if __name__ == '__main__':
    test_login_api()