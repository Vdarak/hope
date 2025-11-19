import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#FCFCF9] to-[#F5F5F5]">
      <div className="text-center space-y-8 p-8">
        <h1 className="text-5xl font-bold text-[#218D8D] mb-4">Hope</h1>
        <p className="text-2xl text-[#133C3B] mb-8">Memory Care Assistant</p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link 
            href="/resident"
            className="bg-[#218D8D] text-white px-12 py-6 rounded-2xl text-xl font-semibold hover:bg-[#1a7070] transition-colors shadow-lg min-h-[80px] flex items-center justify-center"
          >
            Resident Interface
          </Link>
          
          <Link 
            href="/staff/dashboard"
            className="bg-[#133C3B] text-white px-12 py-6 rounded-2xl text-xl font-semibold hover:bg-[#0f2d2c] transition-colors shadow-lg min-h-[80px] flex items-center justify-center"
          >
            Staff Dashboard
          </Link>
        </div>

        <p className="text-lg text-gray-600 mt-8">
          A voice-first application for Reality Orientation, Reminiscence Therapy,<br />
          and Spaced Retrieval Training
        </p>
      </div>
    </main>
  );
}
