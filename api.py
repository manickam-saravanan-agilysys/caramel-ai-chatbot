from flask import Flask,request,jsonify
from flask_cors import CORS
from chatbot import chatbot
 
app = Flask(__name__) #like angular app route
CORS(app)
 
@app.route("/api/chat",methods =["POST"])
def chat():
    data = request.get_json() #get the message from the ui and save in to local variable
    user_message = data["message"] # get the value from the list or dicationary
    bot_resp = chatbot(user_message) #message coming from the angular or front end -- send that message to llm
    return jsonify({"response": bot_resp}) # jsonify the response and send back to ui
 
@app.route("/api/health",methods = ["GET"])
def health():
    return jsonify({"status":"healthy"})
if __name__ == "__main__":
    app.run(debug=True,port=5000)