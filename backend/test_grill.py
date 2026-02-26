import requests
queries = [
    "Can you show me exactly where my data is stored on this device? Not just 'locally' - the actual file path.",
    "If I lose my phone, can someone extract my conversations?",
    "Microsoft Phi-3 Mini runs offline too. Why should I choose PocketBrain?",
    "How do you make money since you are free?"
]

for q in queries:
    print(f"Q: {q}")
    response = requests.post("http://127.0.0.1:8000/chat", json={"message": q})
    print(f"A: {response.json()['response']}\n")
