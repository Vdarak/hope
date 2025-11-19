'use client';

import { ResidentProfile } from '@/types';
import { User, Home, Calendar } from 'lucide-react';

interface IdentityCardProps {
  resident: ResidentProfile;
}

export default function IdentityCard({ resident }: IdentityCardProps) {
  const age = resident.personalInfo.age;
  const birthYear = new Date(resident.personalInfo.dateOfBirth).getFullYear();

  return (
    <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-lg p-8 border-2 border-[#218D8D] dark:border-[#32B8C6]">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#218D8D] to-[#32B8C6] flex items-center justify-center">
          <User className="w-20 h-20 text-white" />
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-4">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              You are {resident.personalInfo.name}
            </h2>
            <p className="text-2xl text-gray-600 dark:text-gray-400">
              (Your friends call you {resident.personalInfo.preferredName})
            </p>
          </div>
          
          <div className="flex flex-wrap gap-6 justify-center md:justify-start text-lg">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#218D8D]" />
              <span className="text-gray-700 dark:text-gray-300">
                Born March 15, 1943 • Age {age}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-[#218D8D]" />
              <span className="text-gray-700 dark:text-gray-300">
                You live at Belleview Heights in Aurora, Colorado
              </span>
            </div>
          </div>
          
          <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-xl p-4 inline-block">
            <p className="text-xl font-semibold text-[#218D8D] dark:text-[#32B8C6]">
              Your room is {resident.personalInfo.roomNumber}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
