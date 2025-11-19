'use client';

import { formatTime, formatDate } from '@/lib/utils';
import { Cloud, MapPin } from 'lucide-react';

interface HeaderProps {
  currentTime: Date;
}

export default function Header({ currentTime }: HeaderProps) {
  return (
    <header className="bg-white dark:bg-[#262828] shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-semibold text-[#218D8D] dark:text-[#32B8C6]">
              {formatTime(currentTime)}
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 mt-1">
              {formatDate(currentTime)}
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Cloud className="w-6 h-6" />
              <div>
                <p className="text-lg font-medium">72°F</p>
                <p className="text-sm">Partly Cloudy</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <MapPin className="w-6 h-6" />
              <div>
                <p className="text-lg font-medium">Belleview Heights</p>
                <p className="text-sm">Aurora, Colorado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
