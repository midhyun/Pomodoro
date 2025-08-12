import React, { useState, useEffect } from 'react';
import { useTimerStore } from '../store/timerStore';
import { Timer, Clock, Bell, Settings as SettingsIcon, X } from 'lucide-react';
import './TimerSettings.scss';

interface TimerSettingsProps {
  onClose: () => void;
}

export const TimerSettings: React.FC<TimerSettingsProps> = ({ onClose }) => {
  const { settings, updateSettings } = useTimerStore();
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  useEffect(() => {
    const changed = JSON.stringify(localSettings) !== JSON.stringify(settings);
    setHasChanges(changed);
  }, [localSettings, settings]);

  const handleInputChange = (key: keyof typeof settings, value: any) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    updateSettings(localSettings);
    onClose();
  };

  const handleReset = () => {
    setLocalSettings(settings);
  };

  const handleClose = () => {
    if (hasChanges) {
      if (window.confirm('저장되지 않은 변경사항이 있습니다. 정말로 닫으시겠습니까?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleClose();
    }
  };

  return (
    <div className="timer-settings" onClick={handleClose} onKeyDown={handleKeyDown}>
      <div className="settings-modal" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title">
            <div className="title-icon">
              <SettingsIcon size={20} />
            </div>
            타이머 설정
          </div>
          <button className="close-btn" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="modal-content">
          {/* Timer Settings */}
          <div className="settings-section">
            <div className="section-title">
              <Clock size={20} className="section-icon" />
              타이머 시간 설정
            </div>
            <div className="section-description">
              작업 시간과 휴식 시간을 원하는 대로 조정하세요.
            </div>
            <div className="settings-grid">
              <div className="setting-item">
                <label className="setting-label">작업 시간 (분)</label>
                <input
                  type="number"
                  className="setting-input"
                  value={localSettings.workTime}
                  onChange={(e) => handleInputChange('workTime', parseInt(e.target.value) || 25)}
                  min="1"
                  max="120"
                  placeholder="25"
                />
              </div>
              
              <div className="setting-item">
                <label className="setting-label">짧은 휴식 (분)</label>
                <input
                  type="number"
                  className="setting-input"
                  value={localSettings.shortBreakTime}
                  onChange={(e) => handleInputChange('shortBreakTime', parseInt(e.target.value) || 5)}
                  min="1"
                  max="60"
                  placeholder="5"
                />
              </div>
              
              <div className="setting-item">
                <label className="setting-label">긴 휴식 (분)</label>
                <input
                  type="number"
                  className="setting-input"
                  value={localSettings.longBreakTime}
                  onChange={(e) => handleInputChange('longBreakTime', parseInt(e.target.value) || 15)}
                  min="1"
                  max="120"
                  placeholder="15"
                />
              </div>
              
              <div className="setting-item">
                <label className="setting-label">긴 휴식 전 세션 수</label>
                <input
                  type="number"
                  className="setting-input"
                  value={localSettings.sessionsBeforeLongBreak}
                  onChange={(e) => handleInputChange('sessionsBeforeLongBreak', parseInt(e.target.value) || 4)}
                  min="1"
                  max="10"
                  placeholder="4"
                />
              </div>
            </div>
          </div>

          {/* Auto-start Settings */}
          <div className="settings-section">
            <div className="section-title">
              <Timer size={20} className="section-icon" />
              자동 시작 설정
            </div>
            <div className="section-description">
              타이머가 자동으로 시작되도록 설정할 수 있습니다.
            </div>
            <div className="settings-grid">
              <div className="setting-item">
                <label className="setting-label">휴식 후 자동 시작</label>
                <div className="setting-toggle">
                  <input
                    type="checkbox"
                    className="toggle-input"
                    checked={localSettings.autoStartBreaks}
                    onChange={(e) => handleInputChange('autoStartBreaks', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </div>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">휴식 후 작업 자동 시작</label>
                <div className="setting-toggle">
                  <input
                    type="checkbox"
                    className="toggle-input"
                    checked={localSettings.autoStartPomodoros}
                    onChange={(e) => handleInputChange('autoStartPomodoros', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="settings-section">
            <div className="section-title">
              <Bell size={20} className="section-icon" />
              알림 설정
            </div>
            <div className="section-description">
              타이머 완료 시 알림을 받을 수 있습니다.
            </div>
            <div className="settings-grid">
              <div className="setting-item">
                <label className="setting-label">알림음</label>
                <select
                  className="setting-select"
                  value={localSettings.notificationSound}
                  onChange={(e) => handleInputChange('notificationSound', e.target.value)}
                >
                  <option value="default">기본 알림음</option>
                  <option value="gentle">부드러운 알림음</option>
                  <option value="energetic">활기찬 알림음</option>
                  <option value="nature">자연의 소리</option>
                  <option value="none">알림음 없음</option>
                </select>
              </div>
              
              <div className="setting-item">
                <label className="setting-label">알림음 볼륨</label>
                <input
                  type="range"
                  className="setting-range"
                  min="0"
                  max="100"
                  value={localSettings.notificationVolume}
                  onChange={(e) => handleInputChange('notificationVolume', parseInt(e.target.value))}
                />
                <div className="range-value">{localSettings.notificationVolume}%</div>
              </div>
            </div>
          </div>

          {/* Advanced Settings */}
          <div className="settings-section">
            <div className="section-title">
              <SettingsIcon size={20} className="section-icon" />
              고급 설정
            </div>
            <div className="section-description">
              추가적인 타이머 기능을 설정할 수 있습니다.
            </div>
            <div className="settings-grid full-width-setting">
              <div className="setting-item">
                <label className="setting-label">타이머 완료 시 자동으로 다음 단계로</label>
                <div className="setting-toggle">
                  <input
                    type="checkbox"
                    className="toggle-input"
                    checked={localSettings.autoStartBreaks}
                    onChange={(e) => handleInputChange('autoStartBreaks', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <button className="btn secondary" onClick={handleReset} disabled={!hasChanges}>
            초기화
          </button>
          <button className="btn primary" onClick={handleSave} disabled={!hasChanges}>
            저장
          </button>
        </div>
      </div>
    </div>
  );
};
