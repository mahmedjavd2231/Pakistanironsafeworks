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

    const [openH, openM] = (siteConfig.hours.open || '11:00').split(':').map(Number);
    const openTimeInMinutes = openH * 60 + (openM || 0);

    const isSunday = weekday === 'Sunday';

    if (isSunday) {
      return {
        isOpen: false,
        statusText: 'Closed today (Sunday) · Opens Monday at 11:00 AM',
        statusTextUrdu: 'آج اتوار کو بند ہے · پیر صبح 11:00 بجے کھلے گا',
      };
    }

    // Default assume open from 11 AM if current time >= open time
    if (currentTimeInMinutes >= openTimeInMinutes) {
      return {
        isOpen: true,
        statusText: 'Open now · Mon–Sat from 11:00 AM',
        statusTextUrdu: 'اس وقت کھلا ہے · پیر تا ہفتہ صبح 11:00 بجے سے',
      };
    } else {
      return {
        isOpen: false,
        statusText: 'Closed now · Opens today at 11:00 AM',
        statusTextUrdu: 'اس وقت بند ہے · آج صبح 11:00 بجے کھلے گا',
      };
    }
  } catch {
    return {
      isOpen: true,
      statusText: 'Open Mon–Sat from 11:00 AM',
      statusTextUrdu: 'پیر تا ہفتہ صبح 11:00 بجے سے کھلا ہے',
    };
  }
}
