import { useState, useEffect } from "react";
import Confetti from "react-confetti"; // npm install react-confetti

function AnniversaryClocks({ onNext }) {
  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const [celebration, setCelebration] = useState(false);

  const fiveYearsDate = new Date("2026-10-15T00:00:00");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      let diff = fiveYearsDate - now;

      if (diff <= 0) {
        diff = 0;
        setCelebration(true);
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-3xl mx-auto text-center p-6 relative">
      {celebration && <Confetti width={window.innerWidth} height={window.innerHeight} />}

      {!celebration ? (
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-4xl font-extrabold text-purple-500 mb-6">
            Até completarmos 5 anos 💞
          </h2>

          <div className="grid grid-cols-4 gap-6 mb-6">
            <div>
              <span className="text-5xl font-bold text-purple-500">{countdown.days}</span>
              <div className="text-sm text-gray-500">Dias</div>
            </div>
            <div>
              <span className="text-5xl font-bold text-purple-500">{countdown.hours}</span>
              <div className="text-sm text-gray-500">Horas</div>
            </div>
            <div>
              <span className="text-5xl font-bold text-purple-500">{countdown.minutes}</span>
              <div className="text-sm text-gray-500">Min</div>
            </div>
            <div>
              <span className="text-5xl font-bold text-purple-500">{countdown.seconds}</span>
              <div className="text-sm text-gray-500">Seg</div>
            </div>
          </div>

          <p className="text-purple-400 italic text-lg mb-6">
            Contando os segundos para o nosso 5º ano juntos! 💖
          </p>

          {/* BOTÃO CONTINUAR */}
          <button
            onClick={onNext}
            className="mt-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full shadow-md transition-transform transform hover:scale-105"
          >
            Continuar 💫
          </button>
        </div>
      ) : (
        <div className="bg-white p-10 rounded-2xl shadow-xl animate-bounce">
          <h2 className="text-5xl font-extrabold text-pink-500 mb-4">
            🎉 5 anos de namoro 🎉
          </h2>
          <p className="text-2xl text-gray-700 font-semibold mb-2">
            Obrigado por tudo, meu amor.
          </p>
          <p className="text-3xl text-pink-600 font-bold mb-6">Te amo ❤️</p>

          {/* BOTÃO CONTINUAR DEPOIS DA CELEBRAÇÃO */}
          <button
            onClick={onNext}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full shadow-md transition-transform transform hover:scale-105"
          >
            Continuar 💫
          </button>
        </div>
      )}
    </div>
  );
}

export default AnniversaryClocks;
