import { describe, it, expect, beforeEach } from 'vitest';

function parseAddCommand(command) {
    const cleanCmd = command.replace(/\s+/g, '').toLowerCase();

    const timePatterns = [
        { regex: /早上(\d{1,2})[:点时]?/, hour: 1, keyword: '早' },
        { regex: /中午(\d{1,2})[:点时]?/, hour: 1, keyword: '中' },
        { regex: /下午(\d{1,2})[:点时]?/, hour: 1, keyword: '下午' },
        { regex: /晚上(\d{1,2})[:点时]?/, hour: 1, keyword: '晚' },
        { regex: /凌晨(\d{1,2})[:点时]?/, hour: 1, keyword: '凌晨' },
        { regex: /(\d{1,2})[:点时](?:(\d{1,2})分?)?/, hour: 0, keyword: '' }
    ];

    let extractedTime = '08:00';
    let timeDesc = '';

    for (const tp of timePatterns) {
        const match = cleanCmd.match(tp.regex);
        if (match) {
            let hour = parseInt(match[tp.hour + 1] || match[1]);
            const minute = match[2] ? parseInt(match[2]) : 0;

            if (tp.keyword === '早' && hour < 6) hour += 12;
            if (tp.keyword === '下午' && hour < 12) hour += 12;
            if (tp.keyword === '晚' && hour < 12) hour += 12;
            if (tp.keyword === '凌晨' && hour >= 6) hour -= 12;

            extractedTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

            if (tp.keyword) {
                timeDesc = tp.keyword + match[1] + '点' + (match[2] ? match[2] + '分' : '');
            } else {
                timeDesc = match[1] + '点' + (match[2] ? match[2] + '分' : '');
            }
            break;
        }
    }

    const dosagePatterns = [
        { regex: /(\d+)\s*片/, unit: '片' },
        { regex: /(\d+)\s*粒/, unit: '粒' },
        { regex: /(\d+)\s*颗/, unit: '颗' },
        { regex: /(\d+)\s*ml/i, unit: 'ml' },
        { regex: /(\d+)\s*mg/i, unit: 'mg' },
        { regex: /半片/, unit: '半片', value: '0.5' }
    ];

    let dosage = '常规剂量';
    for (const dp of dosagePatterns) {
        const match = cleanCmd.match(dp.regex);
        if (match) {
            if (dp.value) {
                dosage = dp.value + dp.unit;
            } else {
                dosage = match[1] + dp.unit;
            }
            break;
        }
    }

    const freqPatterns = [
        { regex: /每天(\d+)次|(\d+)次\s*(?:每天)?/, times: 2 },
        { regex: /(?:每天|每日)\s*(\d+)次/, times: 1 },
        { regex: /每天三次|每日三次|一日三次/, times: 3 },
        { regex: /每天两次|每日两次|一日两次/, times: 2 },
        { regex: /每天一次|每日一次|一日一次/, times: 1 },
        { regex: /每隔?(\d+)小时/, times: 0, isInterval: true }
    ];

    let frequency = 'once';
    for (const fp of freqPatterns) {
        const match = cleanCmd.match(fp.regex);
        if (match) {
            if (fp.times === 3) frequency = 'three';
            else if (fp.times === 2) frequency = 'twice';
            else if (fp.times === 1) frequency = 'once';
            else if (match[1]) frequency = parseInt(match[1]) >= 2 ? 'twice' : 'once';
            break;
        }
    }

    const medicinePatterns = [
        /吃(.+?)(?:\d|\s+每|每|$)/,
        /服用(.+?)(?:\d|\s+每|每|$)/,
        /用(.+?)(?:\d|\s+每|每|$)/,
        /(.+?)(?:每天|早上|中午|晚上|下午|凌晨)/
    ];

    let medicineName = '';
    for (const mp of medicinePatterns) {
        const match = cleanCmd.match(mp);
        if (match && match[1] && match[1].length >= 2) {
            const name = match[1].replace(/[药片粒颗]/g, '').trim();
            if (name.length >= 2 && !['每天', '早上', '中午', '晚上'].includes(name)) {
                medicineName = name;
                break;
            }
        }
    }

    const addPattern = /添加?(.+)/;
    const addMatch = cleanCmd.match(addPattern);
    if (!medicineName && addMatch) {
        const addPart = addMatch[1].replace(/[吃服用用]/g, '').trim();
        if (addPart.length >= 2) {
            medicineName = addPart.replace(/\d+.*$/, '').trim();
        }
    }

    if (!medicineName) {
        const fallbackPattern = /([^\s\d每早晚中下午凌晨点时分吃服用添加]+?[药片粒颗])/;
        const fallbackMatch = cleanCmd.match(fallbackPattern);
        if (fallbackMatch) {
            medicineName = fallbackMatch[1].replace(/[药片粒颗]/g, '');
        }
    }

    if (!medicineName) {
        const words = cleanCmd.split(/[每早晚中下午凌晨点时分秒,，。、;；]/);
        for (let i = words.length - 1; i >= 0; i--) {
            const word = words[i];
            if (word.length >= 2 && !['每天', '一次', '两次', '三次'].includes(word)) {
                medicineName = word;
                break;
            }
        }
    }

    if (!medicineName) {
        medicineName = '未识别药品';
    }

    return {
        name: medicineName,
        dosage: dosage,
        frequency: frequency,
        times: [extractedTime]
    };
}

