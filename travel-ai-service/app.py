from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "UP",
        "service": "Travel AI Service",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/api/v1/itinerary/generate', methods=['POST'])
def generate_itinerary():
    """
    Simulates an AI-based itinerary generation.
    Expected Input: { "destination": "Paris", "days": 3, "interests": ["art", "food"] }
    """
    data = request.get_json()
    destination = data.get('destination', 'Unknown')
    days = data.get('days', 1)
    interests = data.get('interests', [])

    plan = []
    for day in range(1, int(days) + 1):
        activities = []
        if 'art' in interests:
            activities.append(f"Visit local art gallery in {destination}")
        if 'food' in interests:
            activities.append(f"Dinner at a top-rated local restaurant")
        if 'history' in interests:
            activities.append(f"Historical walking tour")
        
        if not activities:
            activities.append(f"Explore the streets of {destination}")
        
        plan.append({
            "day": day,
            "activities": activities
        })

    return jsonify({
        "success": True,
        "message": f"Itinerary generated for {destination}",
        "data": {
            "destination": destination,
            "duration": f"{days} days",
            "itinerary": plan,
            "generated_at": datetime.now().isoformat()
        }
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
