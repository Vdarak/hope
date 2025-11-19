'use client';

import { edgarProfile } from '@/lib/data/edgar';
import Link from 'next/link';
import { ArrowLeft, Briefcase, Home as HomeIcon, Heart, Music, Plane } from 'lucide-react';

export default function MemoriesPage() {
  const { lifeStory } = edgarProfile;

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
          Your Life Story
        </h1>

        {/* Childhood */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <HomeIcon className="w-8 h-8 text-[#218D8D]" />
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              Growing Up
            </h2>
          </div>
          
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
            <strong>Born in:</strong> {lifeStory.childhood.birthplace} • <strong>Era:</strong> {lifeStory.childhood.era}
          </p>

          <div className="space-y-6">
            {lifeStory.childhood.memories.map((memory, index) => (
              <div key={index} className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {memory.title}
                </h3>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
                  {memory.description}
                </p>
                <p className="text-md text-[#218D8D] dark:text-[#32B8C6]">
                  From the {memory.decade}
                </p>
                {memory.significance && (
                  <p className="text-lg text-orange-600 dark:text-orange-400 mt-2 italic">
                    {memory.significance}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Career */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <Briefcase className="w-8 h-8 text-[#218D8D]" />
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              Your Career at Boeing
            </h2>
          </div>
          
          <div className="mb-6">
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
              <strong>Position:</strong> {lifeStory.career.occupation}
            </p>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
              <strong>Company:</strong> {lifeStory.career.company}
            </p>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
              <strong>Years:</strong> {lifeStory.career.years}
            </p>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-4">
              <strong>Location:</strong> {lifeStory.career.location}
            </p>
          </div>

          <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6 mb-6">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Your Achievements
            </h3>
            <ul className="space-y-2">
              {lifeStory.career.achievements.map((achievement, index) => (
                <li key={index} className="text-lg text-gray-700 dark:text-gray-300 flex items-start gap-2">
                  <span className="text-[#218D8D] text-2xl">✓</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>

          {lifeStory.career.memories.map((memory, index) => (
            <div key={index} className="bg-[#E6F7F7] dark:bg-[#1A2929] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {memory.title}
              </h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
                {memory.description}
              </p>
              {memory.emotional && (
                <p className="text-lg text-[#218D8D] dark:text-[#32B8C6] italic">
                  {memory.emotional}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Favorites */}
        <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <Heart className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">
              Things You Love
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Music */}
            <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Music className="w-6 h-6 text-[#218D8D]" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Favorite Music
                </h3>
              </div>
              <ul className="space-y-2">
                {lifeStory.favorites.music.map((item, index) => (
                  <li key={index} className="text-lg text-gray-700 dark:text-gray-300">
                    <strong>{item.artist}</strong> - "{item.song}" ({item.era})
                  </li>
                ))}
              </ul>
            </div>

            {/* Foods */}
            <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Favorite Foods
              </h3>
              <ul className="space-y-2">
                {lifeStory.favorites.foods.map((food, index) => (
                  <li key={index} className="text-lg text-gray-700 dark:text-gray-300">
                    • {food}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hobbies */}
            <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Hobbies
              </h3>
              <ul className="space-y-2">
                {lifeStory.favorites.hobbies.map((hobby, index) => (
                  <li key={index} className="text-lg text-gray-700 dark:text-gray-300">
                    • {hobby}
                  </li>
                ))}
              </ul>
            </div>

            {/* Sports */}
            <div className="bg-[#F0F9F9] dark:bg-[#1F3333] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Favorite Team
              </h3>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-2">
                <strong>{lifeStory.favorites.sports.team}</strong>
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Favorite player: {lifeStory.favorites.sports.favoritePlayer}
              </p>
            </div>
          </div>

          {/* Places */}
          <div className="mt-6 bg-[#E6F7F7] dark:bg-[#1A2929] rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Plane className="w-6 h-6 text-[#218D8D]" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Special Places
              </h3>
            </div>
            <div className="space-y-3">
              {lifeStory.favorites.places.map((place, index) => (
                <div key={index}>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">
                    {place.name}
                  </p>
                  <p className="text-lg text-gray-700 dark:text-gray-300">
                    {place.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
