/**
 * Конфіг відео-кейсів для новорічного лендингу (формат Reels 9:16).
 *
 * Як додати нове відзняте відео:
 * 1. Поклади .mp4 файл у папку `public/videos/` (наприклад, `public/videos/ny-santa.mp4`).
 * 2. Заміни `videoSrc` на `"/videos/ny-santa.mp4"` (або додай новий об'єкт у масив).
 * 3. Опційно додай `poster` (прев'ю-картинку), інакше браузер візьме перший кадр `#t=0.2`.
 */

export interface HolidayVideoCase {
  id: string;
  recipientTag: string;
  title: string;
  quote: string;
  videoSrc: string;
  poster?: string;
  format: 'sound' | 'qr';
  formatLabel: string;
  durationLabel?: string;
}

export const HOLIDAY_VIDEO_CASES: HolidayVideoCase[] = [
  {
    id: 'ny-mama',
    recipientTag: 'Для мами',
    title: 'Сльози радості з перших секунд',
    quote: '«Почула своє імʼя в пісні — і розплакалась прямо за столом»',
    videoSrc: '/videos/mamo.mp4',
    format: 'sound',
    formatLabel: 'Звукова листівка • 899 грн',
    durationLabel: 'Реакція наживо',
  },
  {
    id: 'ny-couple',
    recipientTag: 'Коханій людині',
    title: 'Підсумки нашого року в пісні',
    quote: '«Сказав, що це краще за будь-який подарунок під ялинкою»',
    videoSrc: '/videos/14-lyst.mp4',
    format: 'sound',
    formatLabel: 'Звукова листівка • 899 грн',
    durationLabel: 'Живі емоції',
  },
  {
    id: 'ny-secret-santa',
    recipientTag: 'Таємний Санта / Колезі',
    title: 'Увесь офіс сміявся і переслуховував',
    quote: '«Пісня про наші пʼятничні дедлайни й каву — найкращий Санта»',
    videoSrc: '/videos/studio.mp4',
    format: 'sound',
    formatLabel: 'Звукова листівка • 899 грн',
    durationLabel: 'Ідея для офісу',
  },
  {
    id: 'ny-friend',
    recipientTag: 'Подрузі / Другу',
    title: 'Наші приколи за весь 2026 рік',
    quote: '«Одразу виклала в сторіз і змусила всіх слухати приспів»',
    videoSrc: '/videos/14.mp4',
    format: 'qr',
    formatLabel: 'QR-листівка • 249 грн',
    durationLabel: 'QR + веб-сторінка',
  },
  {
    id: 'ny-how-made',
    recipientTag: 'Процес за 3 хв',
    title: 'Як народжується твоя пісня',
    quote: '«Просто написала 3 спогади в чат — і за хвилину пісня готова»',
    videoSrc: '/videos/mama-case.mp4',
    format: 'sound',
    formatLabel: 'Студія Листосика',
    durationLabel: 'З телефона',
  },
];
