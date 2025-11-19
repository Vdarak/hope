'use client';

import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

interface VoiceInterfaceProps {
  residentId: string;
}

interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export default function VoiceInterface({ residentId }: VoiceInterfaceProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Tap to talk with Hope');
  const [messages, setMessages] = useState<Message[]>([]);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    // Initialize speech synthesis
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
    }

    // Initialize speech recognition
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setStatusMessage('Hope is listening...');
      };

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        const userMessage: Message = { role: 'user', content: transcript };
        
        setMessages(prev => [...prev, userMessage]);
        setIsProcessing(true);
        setStatusMessage('Hope is thinking...');
        
        try {
          const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              messages: [...messages, userMessage],
              currentTime: new Date().toISOString(),
            }),
          });

          if (response.ok) {
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let assistantMessage = '';

            if (reader) {
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                
                const chunk = decoder.decode(value);
                const lines = chunk.split('\n');
                
                for (const line of lines) {
                  if (line.startsWith('0:')) {
                    const jsonStr = line.slice(3).trim();
                    if (jsonStr) {
                      try {
                        assistantMessage += jsonStr.replace(/^"|"$/g, '');
                      } catch (e) {
                        console.error('Parse error:', e);
                      }
                    }
                  }
                }
              }
            }

            const aiMessage: Message = { role: 'assistant', content: assistantMessage };
            setMessages(prev => [...prev, aiMessage]);
            speakText(assistantMessage);
          }
        } catch (error) {
          console.error('Chat error:', error);
          const errorMessage: Message = { 
            role: 'assistant', 
            content: "I'm sorry, I'm having trouble responding right now. Let me try again in a moment." 
          };
          setMessages(prev => [...prev, errorMessage]);
          speakText(errorMessage.content);
        } finally {
          setIsProcessing(false);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setIsProcessing(false);
        setStatusMessage('Tap to talk with Hope');
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (!isProcessing && !isSpeaking) {
          setStatusMessage('Tap to talk with Hope');
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [messages]);

  useEffect(() => {
    if (isProcessing) {
      setStatusMessage('Hope is thinking...');
    }
  }, [isProcessing]);

  const speakText = (text: string) => {
    if (!synthRef.current) return;

    setIsSpeaking(true);
    setStatusMessage('Hope is speaking...');

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const voices = synthRef.current.getVoices();
    const friendlyVoice = voices.find(voice => 
      voice.name.includes('Female') || 
      voice.name.includes('Samantha') ||
      voice.name.includes('Google UK English Female')
    );
    if (friendlyVoice) {
      utterance.voice = friendlyVoice;
    }

    utterance.onend = () => {
      setIsSpeaking(false);
      setStatusMessage('Tap to talk with Hope');
      // Auto-restart listening after Hope finishes speaking
      setTimeout(() => {
        if (recognitionRef.current && !isListening) {
          startListening();
        }
      }, 1000);
    };

    synthRef.current.speak(utterance);
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error('Error starting recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="bg-white dark:bg-[#262828] rounded-3xl shadow-xl p-8">
      <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-white mb-8">
        Talk with Hope
      </h2>

      {/* Voice Button */}
      <div className="flex flex-col items-center gap-6 mb-8">
        <button
          onClick={toggleListening}
          disabled={isSpeaking || isProcessing}
          className={`
            w-40 h-40 rounded-full flex items-center justify-center
            transition-all duration-300 shadow-2xl
            ${isListening 
              ? 'bg-[#C0152F] pulse-ring' 
              : 'bg-[#218D8D] hover:bg-[#1a7070]'
            }
            ${(isSpeaking || isProcessing) ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {isListening ? (
            <MicOff className="w-20 h-20 text-white" />
          ) : isSpeaking ? (
            <Volume2 className="w-20 h-20 text-white" />
          ) : (
            <Mic className="w-20 h-20 text-white" />
          )}
        </button>

        <p className="text-2xl font-medium text-gray-700 dark:text-gray-300">
          {statusMessage}
        </p>

        {/* Waveform visualization when listening */}
        {isListening && (
          <div className="flex gap-2 h-16 items-end">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-3 bg-[#218D8D] rounded-full wave-bar"
                style={{ height: `${20 + Math.random() * 40}px` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Conversation Display */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {messages.slice(-6).map((message, index) => (
          <div
            key={index}
            className={`p-4 rounded-2xl ${
              message.role === 'user'
                ? 'bg-[#E6F7F7] dark:bg-[#1F3333] ml-12'
                : 'bg-[#F0F9F9] dark:bg-[#2A3A3A] mr-12'
            }`}
          >
            <p className="text-lg font-medium mb-1 text-gray-900 dark:text-white">
              {message.role === 'user' ? 'You said:' : 'Hope says:'}
            </p>
            <p className="text-xl text-gray-800 dark:text-gray-200">
              {message.content}
            </p>
          </div>
        ))}
      </div>

      {!('webkitSpeechRecognition' in window) && typeof window !== 'undefined' && (
        <div className="mt-4 p-4 bg-yellow-100 dark:bg-yellow-900 rounded-xl">
          <p className="text-lg text-yellow-800 dark:text-yellow-200">
            Voice recognition is not supported in this browser. Please use Chrome, Edge, or Safari.
          </p>
        </div>
      )}
    </div>
  );
}
