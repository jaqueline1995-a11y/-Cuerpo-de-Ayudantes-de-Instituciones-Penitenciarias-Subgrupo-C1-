import { FailedQuestionItem, Question, UserAnswerRecord } from '../types/opovision';

const STORAGE_KEYS = {
  FAILED_QUESTIONS: 'opovision_iipp_failed_questions',
  ANSWER_HISTORY: 'opovision_iipp_answer_history',
  CUSTOM_DRIVE_URL: 'opovision_iipp_custom_drive_url',
  USER_STATS: 'opovision_iipp_stats'
};

const DEFAULT_GLOBAL_DRIVE_URL = 'https://drive.google.com/drive/folders/1Opovision-IIPP-Biblioteca-Oficial-C1';

export const storageService = {
  getFailedQuestions(): FailedQuestionItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FAILED_QUESTIONS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  addFailedQuestion(question: Question): void {
    const list = this.getFailedQuestions();
    const existingIndex = list.findIndex(item => item.question.id === question.id);
    if (existingIndex >= 0) {
      list[existingIndex].failureCount += 1;
      list[existingIndex].lastFailedAt = Date.now();
    } else {
      list.push({
        question,
        failureCount: 1,
        lastFailedAt: Date.now()
      });
    }
    localStorage.setItem(STORAGE_KEYS.FAILED_QUESTIONS, JSON.stringify(list));
  },

  removeFailedQuestion(questionId: string): void {
    const list = this.getFailedQuestions().filter(item => item.question.id !== questionId);
    localStorage.setItem(STORAGE_KEYS.FAILED_QUESTIONS, JSON.stringify(list));
  },

  clearAllFailedQuestions(): void {
    localStorage.removeItem(STORAGE_KEYS.FAILED_QUESTIONS);
  },

  saveAnswerRecord(record: UserAnswerRecord): void {
    try {
      const existing = this.getAnswerHistory();
      existing.unshift(record);
      // keep max 500 records
      localStorage.setItem(STORAGE_KEYS.ANSWER_HISTORY, JSON.stringify(existing.slice(0, 500)));
    } catch {
      // storage quota fallback
    }
  },

  getAnswerHistory(): UserAnswerRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ANSWER_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  getGlobalDriveUrl(): string {
    return localStorage.getItem(STORAGE_KEYS.CUSTOM_DRIVE_URL) || DEFAULT_GLOBAL_DRIVE_URL;
  },

  setGlobalDriveUrl(url: string): void {
    if (url.trim()) {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_DRIVE_URL, url.trim());
    } else {
      localStorage.removeItem(STORAGE_KEYS.CUSTOM_DRIVE_URL);
    }
  },

  getUserStats() {
    const history = this.getAnswerHistory();
    const total = history.length;
    const correct = history.filter(h => h.isCorrect).length;
    const failedList = this.getFailedQuestions();

    return {
      totalAnswered: total,
      totalCorrect: correct,
      accuracyPct: total > 0 ? Math.round((correct / total) * 100) : 0,
      activeFailedCount: failedList.length,
      moduleBreakdown: {
        m1: history.filter(h => h.moduleId === 1).length,
        m2: history.filter(h => h.moduleId === 2).length,
        m3: history.filter(h => h.moduleId === 3).length,
        m4: history.filter(h => h.moduleId === 4).length
      }
    };
  }
};
