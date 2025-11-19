# Hope - Memory Care Assistant

A voice-first memory care application prototype demonstrating Reality Orientation Therapy (ROT), Reminiscence Therapy (RT), Montessori Method, and Spaced Retrieval Training (SRT) for dementia and Alzheimer's patients.

## Features

### Resident Interface (Voice-First Tablet View)
- **Reality Orientation**: Large, clear displays of time, date, location, and personal identity
- **Voice Interaction**: Talk with Hope, an AI assistant using natural conversation
- **Family Gallery**: Browse photos and information about family members
- **Memory Book**: Explore life story organized by childhood, career, and favorites
- **Memory Games**: Interactive activities with positive reinforcement
- **Daily Schedule**: View daily routine and upcoming activities
- **Spaced Retrieval Training**: Automated practice sessions for memory reinforcement

### Staff Dashboard
- **Overview Statistics**: Monitor total residents, engagement rates, and SRT success
- **Resident Management**: View detailed profiles, activity history, and health information
- **SRT Progress Tracking**: Monitor training goals, success rates, and intervals
- **Activity Analytics**: Visualize engagement trends with charts and graphs
- **Care Notes**: Document behavioral observations and care plan updates

## Therapeutic Approaches

1. **Reality Orientation Therapy (ROT)**: Continuously reinforces time, place, and person through the interface
2. **Reminiscence Therapy (RT)**: Memory book and family gallery trigger positive memories
3. **Montessori Method**: Purpose-driven activities that leverage remaining abilities
4. **Spaced Retrieval Training (SRT)**: Systematic practice of important information with increasing intervals

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Vercel AI SDK with OpenAI
- **Voice**: Web Speech API (Speech Recognition & Synthesis)
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (for AI chat functionality)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Vdarak/hope.git
cd hope
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Resident Interface
Navigate to `/resident` to access the voice-first tablet interface designed for Edgar Thompson, an 82-year-old resident with moderate Alzheimer's disease.

**Key Features:**
- Tap the large circular button to talk with Hope
- View family photos and memories
- Play memory games with positive reinforcement
- Check daily schedule and upcoming activities

**Browser Compatibility:**
Voice recognition works best in Chrome, Edge, or Safari.

### Staff Dashboard
Navigate to `/staff/dashboard` to access the staff monitoring and management interface.

**Key Features:**
- Monitor all residents' engagement and mood
- View detailed resident profiles
- Track SRT progress and success rates
- Analyze activity trends with charts
- Document care notes

## Design System

### Colors
- **Primary**: Teal (#218D8D light, #32B8C6 dark)
- **Background**: Cream (#FCFCF9 light, #1F2121 dark)
- **Surface**: White (#FFFFFF light, #262828 dark)
- **Text**: Slate (#133C3B light, #F5F5F5 dark)

### Typography
- **Body Text**: 18-22px
- **Headings**: 28-36px
- **Line Height**: 1.6 minimum
- **Font**: System fonts (SF Pro, Segoe UI, etc.)

### Accessibility
- Large touch targets (60px minimum, 80px preferred)
- High contrast ratios (4.5:1 minimum)
- Support for system dark mode
- Screen reader compatible
- Voice feedback for all interactions

## Resident Profile

The application includes a complete profile for Edgar Thompson:
- Personal information and medical history
- Life story (childhood, career at Boeing, family)
- Daily schedule and weekly activities
- Cognitive profile and behavioral notes
- Spaced retrieval training goals
- Recent engagement data

## Building for Production

```bash
npm run build
npm start
```

## Contributing

This is a prototype demonstration project. For production deployment, additional considerations include:
- HIPAA compliance and data security
- Electronic Health Record (EHR) integration
- Multi-resident support with database
- Advanced analytics and reporting
- Staff authentication and role-based access
- Family portal for remote engagement
- Medication management integration

## License

This project is a prototype for demonstration purposes.

## Acknowledgments

- Designed for memory care facilities
- Based on evidence-based therapeutic approaches
- Optimized for elderly users with cognitive impairment
- Voice-first interaction for accessibility
