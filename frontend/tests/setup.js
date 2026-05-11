import { beforeAll, afterEach, afterAll } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

beforeAll(() => {
  global.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
  };

  global.navigator.mediaDevices = {
    getUserMedia: vi.fn().mockResolvedValue({}),
  };

  global.navigator.vibrate = vi.fn();

  global.SpeechSynthesis = {
    speak: vi.fn(),
    cancel: vi.fn(),
    getVoices: () => [],
  };

  global.SpeechRecognition = function() {
    this.start = vi.fn();
    this.stop = vi.fn();
    this.abort = vi.fn();
    this.lang = '';
    this.continuous = false;
    this.interimResults = false;
    this.onresult = null;
    this.onerror = null;
    this.onend = null;
  };

  global.webkitSpeechRecognition = global.SpeechRecognition;
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
