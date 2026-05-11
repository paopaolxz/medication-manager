"""
数据存储模块 - SQLite 实现
管理所有药品数据的持久化存储
"""
import sqlite3
import json
from datetime import datetime
from typing import Optional, List, Dict, Any

DB_PATH = "data/medications.db"

def init_database():
    """初始化数据库表"""
    import os
    os.makedirs("data", exist_ok=True)
    
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS medications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            generic_name TEXT,
            dosage TEXT,
            frequency TEXT,
            times TEXT,
            notes TEXT,
            shape TEXT,
            color TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS taken_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            medication_id INTEGER,
            taken_date DATE,
            taken_time TIMESTAMP,
            status TEXT DEFAULT 'taken',
            FOREIGN KEY (medication_id) REFERENCES medications(id)
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS notification_settings (
            id INTEGER PRIMARY KEY,
            family_name TEXT,
            family_phone TEXT,
            family_email TEXT,
            sms_enabled INTEGER DEFAULT 0,
            email_enabled INTEGER DEFAULT 0,
            push_enabled INTEGER DEFAULT 0,
            missed_reminder INTEGER DEFAULT 1,
            upcoming_reminder INTEGER DEFAULT 1,
            low_stock_reminder INTEGER DEFAULT 0,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS change_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            action TEXT,
            target_type TEXT,
            target_id INTEGER,
            details TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    conn.commit()
    conn.close()
    print(f"[DB] 数据库初始化完成: {DB_PATH}")

class MedicationDB:
    """药品数据库操作类"""
    
    def __init__(self):
        self.conn = sqlite3.connect(DB_PATH, check_same_thread=False)
        self.conn.row_factory = sqlite3.Row
    
    def add_medication(self, data: Dict[str, Any]) -> int:
        """添加药品"""
        cursor = self.conn.cursor()
        cursor.execute('''
            INSERT INTO medications (name, generic_name, dosage, frequency, times, notes, shape, color)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            data.get('name'),
            data.get('genericName'),
            data.get('dosage'),
            data.get('frequency'),
            data.get('times'),
            data.get('notes'),
            data.get('shape'),
            data.get('color')
        ))
        self.conn.commit()
        med_id = cursor.lastrowid
        self.log_change('create', 'medication', med_id, data)
        return med_id
    
    def get_all_medications(self) -> List[Dict]:
        """获取所有药品"""
        cursor = self.conn.cursor()
        cursor.execute('SELECT * FROM medications ORDER BY created_at DESC')
        rows = cursor.fetchall()
        return [dict(row) for row in rows]
    
    def get_medication(self, med_id: int) -> Optional[Dict]:
        """获取单个药品"""
        cursor = self.conn.cursor()
        cursor.execute('SELECT * FROM medications WHERE id = ?', (med_id,))
        row = cursor.fetchone()
        return dict(row) if row else None
    
    def update_medication(self, med_id: int, data: Dict[str, Any]) -> bool:
        """更新药品"""
        cursor = self.conn.cursor()
        cursor.execute('''
            UPDATE medications 
            SET name = ?, generic_name = ?, dosage = ?, frequency = ?, 
                times = ?, notes = ?, shape = ?, color = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        ''', (
            data.get('name'),
            data.get('genericName'),
            data.get('dosage'),
            data.get('frequency'),
            data.get('times'),
            data.get('notes'),
            data.get('shape'),
            data.get('color'),
            med_id
        ))
        self.conn.commit()
        if cursor.rowcount > 0:
            self.log_change('modify', 'medication', med_id, data)
            return True
        return False
    
    def delete_medication(self, med_id: int) -> bool:
        """删除药品"""
        cursor = self.conn.cursor()
        cursor.execute('DELETE FROM medications WHERE id = ?', (med_id,))
        self.conn.commit()
        if cursor.rowcount > 0:
            self.log_change('delete', 'medication', med_id, None)
            return True
        return False
    
    def record_taken(self, medication_id: int, date: str, time: str) -> int:
        """记录服药"""
        cursor = self.conn.cursor()
        cursor.execute('''
            INSERT INTO taken_records (medication_id, taken_date, taken_time, status)
            VALUES (?, ?, ?, 'taken')
        ''', (medication_id, date, time))
        self.conn.commit()
        return cursor.lastrowid
    
    def get_taken_records(self, date: Optional[str] = None) -> List[Dict]:
        """获取服药记录"""
        cursor = self.conn.cursor()
        if date:
            cursor.execute('SELECT * FROM taken_records WHERE taken_date = ?', (date,))
        else:
            cursor.execute('SELECT * FROM taken_records ORDER BY taken_time DESC')
        rows = cursor.fetchall()
        return [dict(row) for row in rows]
    
    def get_notification_settings(self) -> Optional[Dict]:
        """获取通知设置"""
        cursor = self.conn.cursor()
        cursor.execute('SELECT * FROM notification_settings WHERE id = 1')
        row = cursor.fetchone()
        return dict(row) if row else None
    
    def save_notification_settings(self, settings: Dict) -> bool:
        """保存通知设置"""
        cursor = self.conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO notification_settings 
            (id, family_name, family_phone, family_email, sms_enabled, email_enabled,
             push_enabled, missed_reminder, upcoming_reminder, low_stock_reminder, updated_at)
            VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        ''', (
            settings.get('familyName'),
            settings.get('familyPhone'),
            settings.get('familyEmail'),
            int(settings.get('smsEnabled', False)),
            int(settings.get('emailEnabled', False)),
            int(settings.get('pushEnabled', False)),
            int(settings.get('missedReminder', True)),
            int(settings.get('upcomingReminder', True)),
            int(settings.get('lowStockReminder', False))
        ))
        self.conn.commit()
        return True
    
    def log_change(self, action: str, target_type: str, target_id: int, details: Any):
        """记录变更日志"""
        cursor = self.conn.cursor()
        cursor.execute('''
            INSERT INTO change_logs (action, target_type, target_id, details)
            VALUES (?, ?, ?, ?)
        ''', (action, target_type, target_id, json.dumps(details, ensure_ascii=False)))
        self.conn.commit()
    
    def get_change_logs(self, limit: int = 50) -> List[Dict]:
        """获取变更日志"""
        cursor = self.conn.cursor()
        cursor.execute('SELECT * FROM change_logs ORDER BY timestamp DESC LIMIT ?', (limit,))
        rows = cursor.fetchall()
        return [dict(row) for row in rows]
    
    def close(self):
        """关闭连接"""
        self.conn.close()

db = MedicationDB()
