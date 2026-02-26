import requests

test_queries = [
    "You say AES-256 encryption - what mode? GCM? CBC? And where is the encryption key stored?",
    "What happens when the Secure Enclave fails?",
    "If someone steals my phone while it is unlocked, how do you mitigate?",
    "Vector DB size for 1 year conversations? Search time scaling?",
    "Semantic search from 6 months ago about a specific person?",
    "Who maintains this? Bus factor?",
    "Figma animations or real code?",
    "Was that response cached? Ask something new and time it."
]

for q in test_queries:
    try:
        r = requests.post("http://127.0.0.1:8000/chat", json={"message": q})
        if r.status_code == 200:
            print(f"Q: {q}\nA: {r.json()['response']}\n")
        else:
            print(f"Q: {q}\nError: status code {r.status_code}\n")
    except Exception as e:
        print(f"Q: {q}\nError: {e}\n")
