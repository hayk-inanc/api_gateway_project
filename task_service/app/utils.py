import requests

USER_SERVICE_URL = "http://localhost:8001"


def check_user_exists(user_id: int) -> bool:
    try:
        link = f"{USER_SERVICE_URL}/users/{user_id}"
        response = requests.get(link, timeout=3)
        return response.status_code == 200
    except requests.RequestException:
        return False