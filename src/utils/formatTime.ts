/**
 * 초를 MM:SS 형식으로 변환
 */
export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

/**
 * 초를 분으로 변환
 */
export const secondsToMinutes = (seconds: number): number => {
  return Math.ceil(seconds / 60);
};

/**
 * 분을 초로 변환
 */
export const minutesToSeconds = (minutes: number): number => {
  return minutes * 60;
};

/**
 * 진행률 계산 (0-100)
 */
export const calculateProgress = (current: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((current / total) * 100);
};
