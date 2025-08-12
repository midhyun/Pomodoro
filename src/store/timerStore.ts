import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TimerState, TimerSettings } from '@/types/TimerType';
import { minutesToSeconds } from '@/utils/formatTime';
import { showTimerCompleteNotification } from '@/utils/notifications';

interface TimerStore extends TimerState {
  // 액션
  start: () => void;
  pause: () => void;
  reset: () => void;
  skip: () => void;
  updateSettings: (settings: Partial<TimerSettings>) => void;
  completeSession: () => void;
  
  // 설정
  settings: TimerSettings;
}

const defaultSettings: TimerSettings = {
  workTime: 25,
  shortBreakTime: 5,
  longBreakTime: 30,
  sessionsBeforeLongBreak: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  notificationSound: '/sounds/notification.mp3',
  notificationVolume: 0.5,
};

export const useTimerStore = create<TimerStore>()(
  persist(
    (set, get) => ({
      // 초기 상태
      isRunning: false,
      isPaused: false,
      currentTime: minutesToSeconds(defaultSettings.workTime),
      totalTime: minutesToSeconds(defaultSettings.workTime),
      currentPhase: 'work',
      completedSessions: 0,
      currentSession: 1,
      settings: defaultSettings,

      // 액션
      start: () => {
        const { isPaused } = get();
        
        if (isPaused) {
          // 일시정지 상태에서 재시작
          set({ isRunning: true, isPaused: false });
        } else {
          // 처음 시작
          set({ isRunning: true, isPaused: false });
        }
      },

      pause: () => {
        set({ isRunning: false, isPaused: true });
      },

      reset: () => {
        const { settings, currentPhase } = get();
        const totalTime = minutesToSeconds(
          currentPhase === 'work' 
            ? settings.workTime 
            : currentPhase === 'shortBreak' 
              ? settings.shortBreakTime 
              : settings.longBreakTime
        );
        
        set({
          isRunning: false,
          isPaused: false,
          currentTime: totalTime,
          totalTime,
        });
      },

      skip: () => {
        const { settings, currentPhase } = get();
        
        // 현재 페이즈 완료 처리
        if (currentPhase === 'work') {
          const newCompletedSessions = get().completedSessions + 1;
          const shouldTakeLongBreak = newCompletedSessions % settings.sessionsBeforeLongBreak === 0;
          
          if (shouldTakeLongBreak) {
            // 긴 휴식으로 전환
            set({
              currentPhase: 'longBreak',
              currentTime: minutesToSeconds(settings.longBreakTime),
              totalTime: minutesToSeconds(settings.longBreakTime),
              completedSessions: newCompletedSessions,
              isRunning: false,
              isPaused: false,
            });
          } else {
            // 짧은 휴식으로 전환
            set({
              currentPhase: 'shortBreak',
              currentTime: minutesToSeconds(settings.shortBreakTime),
              totalTime: minutesToSeconds(settings.shortBreakTime),
              completedSessions: newCompletedSessions,
              isRunning: false,
              isPaused: false,
            });
          }
        } else {
          // 휴식 완료, 다음 작업으로 전환
          set({
            currentPhase: 'work',
            currentTime: minutesToSeconds(settings.workTime),
            totalTime: minutesToSeconds(settings.workTime),
            currentSession: get().currentSession + 1,
            isRunning: false,
            isPaused: false,
          });
        }

        // 알림 표시
        showTimerCompleteNotification(currentPhase, {
          browserNotifications: true,
          soundNotifications: true,
          notificationSound: settings.notificationSound,
          notificationVolume: settings.notificationVolume,
        });

        // 자동 시작 설정에 따라 타이머 시작
        const { autoStartBreaks, autoStartPomodoros } = settings;
        if ((currentPhase === 'work' && autoStartBreaks) || 
            (currentPhase !== 'work' && autoStartPomodoros)) {
          setTimeout(() => get().start(), 1000);
        }
      },

      updateSettings: (newSettings: Partial<TimerSettings>) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
        
        // 현재 타이머 시간도 업데이트
        const updatedSettings = { ...get().settings, ...newSettings };
        const { currentPhase } = get();
        const newTotalTime = minutesToSeconds(
          currentPhase === 'work' 
            ? updatedSettings.workTime 
            : currentPhase === 'shortBreak' 
              ? updatedSettings.shortBreakTime 
              : updatedSettings.longBreakTime
        );
        
        set({
          totalTime: newTotalTime,
          currentTime: newTotalTime,
        });
      },

      completeSession: () => {
        get().skip();
      },
    }),
    {
      name: 'pomodoro-timer-storage',
      partialize: (state) => ({
        settings: state.settings,
        completedSessions: state.completedSessions,
      }),
    }
  )
);
