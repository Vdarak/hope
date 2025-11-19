'use client';

import StaffLayout from '@/components/staff/StaffLayout';
import { edgarProfile } from '@/lib/data/edgar';
import { calculateAverageEngagement, getMoodEmoji } from '@/lib/utils';
import { Users, TrendingUp, Target, Award } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const avgEngagement = calculateAverageEngagement(edgarProfile.recentEngagement.lastWeek);
  const totalResidents = 42;
  const activeToday = 38;
  const srtSuccessRate = 74;

  // Mock resident list - in production this would come from a database
  const residents = [
    {
      ...edgarProfile,
      lastActive: '5 minutes ago',
      todayEngagement: 8.2,
      currentMood: 'calm',
    },
  ];

  return (
    <StaffLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Welcome back! Here's what's happening today.
          </p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Residents"
            value={totalResidents}
            icon={Users}
            color="blue"
          />
          <StatCard
            title="Active Today"
            value={activeToday}
            subtitle={`${Math.round((activeToday / totalResidents) * 100)}% of residents`}
            icon={TrendingUp}
            color="green"
          />
          <StatCard
            title="Avg Engagement"
            value={`${avgEngagement}/10`}
            icon={Award}
            color="purple"
          />
          <StatCard
            title="SRT Success Rate"
            value={`${srtSuccessRate}%`}
            icon={Target}
            color="orange"
          />
        </div>

        {/* Resident List */}
        <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Residents
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Resident
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Room
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Last Active
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Today's Engagement
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Mood
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {residents.map((resident) => (
                  <tr key={resident.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#218D8D] to-[#32B8C6] flex items-center justify-center text-white font-bold">
                          {resident.personalInfo.preferredName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {resident.personalInfo.name}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            ({resident.personalInfo.preferredName})
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 dark:text-white">
                      {resident.personalInfo.roomNumber}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                      {resident.lastActive}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {resident.todayEngagement}/10
                        </span>
                        <span className="text-sm text-green-600 dark:text-green-400">
                          Above average
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getMoodEmoji(resident.currentMood)}</span>
                        <span className="text-gray-700 dark:text-gray-300 capitalize">
                          {resident.currentMood} & Engaged
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/staff/residents/${resident.id}`}
                        className="text-[#218D8D] dark:text-[#32B8C6] hover:underline font-medium"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </StaffLayout>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'blue' | 'green' | 'purple' | 'orange';
}

function StatCard({ title, value, subtitle, icon: Icon, color }: StatCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-600 dark:text-gray-400 font-medium">{title}</p>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
        {value}
      </p>
      {subtitle && (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
