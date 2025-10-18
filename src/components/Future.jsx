import { useState, useEffect } from "react";
import Confetti from "react-confetti"; // precisa instalar: npm install react-confetti

function AnniversaryClocks({ onNext }) {
  const [elapsedTime, setElapsedTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [countdown, setCountdown] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const [celebration, setCelebration] = useState(false);

  const fourYearsDate = new Date("2025-10-15T00:00:00"); // 4 anos de namoro
  const fiveYearsDate = new Date("2026-10-15T00:00:00"); // 5 anos de namoro

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      // --- RELÓGIO DE TEMPO PASSADO (desde 4 anos de namoro) ---
      let diffElapsed = now - fourYearsDate;
      const years = Math.floor(diffElapsed / (1000 * 60 * 60 * 24 * 365));
      diffElapsed -= years * (1000 * 60 * 60 * 24 * 365);
      const months = Math.floor(diffElapsed / (1000 * 60 * 60 * 24 * 30));
      diffElapsed -= months * (1000 * 60 * 60 * 24 * 30);
      const days = Math.floor(diffElapsed / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffElapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffElapsed % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffElapsed % (1000 * 60)) / 1000);

      setElapsedTime({ years, months, days, hours, minutes, seconds });

      // --- CONTADOR PARA 5 ANOS ---
      let diffCountdown = fiveYearsDate - now;
      if (diffCountdown <= 0) {
        diffCountdown = 0;
        setCelebration(true); // ativa confete e frase feliz
      }

      const cdDays = Math.floor(diffCountdown / (1000 * 60 * 60 * 24));
      const cdHours = Math.floor((diffCountdown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const cdMinutes = Math.floor((diffCountdown % (1000 * 60 * 60)) / (1000 * 60));
      const cdSeconds = Math.floor((diffCountdown % (1000 * 60)) / 1000);

      setCountdown({
        days: String(cdDays).padStart(2, "0"),
        hours: String(cdHours).padStart(2, "0"),
        minutes: String(cdMinutes).padStart(2, "0"),
        seconds: String(cdSeconds).padStart(2, "0"),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto text-center p-6 space-y-12 relative">
      {celebration && <Confetti width={window.innerWidth} height={window.innerHeight} />}

      {/* Relógio desde 4 anos de namoro */}
      <div className="bg-white p-8 rounded-xl shadow-xl">
        <h2 className="text-4xl font-extrabold text-pink-500 mb-4">
          Desde 4 anos de namoro
        </h2>
        <div className="grid grid-cols-6 gap-4 mb-4">
          <div>
            <span className="text-3xl font-bold">{elapsedTime.years}</span>
            <div className="text-sm text-gray-500">Anos</div>
          </div>
          <div>
            <span className="text-3xl font-bold">{elapsedTime.months}</span>
            <div className="text-sm text-gray-500">Meses</div>
          </div>
          <div>
            <span className="text-3xl font-bold">{elapsedTime.days}</span>
            <div className="text-sm text-gray-500">Dias</div>
          </div>
          <div>
            <span className="text-3xl font-bold">{elapsedTime.hours}</span>
            <div className="text-sm text-gray-500">Horas</div>
          </div>
          <div>
            <span className="text-3xl font-bold">{elapsedTime.minutes}</span>
            <div className="text-sm text-gray-500">Min</div>
          </div>
          <div>
            <span className="text-3xl font-bold">{elapsedTime.seconds}</span>
            <div className="text-sm text-gray-500">Seg</div>
          </div>
        </div>
        {celebration ? (
          <p className="text-green-500 font-bold text-xl">
            🎉 Feliz 5 anos de namoro! Que venha o casamento! 💍
          </p>
        ) : (
          <p className="text-pink-400 italic">Cada segundo contigo é eterno. 💖</p>
        )}
      </div>

      {/* Contador regressivo para 5 anos */}
      <div className="bg-white p-8 rounded-xl shadow-xl">
        <h2 className="text-4xl font-extrabold text-purple-500 mb-4">
          Até completarmos 5 anos
        </h2>
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div>
            <span className="text-4xl font-bold text-purple-500">{countdown.days}</span>
            <div className="text-sm text-gray-500">Dias</div>
          </div>
          <div>
            <span className="text-4xl font-bold text-purple-500">{countdown.hours}</span>
            <div className="text-sm text-gray-500">Horas</div>
          </div>
          <div>
            <span className="text-4xl font-bold text-purple-500">{countdown.minutes}</span>
            <div className="text-sm text-gray-500">Min</div>
          </div>
          <div>
            <span className="text-4xl font-bold text-purple-500">{countdown.seconds}</span>
            <div className="text-sm text-gray-500">Seg</div>
          </div>
        </div>
        <p className="text-purple-400 italic">Contando os dias para nosso 5º ano! 💖</p>
      </div>

      <button
        onClick={onNext}
        className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition duration-300"
      >
        Próximo
      </button>
    </div>
  );
}

export default AnniversaryClocks;
