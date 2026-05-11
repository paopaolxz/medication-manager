import { describe, it, expect, beforeEach, vi } from 'vitest';

const supportedLanguages = [
    { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'ha', name: 'Hausa', flag: '🇳🇬' }
];

const translations = {
    'zh-CN': {
        app: { title: '智能用药管理系统' },
        nav: { dashboard: '概览', medications: '药品', settings: '设置' },
        voice: { title: '🔔 语音提醒', desc: '开启语音播报提醒' },
        voiceCommand: {
            title: '🎤 语音命令',
            clickToSpeak: '点击说话',
            examples: '可用命令示例'
        },
        stats: { total: '药品总数', taken: '今日已服' },
        medication: { name: '💊 药品名称', addBtn: '添加药品' },
        frequency: { once: '每日一次', twice: '每日两次', three: '每日三次' },
        reminders: { title: '📅 今日提醒', empty: '暂无提醒', taken: '已服用' },
        commands: {
            addSuccess: '已添加',
            deleteSuccess: '已删除',
            notFound: '未找到该药品'
        }
    },
    'en': {
        app: { title: 'Smart Medication Manager' },
        nav: { dashboard: 'Dashboard', medications: 'Medications', settings: 'Settings' },
        voice: { title: '🔔 Voice Reminder', desc: 'Enable voice announcement reminders' },
        voiceCommand: {
            title: '🎤 Voice Command',
            clickToSpeak: 'Click to speak',
            examples: 'Available commands'
        },
        stats: { total: 'Total Medications', taken: 'Taken Today' },
        medication: { name: '💊 Medication Name', addBtn: 'Add Medication' },
        frequency: { once: 'Once Daily', twice: 'Twice Daily', three: 'Three Times Daily' },
        reminders: { title: '📅 Today\'s Reminders', empty: 'No reminders', taken: 'Taken' },
        commands: {
            addSuccess: 'Added',
            deleteSuccess: 'Deleted',
            notFound: 'Medication not found'
        }
    },
    'fr': {
        app: { title: 'Gestionnaire de Médicaments' },
        nav: { dashboard: 'Tableau de bord', medications: 'Médicaments', settings: 'Paramètres' },
        voice: { title: '🔔 Rappel Vocal', desc: 'Activer les rappels vocaux' },
        voiceCommand: {
            title: '🎤 Commande Vocale',
            clickToSpeak: 'Cliquez pour parler',
            examples: 'Commandes disponibles'
        },
        stats: { total: 'Total des médicaments', taken: 'Pris aujourd\'hui' },
        medication: { name: '💊 Nom du médicament', addBtn: 'Ajouter' },
        frequency: { once: 'Une fois par jour', twice: 'Deux fois par jour', three: 'Trois fois par jour' },
        reminders: { title: '📅 Rappels du jour', empty: 'Aucun rappel', taken: 'Pris' },
        commands: {
            addSuccess: 'Ajouté',
            deleteSuccess: 'Supprimé',
            notFound: 'Médicament non trouvé'
        }
    }
};

function t(key, translations) {
    const keys = key.split('.');
    let value = translations;
    for (const k of keys) {
        value = value?.[k];
    }
    return value || key;
}

function getFrequencyLabel(freq, translations) {
    const map = {
        'once': 'frequency.once',
        'twice': 'frequency.twice',
        'three': 'frequency.three'
    };
    const key = map[freq];
    return key ? t(key, translations) : freq;
}

function getLanguageName(code) {
    const lang = supportedLanguages.find(l => l.code === code);
    return lang ? lang.name : code;
}

function isValidLanguageCode(code) {
    return supportedLanguages.some(l => l.code === code);
}

function filterVisibleLanguages(visibleCodes) {
    return supportedLanguages.filter(l => visibleCodes.includes(l.code));
}

