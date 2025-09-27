import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import CampusMap from './components/CampusMap';
import LocationView from './components/LocationView';
import Leaderboard from './components/Leaderboard';
import QuizModal from './components/QuizModal';
import HowToPlay from './components/HowToPlay';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [userCoins, setUserCoins] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);

  // Load leaderboard data on component mount
  useEffect(() => {
    // Use fallback data directly since we can't fetch from public folder easily
    setLeaderboard([
      { id: 1, name: "Alex Chen", coins: 150, rank: 1, avatar: "👨‍💻" },
      { id: 2, name: "Sarah Johnson", coins: 140, rank: 2, avatar: "👩‍🎓" },
      { id: 3, name: "Mike Rodriguez", coins: 130, rank: 3, avatar: "👨‍🔬" },
      { id: 4, name: "Emma Wilson", coins: 120, rank: 4, avatar: "👩‍💼" },
      { id: 5, name: "David Kim", coins: 110, rank: 5, avatar: "👨‍🎨" },
      { id: 6, name: "Lisa Park", coins: 100, rank: 6, avatar: "👩‍⚕️" },
      { id: 7, name: "James Brown", coins: 90, rank: 7, avatar: "👨‍🏫" },
      { id: 8, name: "You", coins: userCoins, rank: 8, avatar: "🎮" }
    ]);
  }, [userCoins]);

  const navigateToPage = (page, location = null) => {
    setCurrentPage(page);
    if (location) {
      setSelectedLocation(location);
    }
  };

  const openQuiz = (question) => {
    setQuizQuestion(question);
    setShowQuiz(true);
  };

  const closeQuiz = () => {
    setShowQuiz(false);
    setQuizQuestion(null);
  };

  const handleQuizAnswer = (isCorrect) => {
    if (isCorrect) {
      setUserCoins(prev => prev + 10);
    } else {
      setUserCoins(prev => Math.max(0, prev - 2));
    }
    closeQuiz();
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateToPage} />;
      case 'map':
        return <CampusMap onNavigate={navigateToPage} />;
      case 'location':
        return <LocationView location={selectedLocation} onNavigate={navigateToPage} onOpenQuiz={openQuiz} />;
      case 'leaderboard':
        return <Leaderboard leaderboard={leaderboard} userCoins={userCoins} onNavigate={navigateToPage} />;
      case 'how-to-play':
        return <HowToPlay onNavigate={navigateToPage} />;
      default:
        return <Home onNavigate={navigateToPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-space-black via-midnight-blue to-dark-charcoal">
      {/* Coin Balance Display */}
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-electric-cyan/20 backdrop-blur-sm border border-electric-cyan/30 rounded-lg px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🪙</span>
            <span className="text-electric-cyan font-bold text-lg">{userCoins}</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-4 left-4 z-50">
        <div className="flex space-x-2">
          <button
            onClick={() => navigateToPage('home')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              currentPage === 'home' 
                ? 'bg-electric-cyan text-space-black' 
                : 'bg-electric-cyan/20 text-electric-cyan hover:bg-electric-cyan/30'
            }`}
          >
            🏠 Home
          </button>
          <button
            onClick={() => navigateToPage('map')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              currentPage === 'map' 
                ? 'bg-electric-cyan text-space-black' 
                : 'bg-electric-cyan/20 text-electric-cyan hover:bg-electric-cyan/30'
            }`}
          >
            🗺️ Map
          </button>
          <button
            onClick={() => navigateToPage('leaderboard')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              currentPage === 'leaderboard' 
                ? 'bg-electric-cyan text-space-black' 
                : 'bg-electric-cyan/20 text-electric-cyan hover:bg-electric-cyan/30'
            }`}
          >
            🏆 Leaderboard
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {renderCurrentPage()}
      </main>

      {/* Quiz Modal */}
      {showQuiz && quizQuestion && (
        <QuizModal
          question={quizQuestion}
          onClose={closeQuiz}
          onAnswer={handleQuizAnswer}
        />
      )}
    </div>
  );
}

export default App;