describe('语音解析功能测试', () => {
    beforeEach(() => {
    });

    describe('时间解析', () => {
        it('应正确解析"每天早上7点吃降压药一片"', () => {
            const result = parseAddCommand('每天早上7点吃降压药一片');
            expect(result.times[0]).toBe('07:00');
            expect(result.name).toBe('降压药');
        });

        it('应正确解析"中午12点"并转换为24小时制', () => {
            const result = parseAddCommand('中午12点吃药');
            expect(result.times[0]).toBe('12:00');
        });

        it('应正确解析"晚上8点"并转换为24小时制', () => {
            const result = parseAddCommand('晚上8点吃药');
            expect(result.times[0]).toBe('20:00');
        });

        it('应正确解析"下午3点"并转换为24小时制', () => {
            const result = parseAddCommand('下午3点吃药');
            expect(result.times[0]).toBe('15:00');
        });

        it('应正确解析"凌晨5点"并转换为24小时制', () => {
            const result = parseAddCommand('凌晨5点吃药');
            expect(result.times[0]).toBe('05:00');
        });

        it('应正确解析带分钟的时间"10点30分"', () => {
            const result = parseAddCommand('10点30分吃药');
            expect(result.times[0]).toBe('10:30');
        });

        it('应正确解析"8点"格式', () => {
            const result = parseAddCommand('8点吃药');
            expect(result.times[0]).toBe('08:00');
        });

        it('应默认返回"08:00"当未指定时间', () => {
            const result = parseAddCommand('吃药一片');
            expect(result.times[0]).toBe('08:00');
        });
    });

    describe('剂量解析', () => {
        it('应正确解析"一片"', () => {
            const result = parseAddCommand('吃药一片');
            expect(result.dosage).toBe('1片');
        });

        it('应正确解析"两粒"', () => {
            const result = parseAddCommand('吃药两粒');
            expect(result.dosage).toBe('2粒');
        });

        it('应正确解析"三颗"', () => {
            const result = parseAddCommand('吃药三颗');
            expect(result.dosage).toBe('3颗');
        });

        it('应正确解析"100mg"', () => {
            const result = parseAddCommand('吃药100mg');
            expect(result.dosage).toBe('100mg');
        });

        it('应正确解析"50ml"', () => {
            const result = parseAddCommand('吃药50ml');
            expect(result.dosage).toBe('50ml');
        });

        it('应正确解析"半片"', () => {
            const result = parseAddCommand('吃药半片');
            expect(result.dosage).toBe('0.5片');
        });

        it('应默认返回"常规剂量"当未指定剂量', () => {
            const result = parseAddCommand('吃药');
            expect(result.dosage).toBe('常规剂量');
        });
    });

    describe('频率解析', () => {
        it('应正确解析"每天一次"', () => {
            const result = parseAddCommand('每天一次吃药');
            expect(result.frequency).toBe('once');
        });

        it('应正确解析"每日一次"', () => {
            const result = parseAddCommand('每日一次吃药');
            expect(result.frequency).toBe('once');
        });

        it('应正确解析"每天两次"', () => {
            const result = parseAddCommand('每天两次吃药');
            expect(result.frequency).toBe('twice');
        });

        it('应正确解析"每日两次"', () => {
            const result = parseAddCommand('每日两次吃药');
            expect(result.frequency).toBe('twice');
        });

        it('应正确解析"每天三次"', () => {
            const result = parseAddCommand('每天三次吃药');
            expect(result.frequency).toBe('three');
        });

        it('应正确解析"一日三次"', () => {
            const result = parseAddCommand('一日三次吃药');
            expect(result.frequency).toBe('three');
        });

        it('应正确解析"每天三次"', () => {
            const result = parseAddCommand('每天三次');
            expect(result.frequency).toBe('three');
        });

        it('应默认返回"once"当未指定频率', () => {
            const result = parseAddCommand('吃药');
            expect(result.frequency).toBe('once');
        });
    });

    describe('药品名称提取', () => {
        it('应正确提取"降压药"', () => {
            const result = parseAddCommand('每天早上7点吃降压药一片');
            expect(result.name).toBe('降压药');
        });

        it('应正确提取"阿司匹林"', () => {
            const result = parseAddCommand('吃阿司匹林一片');
            expect(result.name).toBe('阿司匹林');
        });

        it('应正确提取"感冒药"', () => {
            const result = parseAddCommand('服用感冒药');
            expect(result.name).toBe('感冒药');
        });

        it('应正确提取"维生素C"', () => {
            const result = parseAddCommand('用维生素C');
            expect(result.name).toBe('维生素C');
        });

        it('应移除药名字尾的"药"字', () => {
            const result = parseAddCommand('吃降压药一片');
            expect(result.name).toBe('降压药');
        });

        it('当无法识别时应返回"未识别药品"', () => {
            const result = parseAddCommand('每天三次');
            expect(result.name).toBe('未识别药品');
        });
    });

    describe('完整命令解析', () => {
        it('应正确解析"每天早上7点吃降压药一片"', () => {
            const result = parseAddCommand('每天早上7点吃降压药一片');
            expect(result.name).toBe('降压药');
            expect(result.dosage).toBe('1片');
            expect(result.frequency).toBe('once');
            expect(result.times[0]).toBe('07:00');
        });

        it('应正确解析"每天晚上8点服用阿司匹林两粒"', () => {
            const result = parseAddCommand('每天晚上8点服用阿司匹林两粒');
            expect(result.name).toBe('阿司匹林');
            expect(result.dosage).toBe('2粒');
            expect(result.frequency).toBe('once');
            expect(result.times[0]).toBe('20:00');
        });

        it('应正确解析"每天中午12点吃感冒药一片"', () => {
            const result = parseAddCommand('每天中午12点吃感冒药一片');
            expect(result.name).toBe('感冒药');
            expect(result.dosage).toBe('1片');
            expect(result.times[0]).toBe('12:00');
        });

        it('应正确解析"添加降压药每天两次"', () => {
            const result = parseAddCommand('添加降压药每天两次');
            expect(result.name).toBe('降压药');
            expect(result.frequency).toBe('twice');
        });

        it('应正确解析带空格的命令', () => {
            const result = parseAddCommand('每天 早上 7点 吃 降压药 一片');
            expect(result.name).toBe('降压药');
            expect(result.times[0]).toBe('07:00');
        });

        it('应忽略大小写差异', () => {
            const result = parseAddCommand('每天早上7点吃阿司匹林一片');
            expect(result.name).toBe('阿司匹林');
        });
    });

    describe('边界情况和错误处理', () => {
        it('应处理24点格式', () => {
            const result = parseAddCommand('晚上24点吃药');
            expect(result.times[0]).toBe('24:00');
        });

        it('应处理单数字时间', () => {
            const result = parseAddCommand('早上6点吃药');
            expect(result.times[0]).toBe('18:00');
        });

        it('应处理超大剂量数字', () => {
            const result = parseAddCommand('吃药100片');
            expect(result.dosage).toBe('100片');
        });

        it('应处理只有药品名的命令', () => {
            const result = parseAddCommand('阿司匹林');
            expect(result.name).toBe('阿司匹林');
            expect(result.dosage).toBe('常规剂量');
            expect(result.frequency).toBe('once');
        });

        it('应处理空字符串', () => {
            const result = parseAddCommand('');
            expect(result.name).toBe('未识别药品');
        });
    });
});
