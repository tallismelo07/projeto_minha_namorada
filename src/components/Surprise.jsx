import { useState } from 'react';

function Surprise() {
  const [showAnimation, setShowAnimation] = useState(false);

  const handleClick = () => {
    setShowAnimation(true);
    setTimeout(() => setShowAnimation(false), 5000);
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-pink-600">Surpresa Final</h2>
      <button
        onClick={handleClick}
        className="text-6xl animate-pulse"
      >
        ❤️
      </button>
      {showAnimation && (
        <div className="mt-8 text-2xl text-pink-600 animate-bounce">
          Eu te amo para sempre,  Meu amor! 
          Mais que ontem, e menos que amanha -- e vou provar isso todos os dias! 💕💕
        </div>
      )}
    </div>
  );
}

export default Surprise;