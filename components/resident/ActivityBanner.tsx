'use client';

import { Clock, Bell } from 'lucide-react';

interface ActivityBannerProps {
  time: string;
  activity: string;
  minutesUntil: number;
}

export default function ActivityBanner({ time, activity, minutesUntil }: ActivityBannerProps) {
  const isComingSoon = minutesUntil <= 30;

  return (
    <div className={`
      rounded-2xl p-6 flex items-center gap-4
      ${isComingSoon 
        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white' 
        : 'bg-gradient-to-r from-[#218D8D] to-[#32B8C6] text-white'
      }
      shadow-lg
    `}>
      <div className="flex-shrink-0">
        {isComingSoon ? (
          <Bell className="w-12 h-12 animate-pulse" />
        ) : (
          <Clock className="w-12 h-12" />
        )}
      </div>
      
      <div className="flex-1">
        <p className="text-lg font-medium mb-1">
          {isComingSoon ? 'Coming up soon:' : 'Next activity:'}
        </p>
        <p className="text-2xl font-bold">
          {activity}
        </p>
      </div>

      <div className="text-right">
        <p className="text-3xl font-bold">{time}</p>
        {isComingSoon && (
          <p className="text-lg mt-1">
            in {minutesUntil} minute{minutesUntil !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </div>
  );
}
