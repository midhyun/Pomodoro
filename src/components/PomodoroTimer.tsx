import React, { useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import { useTimerStore } from '../store/timerStore';
import { formatTime, calculateProgress } from '../utils/formatTime';
import { Play, Pause, RotateCcw, SkipForward, Target, Timer, TrendingUp } from 'lucide-react';
import './PomodoroTimer.scss';

export const PomodoroTimer: React.FC = () => {
  const { 
    isRunning, 
    isPaused, 
    currentTime, 
    totalTime, 
    currentPhase, 
    currentSession
  } = useTimer();

  const { start, pause, reset, skip } = useTimerStore();
  const [showStatus, setShowStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'warning' | 'error'>('success');

  const progress = calculateProgress(currentTime, totalTime);

  const getPhaseInfo = () => {
    switch (currentPhase) {
      case 'work':
        return {
          name: '집중 시간',
          icon: <Target size={20} />,
          description: '25분 동안 집중하세요',
          className: 'work'
        };
      case 'shortBreak':
        return {
          name: '짧은 휴식',
          icon: <Timer size={20} />,
          description: '5분 동안 휴식하세요',
          className: 'short-break'
        };
      case 'longBreak':
        return {
          name: '긴 휴식',
          icon: <TrendingUp size={20} />,
          description: '15분 동안 휴식하세요',
          className: 'long-break'
        };
      default:
        return {
          name: '준비',
          icon: <Target size={20} />,
          description: '타이머를 시작하세요',
          className: 'work'
        };
    }
  };

  const getSessionInfo = () => {
    if (currentPhase === 'work') {
      return `세션 ${currentSession}/4`;
    } else if (currentPhase === 'shortBreak') {
      return `세션 ${currentSession}/4 완료 후 휴식`;
    } else {
      return '모든 세션 완료! 축하합니다! 🎉';
    }
  };

  const handleStart = () => {
    start();
    showStatusMessage('타이머가 시작되었습니다!', 'success');
  };

  const handlePause = () => {
    pause();
    showStatusMessage('타이머가 일시정지되었습니다.', 'warning');
  };

  const handleReset = () => {
    reset();
    showStatusMessage('타이머가 리셋되었습니다.', 'success');
  };

  const handleSkip = () => {
    skip();
    showStatusMessage('다음 단계로 넘어갑니다.', 'success');
  };

  const showStatusMessage = (message: string, type: 'success' | 'warning' | 'error') => {
    setStatusMessage(message);
    setStatusType(type);
    setShowStatus(true);
    
    setTimeout(() => {
      setShowStatus(false);
    }, 3000);
  };

  const phaseInfo = getPhaseInfo();

  return (
    <div className={`pomodoro-timer ${isRunning ? 'running' : ''} ${isPaused ? 'paused' : ''}`}>
      <div className="timer-content">
        {/* Phase Display */}
        <div className="phase-display">
          <div className={`phase-badge ${phaseInfo.className}`}>
            {phaseInfo.icon}
            {phaseInfo.name}
          </div>
          <div className="session-info">
            {getSessionInfo()}
          </div>
        </div>

        {/* Timer Display */}
        <div className="timer-display">
          <div className="time">
            {formatTime(currentTime)}
          </div>
          
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="progress-text">
              {Math.round(progress)}%
            </div>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="timer-controls">
          {!isRunning ? (
            <button 
              className="control-btn primary"
              onClick={handleStart}
              disabled={currentTime === 0}
            >
              <Play size={18} />
              시작
            </button>
          ) : (
            <button 
              className="control-btn secondary"
              onClick={handlePause}
            >
              <Pause size={18} />
              일시정지
            </button>
          )}

          <button 
            className="control-btn secondary"
            onClick={handleReset}
            disabled={!isRunning && currentTime === totalTime}
          >
            <RotateCcw size={18} />
            리셋
          </button>

          <button 
            className="control-btn secondary"
            onClick={handleSkip}
            disabled={!isRunning && !isPaused}
          >
            <SkipForward size={18} />
            건너뛰기
          </button>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <button 
            className="quick-btn"
            onClick={() => showStatusMessage('빠른 액션: 5분 추가', 'success')}
            title="5분 추가"
          >
            +5
          </button>
          
          <button 
            className="quick-btn"
            onClick={() => showStatusMessage('빠른 액션: 10분 추가', 'success')}
            title="10분 추가"
          >
            +10
          </button>
          
          <button 
            className="quick-btn"
            onClick={() => showStatusMessage('빠른 액션: 15분 추가', 'success')}
            title="15분 추가"
          >
            +15
          </button>
        </div>

        {/* Status Message */}
        {showStatus && (
          <div className={`status-message ${statusType}`}>
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
};
