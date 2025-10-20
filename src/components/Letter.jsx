import { useState, useEffect } from 'react';

function Letter({ onNext }) {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = `
    Minha amada, minha princesa, meu amor, meu girrasol,
    Hoje eu paro para pensar em nós e sinto uma mistura de gratidão e amor que não cabe em mim. Quatro anos juntos… quatro anos de risadas, lágrimas, descobertas, aventuras e, acima de tudo, de amor verdadeiro. Cada dia ao seu lado é um presente que eu jamais poderia imaginar receber.

    Você entrou na minha vida e a transformou de um jeito que eu nem sabia que era possível. Você me ensinou a ser paciente, a valorizar cada instante, a enxergar a beleza nas pequenas coisas. Seu sorriso ilumina meus dias, seu abraço me acalma como nada mais consegue, e seu amor me faz acreditar que tudo vale a pena.

    Às vezes penso em tudo que já passamos juntos e meu coração aperta de tanto amor. Lembro das nossas conversas, das nossas brincadeiras bobas, dos nossos silêncios confortáveis… e percebo que cada segundo com você é único e insubstituível. Eu jamais vou me cansar de ouvir sua voz, de segurar sua mão, de te olhar e sentir que encontrei o meu lugar no mundo.

    Meu amor, eu te amo de um jeito que não tem explicação. Um amor que é leve e profundo ao mesmo tempo, que me dá forças e me deixa vulnerável. Quero passar todos os meus dias fazendo você sorrir, cuidando de você, te mostrando que cada palavra que digo é sincera. Você é minha inspiração, minha paz, minha alegria, minha vida.

    Prometo estar com você nos momentos de felicidade e nos momentos de dificuldade, apoiar seus sonhos, segurar sua mão quando sentir medo e celebrar cada conquista sua como se fosse minha. Porque nada me faz mais feliz do que ver você feliz.

    Obrigada por me escolher, por me amar, por ser você. Eu não sei o que o futuro nos reserva, mas sei que enquanto eu estiver respirando, vou lutar para que você seja feliz, que você se sinta amada, que você saiba que para mim não existe ninguém como você.

    Eu te amo mais do que tudo, mais do que palavras podem expressar. E vou continuar te amando, hoje, amanhã e por todos os dias da minha vida.

    Eternamente seu,
    Tallis

  
  `;

 useEffect(() => {
  let index = 0;
  const interval = setInterval(() => {
    setDisplayedText(fullText.slice(0, index));
    index += 3; // Aumenta mais rápido que 1
    if (index >= fullText.length) clearInterval(interval);
  }, 10); // Intervalo menor (10ms)
  return () => clearInterval(interval);
}, []);


  return (
    <div className="w-full max-w-10xl text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-pink-600">Uma Carta Especial</h2>
      <div className="bg-white p-10 rounded-lg shadow-md">
        <p className="text-lg text-gray-700 typewriter">{displayedText}</p>
      </div>
      <button
        onClick={onNext}
        className="mt-8 bg-gradient-to-r from-pink-600 to-pink-800 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:opacity-90 transition duration-300"
      >
        Continuar
      </button>
    </div>
  );
}

export default Letter;