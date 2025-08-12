/**
 * 브라우저 알림 권한 요청
 */
export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (!('Notification' in window)) {
    console.warn('이 브라우저는 알림을 지원하지 않습니다.');
    return 'denied';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission === 'denied') {
    return 'denied';
  }

  const permission = await Notification.requestPermission();
  return permission;
};

/**
 * 브라우저 알림 표시
 */
export const showNotification = (
  title: string,
  options: NotificationOptions = {}
): void => {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  const defaultOptions: NotificationOptions = {
    icon: '/favicon.ico',
    badge: '/favicon.ico',
    requireInteraction: true,
    ...options,
  };

  new Notification(title, defaultOptions);
};

/**
 * 오디오 재생
 */
export const playNotificationSound = (audioSrc: string, volume: number = 0.5): void => {
  try {
    const audio = new Audio(audioSrc);
    audio.volume = volume;
    audio.play().catch((error) => {
      console.warn('알림음 재생 실패:', error);
    });
  } catch (error) {
    console.warn('오디오 생성 실패:', error);
  }
};

/**
 * 타이머 완료 알림
 */
export const showTimerCompleteNotification = (
  phase: 'work' | 'shortBreak' | 'longBreak',
  settings: { browserNotifications: boolean; soundNotifications: boolean; notificationSound: string; notificationVolume: number }
): void => {
  const phaseNames = {
    work: '작업 시간',
    shortBreak: '짧은 휴식',
    longBreak: '긴 휴식'
  };

  const title = `${phaseNames[phase]} 완료!`;
  const message = phase === 'work' ? '휴식 시간입니다!' : '다음 작업을 시작하세요!';

  if (settings.browserNotifications) {
    showNotification(title, { body: message });
  }

  if (settings.soundNotifications) {
    playNotificationSound(settings.notificationSound, settings.notificationVolume);
  }
};
