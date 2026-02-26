import requests
try:
    response = requests.post("http://localhost:8000/chat", json={"message": "hi"})
    print(response.json())
except Exception as e:
    print(e)
