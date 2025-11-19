'use client';

import { useState } from 'react';
import StaffLayout from '@/components/staff/StaffLayout';
import { edgarProfile } from '@/lib/data/edgar';
import { calculateAverageEngagement, getMoodEmoji, formatShortDate } from '@/lib/utils';
import { 
  ArrowLeft, 
  Clock, 
  Activity, 
  Heart, 
  Pill,
  TrendingUp,
  Calendar,
  MessageSquare
} from 'lucide-react';
import Link from 'next/link';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ResidentDetailPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'srt' | 'activities' | 'notes'>('overview');
  const resident = edgarProfile;
  
  const avgEngagement = calculateAverageEngagement(resident.recentEngagement.lastWeek);

  // Transform engagement data for charts
  const engagementData = resident.recentEngagement.lastWeek.map(item => ({
    date: formatShortDate(new Date(item.date)),
    engagement: item.engagement,
    duration: item.duration,
  }));

  return (
    <StaffLayout>
      <div className="p-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/staff/dashboard"
            className="inline-flex items-center gap-2 text-[#218D8D] dark:text-[#32B8C6] mb-4 hover:underline"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>

          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#218D8D] to-[#32B8C6] flex items-center justify-center text-white text-4xl font-bold">
              {resident.personalInfo.preferredName[0]}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                {resident.personalInfo.name}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Room {resident.personalInfo.roomNumber} • {resident.personalInfo.diagnosis}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
          {(['overview', 'srt', 'activities', 'notes'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-6 py-3 text-lg font-medium capitalize transition-colors
                ${activeTab === tab
                  ? 'border-b-2 border-[#218D8D] text-[#218D8D] dark:text-[#32B8C6]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }
              `}
            >
              {tab === 'srt' ? 'SRT Progress' : tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Today's Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <SummaryCard
                title="Time Engaged"
                value="2h 15m"
                icon={Clock}
                color="blue"
              />
              <SummaryCard
                title="Activities"
                value="4"
                subtitle="completed"
                icon={Activity}
                color="green"
              />
              <SummaryCard
                title="Conversations"
                value="7"
                icon={MessageSquare}
                color="purple"
              />
              <SummaryCard
                title="Avg Mood"
                value="😊 Calm"
                icon={Heart}
                color="orange"
              />
            </div>

            {/* Weekly Engagement Chart */}
            <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Weekly Engagement
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="#218D8D" 
                    fill="#218D8D" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Activities */}
            <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Recent Activities
              </h3>
              <div className="space-y-3">
                {resident.recentEngagement.lastWeek.slice(0, 5).map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{getMoodEmoji(activity.mood)}</span>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {activity.activity}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {new Date(activity.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric' 
                          })} • {activity.duration} minutes
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[#218D8D] dark:text-[#32B8C6]">
                        {activity.engagement}/10
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        engagement
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vital Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Pill className="w-6 h-6 text-[#218D8D]" />
                  Health Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Medications</p>
                    <ul className="space-y-1">
                      {resident.healthInfo.medications.map((med, index) => (
                        <li key={index} className="text-gray-900 dark:text-white">
                          • {med}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Allergies</p>
                    <p className="text-gray-900 dark:text-white">
                      {resident.healthInfo.allergies.join(', ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Dietary Restrictions</p>
                    <p className="text-gray-900 dark:text-white">
                      {resident.healthInfo.dietaryRestrictions.join(', ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Calendar className="w-6 h-6 text-[#218D8D]" />
                  Family Visits
                </h3>
                <div className="space-y-3">
                  {resident.lifeStory.family.children.map((child, index) => (
                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {child.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {child.visitSchedule}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SRT Progress Tab */}
        {activeTab === 'srt' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Spaced Retrieval Training Goals
              </h3>
              
              <div className="space-y-4">
                {resident.spacedRetrievalTraining.currentGoals.map((goal) => (
                  <div key={goal.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <p className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {goal.question}
                        </p>
                        <p className="text-lg text-[#218D8D] dark:text-[#32B8C6]">
                          Answer: {goal.correctAnswer}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-[#218D8D] dark:text-[#32B8C6]">
                          {Math.round(goal.successRate * 100)}%
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          success rate
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Category</p>
                        <p className="text-gray-900 dark:text-white font-medium capitalize">
                          {goal.category.replace('-', ' ')}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Current Interval</p>
                        <p className="text-gray-900 dark:text-white font-medium">
                          {Math.floor(goal.currentInterval / 60)} minutes
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Last Practiced</p>
                        <p className="text-gray-900 dark:text-white font-medium">
                          {new Date(goal.lastPracticed).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-[#218D8D] to-[#32B8C6] h-3 rounded-full transition-all"
                          style={{ width: `${goal.successRate * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Activity History
            </h3>
            
            <div className="mb-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="duration" fill="#218D8D" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Activity
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Duration
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Engagement
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                    Mood
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {resident.recentEngagement.lastWeek.map((activity, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-4 py-3 text-gray-900 dark:text-white">
                      {new Date(activity.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-gray-900 dark:text-white">
                      {activity.activity}
                    </td>
                    <td className="px-4 py-3 text-gray-900 dark:text-white">
                      {activity.duration} min
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-[#218D8D] dark:text-[#32B8C6]">
                        {activity.engagement}/10
                      </span>
                    </td>
                    <td className="px-4 py-3 capitalize">
                      <span className="text-xl mr-2">{getMoodEmoji(activity.mood)}</span>
                      <span className="text-gray-900 dark:text-white">{activity.mood}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Notes Tab */}
        {activeTab === 'notes' && (
          <div className="bg-white dark:bg-[#262828] rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Care Notes
              </h3>
              <button className="bg-[#218D8D] text-white px-6 py-3 rounded-lg hover:bg-[#1a7070] transition-colors">
                Add Note
              </button>
            </div>

            <div className="space-y-4">
              {resident.cognitiveProfile.behavioralNotes.map((note, index) => (
                <div key={index} className="border-l-4 border-[#218D8D] bg-gray-50 dark:bg-gray-800 p-4 rounded-r-lg">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Behavioral Observation
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-500">
                      {new Date().toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-900 dark:text-white">
                    {note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </StaffLayout>
  );
}

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  color: 'blue' | 'green' | 'purple' | 'orange';
}

function SummaryCard({ title, value, subtitle, icon: Icon, color }: SummaryCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <div className="bg-white dark:bg-[#262828] rounded-xl shadow p-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
