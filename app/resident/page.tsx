'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { edgarProfile } from '@/lib/data/edgar';
import { formatTime, formatDate, getNextActivity, getMinutesUntilActivity } from '@/lib/utils';
import IdentityCard from '@/components/resident/IdentityCard';
import Header from '@/components/resident/Header';
import QuickAccessTiles from '@/components/resident/QuickAccessTiles';
import ActivityBanner from '@/components/resident/ActivityBanner';

const VoiceInterface = dynamic(() => import('@/components/resident/VoiceInterface'), {
  ssr: false,
  loading: () => <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 text-center">
    <p className="text-2xl">Loading voice interface...</p>
  </div>
});

export default function ResidentPage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextActivity, setNextActivity] = useState<{ time: string; activity: string } | null>(null);

  useEffect(() => {
    // Set initial next activity on client-side only
    setNextActivity(getNextActivity(edgarProfile.dailySchedule));
    
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      setNextActivity(getNextActivity(edgarProfile.dailySchedule));
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FCFCF9] dark:bg-[#1F2121]">
      <Header currentTime={currentTime} />
      
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <IdentityCard resident={edgarProfile} />
        
        <VoiceInterface residentId={edgarProfile.id} />
        
        <QuickAccessTiles />
        
        {nextActivity && (
          <ActivityBanner 
            time={nextActivity.time}
            activity={nextActivity.activity}
            minutesUntil={getMinutesUntilActivity(nextActivity.time)}
          />
        )}
      </main>
    </div>
  );
}
