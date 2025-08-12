import React, { useState, useEffect } from 'react';
import { PomodoroTimer } from '../components/PomodoroTimer';
import { TimerSettings } from '../components/TimerSettings';
import { useTimerStore } from '../store/timerStore';
import { requestNotificationPermission, showNotification } from '../utils/notifications';
import { Sun, Moon, Settings, Bell, Timer, Target, TrendingUp } from 'lucide-react';
import './HomePage.scss';

export const HomePage: React.FC = () => {
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  
  const { completedSessions, currentSession, currentPhase } = useTimerStore();

  useEffect(() => {
    // 테마 초기화
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    // 알림 권한 확인
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleNotificationPermission = async () => {
    const permission = await requestNotificationPermission();
    setNotificationPermission(permission);
    
    if (permission === 'granted') {
      showNotification('알림 권한이 허용되었습니다!', { body: '이제 타이머 완료 시 알림을 받을 수 있습니다.' });
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'work':
        return 'var(--primary-500)';
      case 'shortBreak':
        return 'var(--success-500)';
      case 'longBreak':
        return 'var(--accent-500)';
      default:
        return 'var(--secondary-500)';
    }
  };

  const getPhaseIcon = (phase: string) => {
    switch (phase) {
      case 'work':
        return <Target size={20} />;
      case 'shortBreak':
        return <Timer size={20} />;
      case 'longBreak':
        return <TrendingUp size={20} />;
      default:
        return <Timer size={20} />;
    }
  };

  return (
    <div className="home-page">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="logo">
            <div className="logo-icon">
              🍅
            </div>
            <h1 className="logo-text">Pomodoro Pro</h1>
          </div>
          
          <div className="header-actions">
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label={`${theme === 'light' ? '다크' : '라이트'} 모드로 전환`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <button 
              className={`notification-btn ${notificationPermission === 'granted' ? 'granted' : ''}`}
              onClick={handleNotificationPermission}
            >
              <Bell size={16} />
              {notificationPermission === 'granted' ? '알림 활성화' : '알림 권한 요청'}
            </button>
            
            <button 
              className="settings-btn"
              onClick={() => setShowSettings(true)}
              aria-label="설정 열기"
            >
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          {/* Welcome Section */}
          <section className="welcome-section">
            <h2 className="welcome-title">
              집중력 향상을 위한<br />
              뽀모도로 타이머
            </h2>
            <p className="welcome-subtitle">
              25분 집중, 5분 휴식의 과학적 방법으로 생산성을 극대화하세요.<br />
              지금 바로 시작하여 효율적인 시간 관리를 경험해보세요.
            </p>
          </section>

          {/* Timer Section */}
          <section className="timer-section">
            <PomodoroTimer />
          </section>

          {/* Stats Section */}
          <section className="stats-section">
            <h3 className="section-title">진행 상황</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">{completedSessions}</div>
                <div className="stat-label">완료된 세션</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-number">{currentSession}/4</div>
                <div className="stat-label">현재 세션</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-number" style={{ color: getPhaseColor(currentPhase) }}>
                  {getPhaseIcon(currentPhase)}
                </div>
                <div className="stat-label">
                  {currentPhase === 'work' ? '집중 시간' : 
                   currentPhase === 'shortBreak' ? '짧은 휴식' : '긴 휴식'}
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-number">
                  {Math.floor((completedSessions / 4) * 100)}%
                </div>
                <div className="stat-label">일일 목표</div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-links">
              <a href="#about">소개</a>
              <a href="#help">도움말</a>
              <a href="#privacy">개인정보처리방침</a>
            </div>
            <div className="footer-copyright">
              © 2024 Pomodoro Pro. 모든 권리 보유.
            </div>
          </div>
        </footer>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <TimerSettings 
          onClose={() => setShowSettings(false)} 
        />
      )}
    </div>
  );
};
