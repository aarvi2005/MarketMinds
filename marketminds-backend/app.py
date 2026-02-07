import os
import datetime
import json
import re
import bcrypt
import jwt
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from openai import OpenAI
from lite_seo_logic import get_lite_seo_strategy
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app) 

# --- 1. CONFIGURATION ---
# Load credentials from environment variables
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
MONGO_URI = os.getenv("MONGO_URI")
JWT_SECRET = os.getenv("JWT_SECRET", "default_secret_change_me")

# Validate required environment variables
if not OPENAI_API_KEY:
    print("⚠️ WARNING: OPENAI_API_KEY not set in environment variables")
if not MONGO_URI:
    print("⚠️ WARNING: MONGO_URI not set in environment variables")

# Initialize OpenAI Client
ai_client = OpenAI(
    api_key=OPENAI_API_KEY,
)

# --- 2. INITIALIZE DATABASE ---
users_collection = None
activity_logs_collection = None

try:
    db_client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000, tlsAllowInvalidCertificates=True)
    db_client.admin.command('ping') 
    db = db_client['marketminds']
    users_collection = db['users']
    activity_logs_collection = db['activity_logs']
    print("✅ SUCCESS: Python connected to MongoDB!")
except Exception as e:
    print(f"❌ DATABASE ERROR: {e}")

# --- 3. AUTH ROUTES (Login/Signup) ---

@app.route('/api/signup', methods=['POST', 'OPTIONS'])
def signup():
    if request.method == 'OPTIONS':
        return jsonify({"status": "ok"}), 200

    if users_collection is None:
        return jsonify({"error": "Database connection not established"}), 500
    
    try:
        data = request.json
        name = data.get('name', '').strip()
        email = data.get('email', '').lower().strip()
        password = data.get('password', '')

        if not name or not email or not password:
            return jsonify({"error": "All fields are required"}), 400

        if users_collection.find_one({"email": email}):
            return jsonify({"error": "Email already registered"}), 400

        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

        users_collection.insert_one({
            "name": name,
            "email": email,
            "password": hashed_password,
            "created_at": datetime.datetime.now(datetime.timezone.utc)
        })

        token = jwt.encode({
            "email": email,
            "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=24)
        }, JWT_SECRET, algorithm="HS256")

        print(f"✅ NEW USER CREATED: {email}")
        return jsonify({
            "message": "Registration successful!",
            "token": token,
            "userName": name
        }), 201

    except Exception as e:
        print(f"Signup error: {e}")
        return jsonify({"error": "Internal server error"}), 500   
    
@app.route('/api/login', methods=['POST', 'OPTIONS'])
def login():
    if request.method == 'OPTIONS':
        return jsonify({"status": "ok"}), 200

    if users_collection is None:
        return jsonify({"error": "Database connection not established"}), 500
    
    try:
        data = request.json
        email = data.get('email', '').lower().strip()
        password = data.get('password', '')

        user = users_collection.find_one({"email": email})
        
        if user and bcrypt.checkpw(password.encode('utf-8'), user['password']):
            token = jwt.encode({
                "email": email,
                "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=24)
            }, JWT_SECRET, algorithm="HS256")
            
            print(f"🔑 LOGIN SUCCESS: {email}")
            return jsonify({
                "token": token, 
                "userName": user.get('name', 'User'),
                "userEmail": email
            }), 200
        
        return jsonify({"error": "Invalid email or password"}), 401
        
    except Exception as e:
        print(f"❌ Login logic error: {e}")
        return jsonify({"error": "Internal server error"}), 500

# --- 4. USER PROFILE ROUTE ---

@app.route('/api/user-profile', methods=['POST', 'OPTIONS'])
def user_profile():
    if request.method == 'OPTIONS':
        return jsonify({"status": "ok"}), 200

    if users_collection is None:
        return jsonify({"error": "Database connection not established"}), 500
    
    try:
        data = request.json
        email = data.get('email', '').lower().strip()

        user = users_collection.find_one({"email": email})
        
        if user:
            return jsonify({
                "name": user.get('name', 'User'),
                "email": email,
                "created_at": user.get('created_at').isoformat() if user.get('created_at') else None
            }), 200
        
        return jsonify({"error": "User not found"}), 404
        
    except Exception as e:
        print(f"❌ Profile fetch error: {e}")
        return jsonify({"error": "Internal server error"}), 500

