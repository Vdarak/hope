'use client';

import { edgarProfile } from '@/lib/data/edgar';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar as CalendarIcon } from 'lucide-react';

export default function SchedulePage() {
  const { dailySchedule, weeklyActivities } = edgarProfile;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  const todayActivities = weeklyActivities[today as keyof typeof weeklyActivities] || [];

  return (
    <div className="min-h-screen bg-[#FCFCF9] dark:bg-[#1F2121] p-6">
      <div className="max-w-6xl mx-auto">
        <Link 
          href="/resident"
          className="inline-flex items-center gap-2 text-xl text-[#218D8D] dark:text-[#32B8C6] mb-6 hover:underline"
        >
          <ArrowLeft className="w-6 h-6" />
          Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
          Today's Schedule
        </h1>

        {/* Daily Schedule */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Clock className="w-8 h-8 text-[#218D8D]" />
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              Your Daily Routine
            </h2>
          </div>

          <div className="space-y-4">
            {Object.entries(dailySchedule).map(([time, activity]) => {
              const currentHour = new Date().getHours();
              const scheduleHour = parseInt(time.split(':')[0]);
              const isPast = scheduleHour < currentHour;
              const isCurrent = scheduleHour === currentHour;

              return (
                <div
                  key={time}
                  className={`
                    flex items-center gap-6 p-6 rounded-2xl
                    ${isCurrent 
                      ? 'bg-gradient-to-r from-[#218D8D] to-[#32B8C6] text-white shadow-lg' 
                      : isPast 
                        ? 'bg-gray-100 dark:bg-gray-800 opacity-60' 
                        : 'bg-[#F0F9F9] dark:bg-[#1F3333]'
                    }
                  `}
                >
                  <div className={`
                    text-2xl font-bold min-w-[140px]
                    ${isCurrent ? 'text-white' : 'text-[#218D8D] dark:text-[#32B8C6]'}
                  `}>
                    {time}
                  </div>
                  <div className={`
                    text-2xl
                    ${isCurrent ? 'text-white' : 'text-gray-900 dark:text-white'}
                  `}>
                    {activity}
                  </div>
                  {isCurrent && (
                    <div className="ml-auto bg-white text-[#218D8D] px-4 py-2 rounded-full text-lg font-semibold">
                      Now
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Today's Special Activities */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <CalendarIcon className="w-8 h-8 text-[#218D8D]" />
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              Today's Special Activities
            </h2>
          </div>

          {todayActivities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {todayActivities.map((activity, index) => (
                <div
                  key={index}
                  className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6"
                >
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {activity}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No special activities scheduled for today.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
