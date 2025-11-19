import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
}

export function getNextActivity(schedule: Record<string, string>): { time: string; activity: string } | null {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const entries = Object.entries(schedule).map(([time, activity]) => {
    const [hours, minutes] = time.split(':');
    const timeInMinutes = parseInt(hours) * 60 + parseInt(minutes.split(' ')[0]);
    return { time, activity, timeInMinutes };
  });

  const nextActivities = entries.filter(e => e.timeInMinutes > currentTime);
  
  if (nextActivities.length > 0) {
    return { time: nextActivities[0].time, activity: nextActivities[0].activity };
  }
  
  // Return first activity of the next day
  return entries.length > 0 ? { time: entries[0].time, activity: entries[0].activity } : null;
}

export function getMinutesUntilActivity(activityTime: string): number {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const [hours, minutes] = activityTime.split(':');
  const activityTimeInMinutes = parseInt(hours) * 60 + parseInt(minutes.split(' ')[0]);
  
  if (activityTimeInMinutes > currentTime) {
    return activityTimeInMinutes - currentTime;
  }
  
  // Activity is tomorrow
  return (24 * 60 - currentTime) + activityTimeInMinutes;
}

export function getMoodEmoji(mood: string): string {
  const moodMap: Record<string, string> = {
    happy: '😊',
    joyful: '😄',
    calm: '😌',
    focused: '🧐',
    engaged: '😊',
    energetic: '⚡',
    relaxed: '😌',
    confused: '😕',
    anxious: '😟',
    agitated: '😠'
  };
  
  return moodMap[mood.toLowerCase()] || '😊';
}

export function calculateAverageEngagement(activities: { engagement: number }[]): number {
  if (activities.length === 0) return 0;
  const sum = activities.reduce((acc, a) => acc + a.engagement, 0);
  return Math.round((sum / activities.length) * 10) / 10;
}