# --- 5. ACTIVITY LOG ROUTES ---

@app.route('/api/log-activity', methods=['POST', 'OPTIONS'])
def log_activity():
    if request.method == 'OPTIONS':
        return jsonify({"status": "ok"}), 200

    if activity_logs_collection is None:
        return jsonify({"error": "Database connection not established"}), 500
    
    try:
        data = request.json
        user_email = data.get('user_email', '').lower().strip()
        module_name = data.get('module_name', '')
        summary_text = data.get('summary_text', '')

        if not user_email or not module_name:
            return jsonify({"error": "Missing required fields"}), 400

        # Insert activity log
        activity_logs_collection.insert_one({
            "user_email": user_email,
            "module_name": module_name,
            "summary_text": summary_text,
            "timestamp": datetime.datetime.now(datetime.timezone.utc)
        })

        print(f"📝 ACTIVITY LOGGED: {user_email} used {module_name}")
        return jsonify({"message": "Activity logged successfully"}), 201

    except Exception as e:
        print(f"❌ Activity log error: {e}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/api/activity-logs', methods=['POST', 'OPTIONS'])
def get_activity_logs():
    if request.method == 'OPTIONS':
        return jsonify({"status": "ok"}), 200

    if activity_logs_collection is None:
        return jsonify({"error": "Database connection not established"}), 500
    
    try:
        data = request.json
        email = data.get('email', '').lower().strip()

        if not email:
            return jsonify({"error": "Email required"}), 400

        # Get the latest activity for each module
        pipeline = [
            {"$match": {"user_email": email}},
            {"$sort": {"timestamp": -1}},
            {"$group": {
                "_id": "$module_name",
                "summary_text": {"$first": "$summary_text"},
                "timestamp": {"$first": "$timestamp"}
            }}
        ]

        results = list(activity_logs_collection.aggregate(pipeline))
        
        # Format results
        logs = {}
        for result in results:
            logs[result['_id']] = {
                "summary_text": result['summary_text'],
                "timestamp": result['timestamp'].isoformat() if result['timestamp'] else None
            }

        return jsonify({"logs": logs}), 200

    except Exception as e:
        print(f"❌ Fetch activity logs error: {e}")
        return jsonify({"error": "Internal server error"}), 500

# --- 6. AI SEO ROUTE (OpenAI Integration) ---

@app.route('/api/generate-seo', methods=['POST'])
def generate_seo():
    try:
        data = request.json
        business_type = data.get('businessType', 'Small Business')
        target_audience = data.get('targetAudience', 'General Public')
        products = data.get('products', '')
        unique_value = data.get('uniqueValue', '')
        user_email = data.get('user_email', '')

        print(f"🚀 Locally Generating SEO Strategy for: {business_type}")
        
        # --- CALL LOCAL LITE LOGIC DIRECTLY ---
        strategy = get_lite_seo_strategy(business_type, target_audience, products, unique_value)

        # Log activity if user_email is provided
        if user_email and activity_logs_collection is not None:
            try:
                activity_logs_collection.insert_one({
                    "user_email": user_email.lower().strip(),
                    "module_name": "optimizer",
                    "summary_text": f"Generated SEO for {business_type}",
                    "timestamp": datetime.datetime.now(datetime.timezone.utc)
                })
                print(f"📝 ACTIVITY LOGGED: {user_email} - SEO Generation")
            except Exception as log_error:
                print(f"⚠️ Activity log failed: {log_error}")
        
        return jsonify(strategy), 200

    except Exception as e:
        print(f"❌ SEO Error: {e}")
        return jsonify({"error": "Internal server error"}), 500


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)