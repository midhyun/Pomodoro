export interface TimerState {
  isRunning: boolean;
  isPaused: boolean;
  currentTime: number;
  totalTime: number;
  currentPhase: TimerPhase;
  completedSessions: number;
  currentSession: number;
}

export type TimerPhase = 'work' | 'shortBreak' | 'longBreak';

export interface TimerSettings {
  workTime: number; // 분 단위
  shortBreakTime: number; // 분 단위
  longBreakTime: number; // 분 단위
  sessionsBeforeLongBreak: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  notificationSound: string;
  notificationVolume: number;
}

export interface NotificationSettings {
  browserNotifications: boolean;
  soundNotifications: boolean;
  autoDismiss: boolean;
  autoDismissTime: number; // 초 단위
}
