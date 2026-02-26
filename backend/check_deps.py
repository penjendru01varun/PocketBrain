try:
    import fastapi
    import uvicorn
    import pydantic
    print("All backend dependencies are installed.")
except ImportError as e:
    print(f"Missing dependency: {e}")
