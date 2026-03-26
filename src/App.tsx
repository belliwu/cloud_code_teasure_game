import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './components/ui/button';
import { AuthDialog } from './components/AuthDialog';
import { useAuth } from './context/AuthContext';
import { scoresApi } from './lib/api';
import { toast } from 'sonner';

const closedChest = new URL('./assets/treasure_closed.png', import.meta.url).href;
const treasureChest = new URL('./assets/treasure_opened.png', import.meta.url).href;
const skeletonChest = new URL('./assets/treasure_opened_skeleton.png', import.meta.url).href;
const keyCursor = new URL('./assets/key.png', import.meta.url).href;
const chestOpenSound = new URL('./audios/chest_open.mp3', import.meta.url).href;
const evilLaughSound = new URL('./audios/chest_open_with_evil_laugh.mp3', import.meta.url).href;

interface Box {
  id: number;
  isOpen: boolean;
  hasTreasure: boolean;
}

export default function App() {
  const { user, isLoggedIn, logout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);

  const [boxes, setBoxes] = useState<Box[]>([]);
  const [score, setScore] = useState(0);
  const [gameEnded, setGameEnded] = useState(false);

  const initializeGame = () => {
    // 2/3 機率有寶藏，1/3 機率無寶藏（全骷髏 → Loss 可能）
    const hasTreasure = Math.random() >= 1 / 3;
    const treasureBoxIndex = hasTreasure ? Math.floor(Math.random() * 3) : -1;
    const newBoxes: Box[] = Array.from({ length: 3 }, (_, index) => ({
      id: index,
      isOpen: false,
      hasTreasure: index === treasureBoxIndex,
    }));
    setBoxes(newBoxes);
    setScore(0);
    setGameEnded(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  // 遊戲結束時，若已登入則儲存分數
  useEffect(() => {
    if (!gameEnded || !isLoggedIn || !user) return;

    const result: 'win' | 'loss' | 'tie' = score > 0 ? 'win' : score === 0 ? 'tie' : 'loss';
    scoresApi
      .save(score, result, user.token)
      .then(() => toast.success('Score saved!'))
      .catch(() => toast.error('Failed to save score'));
  }, [gameEnded]); // eslint-disable-line react-hooks/exhaustive-deps

  const openBox = (boxId: number) => {
    if (gameEnded) return;

    setBoxes(prevBoxes => {
      const updatedBoxes = prevBoxes.map(box => {
        if (box.id === boxId && !box.isOpen) {
          new Audio(box.hasTreasure ? chestOpenSound : evilLaughSound).play();
          const newScore = box.hasTreasure ? score + 100 : score - 50;
          setScore(newScore);
          return { ...box, isOpen: true };
        }
        return box;
      });

      const treasureFound = updatedBoxes.some(box => box.isOpen && box.hasTreasure);
      const allOpened = updatedBoxes.every(box => box.isOpen);
      if (treasureFound || allOpened) {
        setGameEnded(true);
      }

      return updatedBoxes;
    });
  };

  const resetGame = () => {
    initializeGame();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex flex-col items-center p-8">

      {/* Header Bar - fixed top-right */}
      <div className="fixed top-4 right-4 flex items-center gap-2 z-50">
        {isLoggedIn ? (
          <>
            <span className="text-amber-800 text-sm">Hi, <strong>{user?.username}</strong></span>
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="border-amber-400 text-amber-700 hover:bg-amber-100"
            >
              Logout
            </Button>
          </>
        ) : (
          <Button
            size="sm"
            onClick={() => setAuthOpen(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            Sign In / Sign Up
          </Button>
        )}
      </div>

      <div className="text-center mb-8">
        <h1 className="text-4xl mb-4 text-amber-900">🏴‍☠️ Treasure Hunt Game 🏴‍☠️</h1>
        <p className="text-amber-800 mb-4">
          Click on the treasure chests to discover what's inside!
        </p>
        <p className="text-amber-700 text-sm">
          💰 Treasure: +$100 | 💀 Skeleton: -$50
        </p>
        {!isLoggedIn && (
          <p className="text-amber-500 text-xs mt-1">
            Playing as guest — scores won't be saved.{' '}
            <button
              className="underline cursor-pointer"
              onClick={() => setAuthOpen(true)}
            >
              Sign in to save your scores
            </button>
          </p>
        )}
      </div>

      <div className="mb-8 flex justify-center">
        <div className="text-center bg-amber-200/80 backdrop-blur-sm shadow-lg border-2 border-amber-400 w-fit" style={{ padding: '20px 40px', borderRadius: '20px' }}>
          <p className="text-2xl text-amber-900">
            Current Score:{' '}
            <span className={score >= 0 ? 'text-green-600' : 'text-red-600'}>
              ${score}
            </span>
          </p>
          {gameEnded && (
            <p className="text-2xl text-amber-900 mt-1">
              Result:{' '}
              <span className={
                score > 0 ? 'text-green-600' :
                score === 0 ? 'text-yellow-500' :
                'text-red-600'
              }>
                {score > 0 ? 'Win' : score === 0 ? 'Tie' : 'Loss'}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {boxes.map((box) => (
          <motion.div
            key={box.id}
            className="flex flex-col items-center"
            style={{ cursor: box.isOpen ? 'default' : `url(${keyCursor}) 16 16, pointer` }}
            whileHover={{ scale: box.isOpen ? 1 : 1.05 }}
            whileTap={{ scale: box.isOpen ? 1 : 0.95 }}
            onClick={() => openBox(box.id)}
          >
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{
                rotateY: box.isOpen ? 180 : 0,
                scale: box.isOpen ? 1.1 : 1
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut"
              }}
              className="relative"
            >
              <img
                src={box.isOpen
                  ? (box.hasTreasure ? treasureChest : skeletonChest)
                  : closedChest
                }
                alt={box.isOpen
                  ? (box.hasTreasure ? "Treasure!" : "Skeleton!")
                  : "Treasure Chest"
                }
                className="w-48 h-48 object-contain drop-shadow-lg"
              />

              {box.isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                >
                  {box.hasTreasure ? (
                    <div className="text-2xl animate-bounce">✨💰✨</div>
                  ) : (
                    <div className="text-2xl animate-pulse">💀👻💀</div>
                  )}
                </motion.div>
              )}
            </motion.div>

            <div className="mt-4 text-center">
              {box.isOpen ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className={`text-lg p-2 rounded-lg ${
                    box.hasTreasure
                      ? 'bg-green-100 text-green-800 border border-green-300'
                      : 'bg-red-100 text-red-800 border border-red-300'
                  }`}
                >
                  {box.hasTreasure ? '+$100' : '-$50'}
                </motion.div>
              ) : (
                <div className="text-amber-700 p-2">
                  Click to open!
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {gameEnded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="mb-4 p-6 bg-amber-200/80 backdrop-blur-sm rounded-xl shadow-lg border-2 border-amber-400">
            <h2 className="text-2xl mb-2 text-amber-900">Game Over!</h2>
            <p className="text-lg text-amber-800">
              Final Score: <span className={`${score >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${score}
              </span>
            </p>
            <p className="text-sm text-amber-600 mt-2">
              {boxes.some(box => box.isOpen && box.hasTreasure)
                ? 'Treasure found! Well done, treasure hunter! 🎉'
                : 'No treasure found this time! Better luck next time! 💀'}
            </p>
          </div>

          <Button
            onClick={resetGame}
            className="text-lg px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white"
          >
            Play Again
          </Button>
        </motion.div>
      )}

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
}
