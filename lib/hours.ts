import siteConfig from '@/content/site.json';

export interface HoursStatus {
  isOpen: boolean;
  statusText: string;
  statusTextUrdu: string;
}

export function getHoursStatus(): HoursStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: siteConfig.hours.timezone || 'Asia/Karachi',
      weekday: 'long',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });

    const parts = formatter.formatToParts(new Date());
    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10);
    const minute = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10);
    const currentTimeInMinutes = hour * 60 + minute;

    const toMinutes = (hhmm: string) => {
      const [hh, mm] = hhmm.split(':').map(Number);
      return hh * 60 + (mm || 0);
    };
    const openTimeInMinutes = toMinutes(siteConfig.hours.open || '11:00');
    const closeTimeInMinutes = toMinutes(siteConfig.hours.close || '20:00');

    const isSunday = weekday === 'Sunday';

    if (isSunday) {
      return {
        isOpen: false,
        statusText: 'Closed today (Sunday) · Opens Monday at 11:00 AM',
        statusTextUrdu: 'آج اتوار کو بند ہے · پیر صبح 11:00 بجے کھلے گا',
      };
    }

    if (currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes < closeTimeInMinutes) {
      return {
        isOpen: true,
        statusText: 'Open now · Until 8:00 PM',
        statusTextUrdu: 'اس وقت کھلا ہے · رات 8:00 بجے تک',
      };
    }
    if (currentTimeInMinutes < openTimeInMinutes) {
      return {
        isOpen: false,
        statusText: 'Closed now · Opens today at 11:00 AM',
        statusTextUrdu: 'اس وقت بند ہے · آج صبح 11:00 بجے کھلے گا',
      };
    }
    // After closing time: Saturday evening reopens on Monday.
    const isSaturday = weekday === 'Saturday';
    return {
      isOpen: false,
      statusText: isSaturday ? 'Closed now · Opens Monday at 11:00 AM' : 'Closed now · Opens tomorrow at 11:00 AM',
      statusTextUrdu: isSaturday ? 'اس وقت بند ہے · پیر صبح 11:00 بجے کھلے گا' : 'اس وقت بند ہے · کل صبح 11:00 بجے کھلے گا',
    };
  } catch {
    return {
      isOpen: true,
      statusText: 'Open Mon–Sat, 11:00 AM – 8:00 PM',
      statusTextUrdu: 'پیر تا ہفتہ صبح 11:00 سے رات 8:00 بجے تک کھلا ہے',
    };
  }
}
