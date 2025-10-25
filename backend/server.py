from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import logging

app = Flask(__name__)

# Configuration from environment variables
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key-change-this')
app.config['DEBUG'] = os.getenv('FLASK_DEBUG', '0') == '1'

CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@app.before_request
def log_request_info():
    logger.info('Request: %s %s', request.method, request.path)
    logger.info('Headers: %s', dict(request.headers))
    if request.data:
        logger.info('Body: %s', request.get_data())

@app.route('/api/health', methods=['GET'])
def health_check():
    logger.info('Health check called')
    return jsonify({
        'status': 'healthy',
        'message': 'Backend is running'
    }), 200

@app.route('/api/hello', methods=['GET'])
def hello():
    name = request.args.get('name', 'World')
    logger.info(f'Hello endpoint called with name: {name}')
    return jsonify({
        'message': f'Hello, {name}!',
        'timestamp': request.headers.get('Date')
    }), 200

@app.route('/api/data', methods=['POST'])
def create_data():
    data = request.get_json()
    logger.info(f'Data received: {data}')
    return jsonify({
        'received': data,
        'status': 'success'
    }), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)


