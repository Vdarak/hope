'use client';

import Link from 'next/link';
import { Users, Book, Calendar, Gamepad2 } from 'lucide-react';

export default function QuickAccessTiles() {
  const tiles = [
    {
      title: 'My Family',
      icon: Users,
      href: '/resident/family',
      description: 'See photos of your loved ones',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'My Story',
      icon: Book,
      href: '/resident/memories',
      description: 'Look through your memories',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: "Today's Schedule",
      icon: Calendar,
      href: '/resident/schedule',
      description: 'What you have planned today',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Memory Games',
      icon: Gamepad2,
      href: '/resident/games',
      description: 'Fun activities and puzzles',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {tiles.map((tile) => {
        const Icon = tile.icon;
        return (
          <Link
            key={tile.title}
            href={tile.href}
            className="group bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <div className="flex items-center gap-6">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${tile.color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-12 h-12 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                  {tile.title}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {tile.description}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
