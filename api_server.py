"""
智能用药管理系统 - API服务器
使用SQLite数据库，实现数据持久化
"""
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from data_storage import MedicationDB, init_database

app = Flask(__name__, static_folder='.')
CORS(app)

db = MedicationDB()

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/medications', methods=['GET'])
def get_medications():
    medications = db.get_all_medications()
    return jsonify(medications)

@app.route('/api/medications', methods=['POST'])
def add_medication():
    data = request.json
    med_id = db.add_medication(data)
    return jsonify({'success': True, 'id': med_id})

@app.route('/api/medications/<int:med_id>', methods=['PUT'])
def update_medication(med_id):
    data = request.json
    success = db.update_medication(med_id, data)
    return jsonify({'success': success})

@app.route('/api/medications/<int:med_id>', methods=['DELETE'])
def delete_medication(med_id):
    success = db.delete_medication(med_id)
    return jsonify({'success': success})

@app.route('/api/taken', methods=['GET'])
def get_taken_records():
    date = request.args.get('date')
    records = db.get_taken_records(date)
    return jsonify(records)

@app.route('/api/taken', methods=['POST'])
def record_taken():
    data = request.json
    record_id = db.record_taken(data['medicationId'], data['date'], data['time'])
    return jsonify({'success': True, 'id': record_id})

@app.route('/api/notifications', methods=['GET'])
def get_notifications():
    settings = db.get_notification_settings()
    return jsonify(settings or {})

@app.route('/api/notifications', methods=['POST'])
def save_notifications():
    settings = request.json
    db.save_notification_settings(settings)
    return jsonify({'success': True})

@app.route('/api/logs', methods=['GET'])
def get_logs():
    logs = db.get_change_logs()
    return jsonify(logs)

@app.route('/locales/<path:filename>')
def serve_locales(filename):
    return send_from_directory('locales', filename)

if __name__ == '__main__':
    init_database()
    print("\n" + "=" * 50)
    print("  智能用药管理系统 - API服务器")
    print("=" * 50)
    print("  数据库: data/medications.db")
    print("  端口: 5000")
    print("  访问: http://localhost:5000")
    print("=" * 50 + "\n")
    app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)
