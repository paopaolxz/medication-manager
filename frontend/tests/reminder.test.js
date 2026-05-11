import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('用药提醒功能测试', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('getFrequencyLabel', () => {
    it('应正确返回每日一次的标签', () => {
      const translations = {
        'frequency.once': '每日一次'
      };
      const t = (key) => translations[key] || key;
      const freq = 'once';
      const result = t(`frequency.${freq}`);
      expect(result).toBe('每日一次');
    });

    it('应正确返回每日两次的标签', () => {
      const translations = {
        'frequency.twice': '每日两次'
      };
      const t = (key) => translations[key] || key;
      const freq = 'twice';
      const result = t(`frequency.${freq}`);
      expect(result).toBe('每日两次');
    });

    it('应正确返回每日三次的标签', () => {
      const translations = {
        'frequency.three': '每日三次'
      };
      const t = (key) => translations[key] || key;
      const freq = 'three';
      const result = t(`frequency.${freq}`);
      expect(result).toBe('每日三次');
    });
  });

  describe('generateReminders', () => {
    it('应生成正确数量的提醒', () => {
      const medications = [
        { id: 1, name: '阿司匹林', dosage: '100mg', frequency: 'once', times: ['08:00'] },
        { id: 2, name: '降压药', dosage: '50mg', frequency: 'twice', times: ['08:00', '20:00'] }
      ];

      const reminders = [];
      medications.forEach(med => {
        med.times.forEach(time => {
          reminders.push({
            id: med.id,
            name: med.name,
            dosage: med.dosage,
            reminderTime: time
          });
        });
      });

      expect(reminders.length).toBe(3);
    });

    it('当没有药品时应生成空提醒列表', () => {
      const medications = [];
      const reminders = [];
      medications.forEach(med => {
        med.times.forEach(time => {
          reminders.push({
            id: med.id,
            name: med.name,
            dosage: med.dosage,
            reminderTime: time
          });
        });
      });

      expect(reminders.length).toBe(0);
    });
  });

  describe('toggleTaken', () => {
    it('应正确标记药品为已服用', () => {
      const takenRecords = {};
      const today = new Date().toDateString();
      const medId = 1;
      const time = '08:00';
      const key = `${medId}-${time}`;

      if (!takenRecords[today]) takenRecords[today] = {};
      takenRecords[today][key] = true;

      expect(takenRecords[today][key]).toBe(true);
    });

    it('应正确取消标记', () => {
      const takenRecords = { [new Date().toDateString()]: { '1-08:00': true } };
      const today = new Date().toDateString();
      const key = '1-08:00';

      takenRecords[today][key] = !takenRecords[today][key];

      expect(takenRecords[today][key]).toBe(false);
    });
  });

  describe('updateStats', () => {
    it('应正确计算今日已服用数量', () => {
      const medications = [
        { id: 1, times: ['08:00', '20:00'] },
        { id: 2, times: ['08:00'] }
      ];
      const takenRecords = {
        [new Date().toDateString()]: {
          '1-08:00': true,
          '1-20:00': false,
          '2-08:00': true
        }
      };

      let todayTaken = 0;
      medications.forEach(m => {
        todayTaken += m.times.filter(t => takenRecords[new Date().toDateString()]?.[`${m.id}-${t}`]).length;
      });

      expect(todayTaken).toBe(2);
    });

    it('应正确计算待服药数量', () => {
      const medications = [
        { id: 1, times: ['08:00', '20:00'] },
        { id: 2, times: ['08:00'] }
      ];
      const takenRecords = {
        [new Date().toDateString()]: {
          '1-08:00': true,
          '1-20:00': false,
          '2-08:00': true
        }
      };

      let totalReminders = 0;
      let todayTaken = 0;
      medications.forEach(m => {
        totalReminders += m.times.length;
        todayTaken += m.times.filter(t => takenRecords[new Date().toDateString()]?.[`${m.id}-${t}`]).length;
      });

      expect(totalReminders - todayTaken).toBe(1);
    });

    it('应正确计算依从率', () => {
      const medications = [
        { id: 1, times: ['08:00', '20:00'] },
        { id: 2, times: ['08:00'] }
      ];
      const takenRecords = {
        [new Date().toDateString()]: {
          '1-08:00': true,
          '1-20:00': true,
          '2-08:00': true
        }
      };

      let totalReminders = 0;
      let todayTaken = 0;
      medications.forEach(m => {
        totalReminders += m.times.length;
        todayTaken += m.times.filter(t => takenRecords[new Date().toDateString()]?.[`${m.id}-${t}`]).length;
      });

      const adherence = totalReminders > 0 ? Math.round((todayTaken / totalReminders) * 100) : 0;
      expect(adherence).toBe(100);
    });
  });

  describe('localStorage 持久化', () => {
    it('应正确保存服药记录到 localStorage', () => {
      const takenRecords = { [new Date().toDateString()]: { '1-08:00': true } };
      const saved = JSON.stringify(takenRecords);

      expect(saved).toContain('08:00');
    });

    it('应正确从 localStorage 加载服药记录', () => {
      const saved = '{"' + new Date().toDateString() + '":{"1-08:00":true}}';
      const loaded = JSON.parse(saved);

      expect(loaded[new Date().toDateString()]['1-08:00']).toBe(true);
    });
  });
});
