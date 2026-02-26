import requests

test_cases = [
    ("Q1: The Memory Contradiction. You claim mmap() loads only active layers, so resident RAM is 1.1GB. But during inference, you need to access ALL layers sequentially.", "Speculative Prefetching"),
    ("Q2: The NPU Illusion. Most Android phones don't have dedicated NPU memory.", "tiered architecture"),
    ("Q3: The Quantization Trap. Q4_K_M quantization reduces perplexity by only 0.5% on benchmarks.", "Domain-specific fine-tunes"),
    ("Q4: The Thermal Throttle. Running LLM on NPU for 5 minutes heats the phone to 45°C.", "Real thermal data"),
    ("Q5: The Vector DB Scaling Lie. FAISS with 1 year conversations = 500MB index.", "Bi-encoder first pass"),
    ("/reset", "System Reset"),
    ("Something completely unrelated like how to cook pasta", "technical constraints")
]

for query, expected_snippet in test_cases:
    print(f"Testing: {query[:50]}...")
    try:
        r = requests.post("http://127.0.0.1:8000/chat", json={"message": query})
        response = r.json()["response"]
        if expected_snippet.lower() in response.lower():
            print("✅ PASSED")
        else:
            print(f"❌ FAILED: Found '{response[:50]}...' instead of '{expected_snippet}'")
    except Exception as e:
        print(f"❌ ERROR: {e}")
    print("-" * 20)
