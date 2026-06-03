import os

from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from google import genai

# Load .env file
load_dotenv()

# Create Flask app
app = Flask(__name__)
CORS(app)

# Gemini client
# Automatically uses the GEMINI_API_KEY environment variable from your .env
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

@app.route("/")
def home():
    return "Gemini Chat API is running!"

@app.route("/api/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()

        if not data:
            return jsonify({
                "error": "Request body is missing"
            }), 400

        message = data.get("message", "").strip()

        if not message:
            return jsonify({
                "error": "Message is required"
            }), 400

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=message
        )

        return jsonify({
            "reply": response.text
        })

    except Exception as e:
        print("ERROR:", str(e))

        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    print("Starting Gemini Chat API...")
    print("Server running at http://localhost:5001")

    app.run(
        host="0.0.0.0",
        port=5001,
        debug=True
    )