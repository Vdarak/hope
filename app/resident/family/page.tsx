'use client';

import { edgarProfile } from '@/lib/data/edgar';
import Link from 'next/link';
import { ArrowLeft, User, Heart } from 'lucide-react';

export default function FamilyPage() {
  const { family } = edgarProfile.lifeStory;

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
          Your Family
        </h1>

        {/* Spouse Section */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Heart className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              Your Wife
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center flex-shrink-0">
              <User className="w-24 h-24 text-white" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {family.spouse.name}
              </h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                (Maiden name: {family.spouse.maidenName})
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
                Married on {new Date(family.spouse.marriageDate).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                {family.spouse.marriageYears} wonderful years together
              </p>
              <p className="text-xl text-gray-800 dark:text-gray-200 italic">
                "{family.spouse.memories}"
              </p>
            </div>
          </div>
        </div>

        {/* Children Section */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
            Your Children
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {family.children.map((child) => (
              <div key={child.name} className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#218D8D] to-[#32B8C6] flex items-center justify-center">
                    <User className="w-16 h-16 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {child.name}
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                      Your {child.relationship}
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 text-lg text-gray-700 dark:text-gray-300">
                  <p><strong>Age:</strong> {child.age}</p>
                  <p><strong>Job:</strong> {child.occupation}</p>
                  <p><strong>Lives in:</strong> {child.location}</p>
                  <p className="text-[#218D8D] dark:text-[#32B8C6] font-semibold">
                    <strong>Visits:</strong> {child.visitSchedule}
                  </p>
                  {child.grandchildren && child.grandchildren.length > 0 && (
                    <p><strong>Their children:</strong> {child.grandchildren.join(', ')}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grandchildren Section */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
            Your Grandchildren
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {family.grandchildren.map((grandchild) => (
              <div key={grandchild.name} className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-400 flex items-center justify-center mx-auto mb-3">
                  <User className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {grandchild.name}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  Age {grandchild.age}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  ({grandchild.parent}'s child)
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
