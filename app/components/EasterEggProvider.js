'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

const EasterEggContext = createContext();

export function useEasterEgg() {
  const context = useContext(EasterEggContext);
  if (!context) {
    throw new Error('useEasterEgg must be used within an EasterEggProvider');
  }
  return context;
}

export function EasterEggProvider({ children }) {
  const [foundEggs, setFoundEggs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showRickRoll, setShowRickRoll] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);
  const [mounted, setMounted] = useState(false);

  const totalEggs = 3;

  useEffect(() => {
    setMounted(true);
  }, []);

  const findEgg = (eggId) => {
    if (foundEggs.includes(eggId)) return;
    
    const newFoundEggs = [...foundEggs, eggId];
    setFoundEggs(newFoundEggs);
    
    const remaining = totalEggs - newFoundEggs.length;
    
    if (remaining === 0) {
      // All eggs found - show modal
      setShowModal(true);
    } else {
      // Show notification
      const message = `🎉 Easter Egg ${newFoundEggs.length}/${totalEggs} found! ${remaining} more to go!`;
      
      setNotification({
        id: Date.now(),
        message: message,
        eggNumber: newFoundEggs.length
      });
      
      // Hide notification after 1.5 seconds
      setTimeout(() => {
        setNotification(null);
      }, 1500);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const claimPrize = () => {
    setShowRickRoll(true);
    setShowModal(false);
    
    // Play the Rick Roll audio
    const newAudio = new Audio('/rickroll.mp3');
    newAudio.loop = true;
    newAudio.volume = 1.0;
    setAudio(newAudio);
    
    newAudio.play().then(() => {
      setIsPlaying(true);
      console.log('🎉 RICKROLL ACTIVATED!');
    }).catch(error => {
      console.log('Audio play failed:', error);
    });
  };

  const closeRickRoll = () => {
    setShowRickRoll(false);
    setIsPlaying(false);
    
    // Stop the music
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  };

  return (
    <EasterEggContext.Provider value={{ 
      foundEggs, 
      findEgg, 
      showModal, 
      closeModal,
      claimPrize,
      showRickRoll,
      isPlaying,
      notification,
      totalEggs
    }}>
      {children}
      
      {/* Mobile-Optimized Flash Notification */}
      {notification && mounted && createPortal(
        <div 
          style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            marginLeft: '-150px',
            width: '300px',
            backgroundColor: '#10b981',
            color: 'white',
            padding: '16px 20px',
            borderRadius: '12px',
            textAlign: 'center',
            fontSize: '16px',
            fontWeight: 'bold',
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
            zIndex: 9999999,
            animation: 'slideDown 1.5s ease-in-out'
          }}
        >
          {notification.message}
        </div>,
        document.body
      )}

      {/* Completion Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="glass-morphism p-8 rounded-3xl max-w-md w-full text-center transform animate-in zoom-in duration-500">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto mb-4 text-6xl animate-bounce">
                🎉
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-4">
                Congratulations!
              </h2>
              <p className="text-slate-700 text-lg mb-6">
                You've found all three Easter eggs! You have a keen eye for detail.
              </p>
            </div>
            
            <div className="flex flex-col gap-4">
              <button
                onClick={claimPrize}
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                🎁 Click here to claim your prize
              </button>
              
              <button
                onClick={closeModal}
                className="text-slate-600 hover:text-slate-800 font-medium py-2 transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rick Roll Full Screen Display */}
      {showRickRoll && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-red-500 via-purple-600 to-blue-600 animate-in fade-in duration-500">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 animate-pulse"></div>
            {isPlaying && (
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-red-500 to-pink-600 animate-spin-slow opacity-30"></div>
            )}
          </div>
          
          <div className="relative z-10 text-center max-w-5xl">
            {/* Rick Roll GIF */}
            <div className="mb-8">
              <img 
                src="/rickroll-roll.gif" 
                alt="Rick Roll Dancing"
                className="mx-auto rounded-2xl shadow-2xl max-w-2xl w-full"
              />
            </div>
            
            {/* Rick Roll GIF only, no text */}
            
            <div className="mt-12">
              <button
                onClick={closeRickRoll}
                className="bg-white/20 backdrop-blur-lg border border-white/30 px-8 py-4 rounded-full text-white font-semibold hover:scale-105 transition-transform duration-300 text-lg"
              >
                Stop the Music & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </EasterEggContext.Provider>
  );
}