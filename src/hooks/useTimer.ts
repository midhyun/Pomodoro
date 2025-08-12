import { useEffect, useRef, useCallback } from 'react';
import { useTimerStore } from '@/store/timerStore';

export const useTimer = () => {
  const {
    isRunning,
    isPaused,
    currentTime,
    totalTime,
    currentPhase,
    completedSessions,
    currentSession,
    settings,
    start,
    pause,
    reset,
    skip,
    completeSession,
  } = useTimerStore();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 타이머 로직
  const tick = useCallback(() => {
    if (currentTime > 0) {
      useTimerStore.setState((state) => ({
        currentTime: state.currentTime - 1,
      }));
    } else {
      // 타이머 완료
      completeSession();
    }
  }, [currentTime, completeSession]);

  // 타이머 시작/정지 관리
  useEffect(() => {
    if (isRunning && currentTime > 0) {
      intervalRef.current = setInterval(tick, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, currentTime, tick]);

  // 타이머 완료 시 자동으로 다음 페이즈로 전환
  useEffect(() => {
    if (currentTime <= 0 && isRunning) {
      completeSession();
    }
  }, [currentTime, isRunning, completeSession]);

  // 현재 페이즈 정보
  const getPhaseInfo = () => {
    switch (currentPhase) {
      case 'work':
        return {
          name: '작업 시간',
          color: '#ef4444',
          icon: '🎯',
        };
      case 'shortBreak':
        return {
          name: '짧은 휴식',
          color: '#10b981',
          icon: '☕',
        };
      case 'longBreak':
        return {
          name: '긴 휴식',
          color: '#3b82f6',
          icon: '🌴',
        };
      default:
        return {
          name: '알 수 없음',
          color: '#6b7280',
          icon: '❓',
        };
    }
  };

  // 진행률 계산
  const progress = totalTime > 0 ? ((totalTime - currentTime) / totalTime) * 100 : 0;

  // 다음 긴 휴식까지 남은 세션 수
  const sessionsUntilLongBreak = settings.sessionsBeforeLongBreak - (completedSessions % settings.sessionsBeforeLongBreak);

  return {
    // 상태
    isRunning,
    isPaused,
    currentTime,
    totalTime,
    currentPhase,
    completedSessions,
    currentSession,
    settings,
    
    // 계산된 값
    progress,
    phaseInfo: getPhaseInfo(),
    sessionsUntilLongBreak,
    
    // 액션
    start,
    pause,
    reset,
    skip,
    
    // 유틸리티
    isWorkPhase: currentPhase === 'work',
    isBreakPhase: currentPhase === 'shortBreak' || currentPhase === 'longBreak',
  };
};