describe('多语言切换功能测试', () => {
    beforeEach(() => {
    });

    describe('t() 翻译函数', () => {
        it('应正确返回嵌套键的中文翻译', () => {
            const result = t('app.title', translations['zh-CN']);
            expect(result).toBe('智能用药管理系统');
        });

        it('应正确返回嵌套键的英文翻译', () => {
            const result = t('app.title', translations['en']);
            expect(result).toBe('Smart Medication Manager');
        });

        it('应正确返回嵌套键的法文翻译', () => {
            const result = t('app.title', translations['fr']);
            expect(result).toBe('Gestionnaire de Médicaments');
        });

        it('应正确处理单层键', () => {
            const result = t('frequency.once', translations['en']);
            expect(result).toBe('Once Daily');
        });

        it('应正确处理深层嵌套键', () => {
            const result = t('voiceCommand.clickToSpeak', translations['en']);
            expect(result).toBe('Click to speak');
        });

        it('当键不存在时应返回键本身', () => {
            const result = t('nonexistent.key', translations['en']);
            expect(result).toBe('nonexistent.key');
        });

        it('当翻译对象为空时应返回键本身', () => {
            const result = t('app.title', null);
            expect(result).toBe('app.title');
        });

        it('当翻译对象为undefined时应返回键本身', () => {
            const result = t('app.title', undefined);
            expect(result).toBe('app.title');
        });

        it('应正确处理空键字符串', () => {
            const result = t('', translations['en']);
            expect(result).toBeUndefined();
        });

        it('应正确处理包含空格的键', () => {
            const result = t('stats. total', translations['en']);
            expect(result).toBe('stats. total');
        });
    });

    describe('getFrequencyLabel() 频率标签', () => {
        it('应正确返回中文"每日一次"', () => {
            const result = getFrequencyLabel('once', translations['zh-CN']);
            expect(result).toBe('每日一次');
        });

        it('应正确返回中文"每日两次"', () => {
            const result = getFrequencyLabel('twice', translations['zh-CN']);
            expect(result).toBe('每日两次');
        });

        it('应正确返回中文"每日三次"', () => {
            const result = getFrequencyLabel('three', translations['zh-CN']);
            expect(result).toBe('每日三次');
        });

        it('应正确返回英文"Once Daily"', () => {
            const result = getFrequencyLabel('once', translations['en']);
            expect(result).toBe('Once Daily');
        });

        it('应正确返回法文"Une fois par jour"', () => {
            const result = getFrequencyLabel('once', translations['fr']);
            expect(result).toBe('Une fois par jour');
        });

        it('应正确返回英文"Twice Daily"', () => {
            const result = getFrequencyLabel('twice', translations['en']);
            expect(result).toBe('Twice Daily');
        });

        it('应正确返回英文"Three Times Daily"', () => {
            const result = getFrequencyLabel('three', translations['en']);
            expect(result).toBe('Three Times Daily');
        });

        it('当频率未知时应返回原始值', () => {
            const result = getFrequencyLabel('unknown', translations['en']);
            expect(result).toBe('unknown');
        });
    });

    describe('getLanguageName() 语言名称获取', () => {
        it('应正确返回中文的显示名称', () => {
            const result = getLanguageName('zh-CN');
            expect(result).toBe('中文');
        });

        it('应正确返回英文的显示名称', () => {
            const result = getLanguageName('en');
            expect(result).toBe('English');
        });

        it('应正确返回法文的显示名称', () => {
            const result = getLanguageName('fr');
            expect(result).toBe('French');
        });

        it('应正确返回西班牙文的显示名称', () => {
            const result = getLanguageName('es');
            expect(result).toBe('Spanish');
        });

        it('应正确返回葡萄牙文的显示名称', () => {
            const result = getLanguageName('pt');
            expect(result).toBe('Portuguese');
        });

        it('应正确返回日文的显示名称', () => {
            const result = getLanguageName('ja');
            expect(result).toBe('Japanese');
        });

        it('应正确返回韩文的显示名称', () => {
            const result = getLanguageName('ko');
            expect(result).toBe('Korean');
        });

        it('应正确返回豪萨语的显示名称', () => {
            const result = getLanguageName('ha');
            expect(result).toBe('Hausa');
        });

        it('当代码未知时应返回原始代码', () => {
            const result = getLanguageName('unknown');
            expect(result).toBe('unknown');
        });
    });

    describe('isValidLanguageCode() 语言代码验证', () => {
        it('应正确验证"zh-CN"为有效代码', () => {
            expect(isValidLanguageCode('zh-CN')).toBe(true);
        });

        it('应正确验证"en"为有效代码', () => {
            expect(isValidLanguageCode('en')).toBe(true);
        });

        it('应正确验证"fr"为有效代码', () => {
            expect(isValidLanguageCode('fr')).toBe(true);
        });

        it('应正确验证"es"为有效代码', () => {
            expect(isValidLanguageCode('es')).toBe(true);
        });

        it('应正确验证"pt"为有效代码', () => {
            expect(isValidLanguageCode('pt')).toBe(true);
        });

        it('应正确验证"ja"为有效代码', () => {
            expect(isValidLanguageCode('ja')).toBe(true);
        });

        it('应正确验证"ko"为有效代码', () => {
            expect(isValidLanguageCode('ko')).toBe(true);
        });

        it('应正确验证"ha"为有效代码', () => {
            expect(isValidLanguageCode('ha')).toBe(true);
        });

        it('应正确验证无效代码"zh"', () => {
            expect(isValidLanguageCode('zh')).toBe(false);
        });

        it('应正确验证无效代码"de"', () => {
            expect(isValidLanguageCode('de')).toBe(false);
        });

        it('应正确验证空字符串为无效', () => {
            expect(isValidLanguageCode('')).toBe(false);
        });

        it('应正确验证undefined为无效', () => {
            expect(isValidLanguageCode(undefined)).toBe(false);
        });
    });

    describe('filterVisibleLanguages() 可见语言过滤', () => {
        it('应正确过滤只显示中英文', () => {
            const result = filterVisibleLanguages(['zh-CN', 'en']);
            expect(result.length).toBe(2);
            expect(result[0].code).toBe('zh-CN');
            expect(result[1].code).toBe('en');
        });

        it('应正确返回所有语言当不过滤时', () => {
            const result = filterVisibleLanguages(['zh-CN', 'en', 'fr', 'es', 'pt', 'ja', 'ko', 'ha']);
            expect(result.length).toBe(8);
        });

        it('应正确处理空数组', () => {
            const result = filterVisibleLanguages([]);
            expect(result.length).toBe(0);
        });

        it('应忽略不存在的语言代码', () => {
            const result = filterVisibleLanguages(['zh-CN', 'unknown']);
            expect(result.length).toBe(1);
            expect(result[0].code).toBe('zh-CN');
        });

        it('应保持语言顺序', () => {
            const result = filterVisibleLanguages(['ja', 'ko', 'zh-CN']);
            expect(result[0].code).toBe('ja');
            expect(result[1].code).toBe('ko');
            expect(result[2].code).toBe('zh-CN');
        });
    });

    describe('语言切换流程', () => {
        it('应正确切换到英文', () => {
            const currentLang = 'zh-CN';
            const newLang = 'en';

            expect(isValidLanguageCode(newLang)).toBe(true);

            const titleInEnglish = t('app.title', translations[newLang]);
            expect(titleInEnglish).toBe('Smart Medication Manager');
        });

        it('应正确切换到中文', () => {
            const currentLang = 'en';
            const newLang = 'zh-CN';

            expect(isValidLanguageCode(newLang)).toBe(true);

            const titleInChinese = t('app.title', translations[newLang]);
            expect(titleInChinese).toBe('智能用药管理系统');
        });

        it('应正确切换到法文', () => {
            const newLang = 'fr';

            expect(isValidLanguageCode(newLang)).toBe(true);

            const titleInFrench = t('app.title', translations[newLang]);
            expect(titleInFrench).toBe('Gestionnaire de Médicaments');
        });

        it('切换后所有翻译键应正确映射', () => {
            const newLang = 'en';

            const navDashboard = t('nav.dashboard', translations[newLang]);
            const statsTotal = t('stats.total', translations[newLang]);
            const remindersTitle = t('reminders.title', translations[newLang]);

            expect(navDashboard).toBe('Dashboard');
            expect(statsTotal).toBe('Total Medications');
            expect(remindersTitle).toBe('Today\'s Reminders');
        });

        it('切换后语音命令文本应正确翻译', () => {
            const newLang = 'en';

            const voiceTitle = t('voice.title', translations[newLang]);
            const voiceCommandTitle = t('voiceCommand.title', translations[newLang]);
            const clickToSpeak = t('voiceCommand.clickToSpeak', translations[newLang]);

            expect(voiceTitle).toBe('🔔 Voice Reminder');
            expect(voiceCommandTitle).toBe('🎤 Voice Command');
            expect(clickToSpeak).toBe('Click to speak');
        });

        it('切换后命令反馈文本应正确翻译', () => {
            const newLang = 'en';

            const addSuccess = t('commands.addSuccess', translations[newLang]);
            const deleteSuccess = t('commands.deleteSuccess', translations[newLang]);
            const notFound = t('commands.notFound', translations[newLang]);

            expect(addSuccess).toBe('Added');
            expect(deleteSuccess).toBe('Deleted');
            expect(notFound).toBe('Medication not found');
        });
    });

    describe('supportedLanguages 配置', () => {
        it('应包含8种语言', () => {
            expect(supportedLanguages.length).toBe(8);
        });

        it('每种语言应有code、name和flag属性', () => {
            supportedLanguages.forEach(lang => {
                expect(lang).toHaveProperty('code');
                expect(lang).toHaveProperty('name');
                expect(lang).toHaveProperty('flag');
            });
        });

        it('所有语言代码应唯一', () => {
            const codes = supportedLanguages.map(l => l.code);
            const uniqueCodes = new Set(codes);
            expect(uniqueCodes.size).toBe(codes.length);
        });

        it('所有语言名称应唯一', () => {
            const names = supportedLanguages.map(l => l.name);
            const uniqueNames = new Set(names);
            expect(uniqueNames.size).toBe(names.length);
        });

        it('应包含中文', () => {
            const chinese = supportedLanguages.find(l => l.code === 'zh-CN');
            expect(chinese).toBeDefined();
            expect(chinese.name).toBe('中文');
        });

        it('应包含英文', () => {
            const english = supportedLanguages.find(l => l.code === 'en');
            expect(english).toBeDefined();
            expect(english.name).toBe('English');
        });

        it('应包含豪萨语', () => {
            const hausa = supportedLanguages.find(l => l.code === 'ha');
            expect(hausa).toBeDefined();
            expect(hausa.name).toBe('Hausa');
        });
    });

    describe('翻译一致性', () => {
        it('所有语言应包含相同的顶层键', () => {
            const zhKeys = Object.keys(translations['zh-CN']);
            const enKeys = Object.keys(translations['en']);
            const frKeys = Object.keys(translations['fr']);

            zhKeys.forEach(key => {
                expect(enKeys).toContain(key);
                expect(frKeys).toContain(key);
            });
        });

        it('所有语言应包含相同的nav键', () => {
            const zhNavKeys = Object.keys(translations['zh-CN'].nav);
            const enNavKeys = Object.keys(translations['en'].nav);

            zhNavKeys.forEach(key => {
                expect(enNavKeys).toContain(key);
            });
        });

        it('所有语言应包含相同的frequency键', () => {
            const zhFreqKeys = Object.keys(translations['zh-CN'].frequency);
            const enFreqKeys = Object.keys(translations['en'].frequency);

            expect(zhFreqKeys).toContain('once');
            expect(zhFreqKeys).toContain('twice');
            expect(zhFreqKeys).toContain('three');
        });

        it('所有语言应包含相同的commands键', () => {
            const zhCmdKeys = Object.keys(translations['zh-CN'].commands);
            const enCmdKeys = Object.keys(translations['en'].commands);

            zhCmdKeys.forEach(key => {
                expect(enCmdKeys).toContain(key);
            });
        });
    });
});
