import { ResidentProfile } from "@/types";

export const edgarProfile: ResidentProfile = {
  id: "edgar-thompson-001",
  personalInfo: {
    name: "Edgar Thompson",
    preferredName: "Eddie",
    dateOfBirth: "1943-03-15",
    age: 82,
    photo: "/placeholder-edgar.jpg",
    admissionDate: "2024-06-01",
    roomNumber: "204B",
    diagnosis: "Moderate Alzheimer's Disease"
  },

  location: {
    facility: "Belleview Heights",
    city: "Aurora",
    state: "Colorado",
    address: "123 Memory Lane, Aurora, CO 80012"
  },

  lifeStory: {
    childhood: {
      era: "1940s-1950s",
      birthplace: "Kansas City, Missouri",
      memories: [
        {
          title: "Growing up in Kansas City",
          description: "Edgar grew up in a modest home in Kansas City during the post-war boom. His father worked at the railroads, and his mother was a homemaker.",
          photos: ["/placeholder-childhood-1.jpg"],
          decade: "1940s"
        },
        {
          title: "High School Football Star",
          description: "Edgar was the quarterback for Central High School's football team, leading them to a state championship in 1960.",
          photos: ["/placeholder-football.jpg"],
          decade: "1950s",
          significance: "Very proud of this achievement"
        }
      ]
    },

    career: {
      occupation: "Mechanical Engineer",
      company: "Boeing",
      years: "1965-2008",
      location: "Seattle, Washington",
      achievements: [
        "Worked on 747 aircraft design team",
        "Received Boeing Excellence Award 1985",
        "Mentored 50+ junior engineers",
        "Holds 3 patents in hydraulic systems"
      ],
      memories: [
        {
          title: "First Day at Boeing",
          description: "Edgar joined Boeing's engineering team in 1965, fresh out of college. He remembers being in awe of the massive aircraft hangar.",
          photos: ["/placeholder-boeing.jpg"],
          decade: "1960s",
          emotional: "Pride and excitement"
        }
      ]
    },

    family: {
      spouse: {
        name: "Dorothy Thompson",
        maidenName: "Dorothy Mitchell",
        status: "Deceased (2019)",
        marriageDate: "1966-06-12",
        marriageYears: 53,
        photo: "/placeholder-dorothy.jpg",
        memories: "Met at a church social in Kansas City. Married for 53 wonderful years."
      },
      children: [
        {
          name: "Michael Thompson",
          relationship: "Son",
          age: 56,
          occupation: "High School Principal",
          location: "Denver, Colorado",
          photo: "/placeholder-michael.jpg",
          visitSchedule: "Every Sunday afternoon",
          grandchildren: ["Emma (age 24)", "Lucas (age 21)"]
        },
        {
          name: "Jennifer Patterson",
          relationship: "Daughter",
          age: 53,
          occupation: "Nurse Practitioner",
          location: "Portland, Oregon",
          photo: "/placeholder-jennifer.jpg",
          visitSchedule: "Monthly, usually first weekend",
          grandchildren: ["Sophia (age 19)", "Noah (age 16)", "Olivia (age 14)"]
        }
      ],
      grandchildren: [
        { name: "Emma", age: 24, parent: "Michael", photo: "/placeholder-emma.jpg" },
        { name: "Lucas", age: 21, parent: "Michael", photo: "/placeholder-lucas.jpg" },
        { name: "Sophia", age: 19, parent: "Jennifer", photo: "/placeholder-sophia.jpg" },
        { name: "Noah", age: 16, parent: "Jennifer", photo: "/placeholder-noah.jpg" },
        { name: "Olivia", age: 14, parent: "Jennifer", photo: "/placeholder-olivia.jpg" }
      ]
    },

    favorites: {
      music: [
        { artist: "Frank Sinatra", era: "1950s", song: "My Way" },
        { artist: "Elvis Presley", era: "1950s-60s", song: "Can't Help Falling in Love" },
        { artist: "The Beatles", era: "1960s", song: "Hey Jude" }
      ],
      foods: ["Pot roast with carrots", "Dorothy's apple pie", "Chocolate ice cream", "Coffee (black, no sugar)"],
      hobbies: ["Building model airplanes", "Woodworking", "Watching football", "Playing chess"],
      sports: {
        team: "Kansas City Chiefs",
        favoritePlayer: "Len Dawson (historical)"
      },
      places: [
        { name: "Mount Rainier", description: "Family camping trips every summer" },
        { name: "Kansas City", description: "Hometown, birthplace" },
        { name: "Boeing Field", description: "Where he worked for 43 years" }
      ]
    }
  },

  dailySchedule: {
    "7:00 AM": "Wake up & morning routine",
    "8:00 AM": "Breakfast in dining room",
    "9:30 AM": "Morning exercise group (armchair yoga)",
    "10:30 AM": "Free time / Memory games",
    "12:00 PM": "Lunch",
    "1:00 PM": "Rest period",
    "2:00 PM": "Activity time (varies by day)",
    "3:00 PM": "Social hour / Music therapy",
    "5:00 PM": "Dinner",
    "6:30 PM": "Evening relaxation / TV time",
    "8:00 PM": "Evening routine & bedtime preparation"
  },

  weeklyActivities: {
    monday: ["Crafts Group", "Reminiscence Circle"],
    tuesday: ["Music Therapy", "Gardening Club"],
    wednesday: ["Bingo", "Documentary Viewing"],
    thursday: ["Exercise Class", "Woodworking Workshop"],
    friday: ["Movie Afternoon", "Ice Cream Social"],
    saturday: ["Church Service", "Family Visiting Hours"],
    sunday: ["Brunch", "Outdoor Walk (weather permitting)"]
  },

  cognitiveProfile: {
    stage: "Moderate Alzheimer's",
    strengths: [
      "Long-term memory (childhood, career) relatively intact",
      "Recognizes family members in photos",
      "Responds well to music from his era",
      "Can engage in simple conversations"
    ],
    challenges: [
      "Short-term memory severely impaired",
      "Often forgets current location",
      "Asks repetitive questions about family",
      "Sometimes confuses time periods",
      "Occasional sundowning (evening confusion)"
    ],
    behavioralNotes: [
      "Becomes anxious when can't find Dorothy (deceased wife)",
      "Calms down when shown family photos",
      "Enjoys talking about Boeing days",
      "Responds positively to validation therapy"
    ]
  },

  spacedRetrievalTraining: {
    currentGoals: [
      {
        id: "srt-001",
        question: "Where are you right now?",
        correctAnswer: "Belleview Heights in Aurora, Colorado",
        category: "orientation-place",
        startDate: "2024-11-01",
        currentInterval: 480,
        successRate: 0.72,
        lastPracticed: "2024-11-19T10:30:00Z"
      },
      {
        id: "srt-002",
        question: "What do you do before standing up from your chair?",
        correctAnswer: "Make sure my walker is close and stable",
        category: "safety",
        startDate: "2024-11-05",
        currentInterval: 240,
        successRate: 0.85,
        lastPracticed: "2024-11-19T09:15:00Z"
      },
      {
        id: "srt-003",
        question: "When does your son Michael visit?",
        correctAnswer: "Every Sunday afternoon",
        category: "orientation-person",
        startDate: "2024-11-10",
        currentInterval: 120,
        successRate: 0.68,
        lastPracticed: "2024-11-19T11:00:00Z"
      }
    ]
  },

  recentEngagement: {
    lastWeek: [
      { date: "2024-11-18", activity: "Music Therapy", duration: 35, mood: "happy", engagement: 9 },
      { date: "2024-11-18", activity: "Memory Games", duration: 20, mood: "focused", engagement: 7 },
      { date: "2024-11-17", activity: "Family Video Call", duration: 45, mood: "joyful", engagement: 10 },
      { date: "2024-11-17", activity: "Reality Orientation", duration: 15, mood: "calm", engagement: 6 },
      { date: "2024-11-16", activity: "Woodworking", duration: 40, mood: "engaged", engagement: 8 },
      { date: "2024-11-15", activity: "Exercise Class", duration: 25, mood: "energetic", engagement: 7 },
      { date: "2024-11-14", activity: "Movie Afternoon", duration: 60, mood: "relaxed", engagement: 5 }
    ]
  },

  healthInfo: {
    medications: [
      "Donepezil 10mg (morning)",
      "Memantine 10mg (twice daily)",
      "Vitamin E supplement"
    ],
    allergies: ["Penicillin"],
    mobilityAids: ["Walker"],
    dietaryRestrictions: ["Low sodium"],
    sleepPattern: "Generally good, occasional night waking"
  }
};
