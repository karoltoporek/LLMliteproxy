"""Simple CLI to run the FastAPI server with uvicorn."""
import os
from dotenv import load_dotenv
import uvicorn

load_dotenv()

def main():
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", "8080"))
    uvicorn.run("src.litecopilot.server:app", host=host, port=port, reload=False)


if __name__ == "__main__":
    main()
