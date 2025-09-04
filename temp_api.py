from flask import Flask, request, jsonify
from flask_cors import CORS
import time

app = Flask(__name__)
CORS(app)

@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data["message"]
    # Simple response without calling the actual chatbot
    time.sleep(1)  # Simulate processing time
    return jsonify({"response": f"Echo: {user_message}"})

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"})

if __name__ == "__main__":
    app.run(debug=True, port=5003)
