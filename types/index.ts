// Resident and Memory Care Types

export interface ResidentProfile {
  id: string;
  personalInfo: PersonalInfo;
  location: Location;
  lifeStory: LifeStory;
  dailySchedule: Record<string, string>;
  weeklyActivities: Record<string, string[]>;
  cognitiveProfile: CognitiveProfile;
  spacedRetrievalTraining: SpacedRetrievalTraining;
  recentEngagement: RecentEngagement;
  healthInfo: HealthInfo;
}

export interface PersonalInfo {
  name: string;
  preferredName: string;
  dateOfBirth: string;
  age: number;
  photo: string;
  admissionDate: string;
  roomNumber: string;
  diagnosis: string;
}

export interface Location {
  facility: string;
  city: string;
  state: string;
  address: string;
}

export interface Memory {
  title: string;
  description: string;
  photos: string[];
  decade: string;
  significance?: string;
  emotional?: string;
}

export interface LifeStory {
  childhood: {
    era: string;
    birthplace: string;
    memories: Memory[];
  };
  career: {
    occupation: string;
    company: string;
    years: string;
    location: string;
    achievements: string[];
    memories: Memory[];
  };
  family: {
    spouse: {
      name: string;
      maidenName: string;
      status: string;
      marriageDate: string;
      marriageYears: number;
      photo: string;
      memories: string;
    };
    children: FamilyMember[];
    grandchildren: Grandchild[];
  };
  favorites: {
    music: MusicFavorite[];
    foods: string[];
    hobbies: string[];
    sports: {
      team: string;
      favoritePlayer: string;
    };
    places: Place[];
  };
}

export interface FamilyMember {
  name: string;
  relationship: string;
  age: number;
  occupation: string;
  location: string;
  photo: string;
  visitSchedule: string;
  grandchildren?: string[];
}

export interface Grandchild {
  name: string;
  age: number;
  parent: string;
  photo: string;
}

export interface MusicFavorite {
  artist: string;
  era: string;
  song: string;
}

export interface Place {
  name: string;
  description: string;
}

export interface CognitiveProfile {
  stage: string;
  strengths: string[];
  challenges: string[];
  behavioralNotes: string[];
}

export interface SpacedRetrievalTraining {
  currentGoals: SRTGoal[];
}

export interface SRTGoal {
  id: string;
  question: string;
  correctAnswer: string;
  category: string;
  startDate: string;
  currentInterval: number;
  successRate: number;
  lastPracticed: string;
}

export interface RecentEngagement {
  lastWeek: EngagementActivity[];
}

export interface EngagementActivity {
  date: string;
  activity: string;
  duration: number;
  mood: string;
  engagement: number;
}

export interface HealthInfo {
  medications: string[];
  allergies: string[];
  mobilityAids: string[];
  dietaryRestrictions: string[];
  sleepPattern: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: string;
}

export interface VoiceState {
  isListening: boolean;
  isProcessing: boolean;
  isSpeaking: boolean;
  transcript: string;
}
