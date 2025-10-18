import { useState } from 'react';
import Confetti from 'react-confetti'; // Instale com: npm install react-confetti

function QuizGame({ onNext }) {
  const questions = [
    { question: 'Qual é a cor favorita de Yasmin?', options: ['Rosa', 'Azul', 'Verde', 'Preto', 'Amarelo', 'Roxo'], answer: 'Amarelo' },
    { question: 'Onde foi nosso primeiro encontro?', options: ['Praia', 'Restaurante', 'Parque', 'Casa da Luiza', 'Casa da Livia'], answer: 'Casa da Luiza' },
    { question: 'Qual comida Tallis sempre pede?', options: ['Sushi', 'Pizza', 'Hamburguer', 'Pastel', 'Coxinha'], answer: 'Hamburguer' },
    { question: 'Onde foi o primeiro beijo?', options: ['Na rua', 'Casa da Luiza', 'Atras da igreja', 'Rua vazia em uma escada', 'Um beco perto da praça'], answer: 'Casa da Luiza' },
    { question: 'Quem disse “eu te amo” primeiro?', options: ['Tallis', 'Yasmin', 'Ambos ao mesmo tempo', 'Acho que foi você'], answer: 'Yasmin' },
    { question: 'Qual música lembra mais a nossa história?', options: ['Romântica', 'Animada', 'Triste', 'Dance'], answer: 'Romântica' },
    { question: 'Quem é mais bagunceiro(a)?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Ambos' },
    { question: 'Qual apelido é mais fofo entre nós?', options: ['Amor', 'Meu bem', 'Princesa/Príncipe', 'Girassol'], answer: 'Girassol' },
    { question: 'Quem dá o beijo mais intenso?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende do humor'], answer: 'Tallis' },
    { question: 'Quem demora mais pra se arrumar?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Yasmin' },
    { question: 'Quem manda mensagens mais ousadas?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Yasmin' },
    { question: 'Qual lugar você sonha ir juntos?', options: ['Paris', 'Ubatuba', 'Bahamas', 'Alpes'], answer: 'Paris' },
    { question: 'Quem cozinha melhor?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Yasmin' },
    { question: 'Quem escolhe melhor filmes?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende'], answer: 'Tallis' },
    { question: 'Qual viagem marcou mais vocês?', options: ['Ubatuba', 'Natal', 'Bahia', 'Nossas futuras', 'Chalé'], answer: 'Nossas futuras' },
    { question: 'Qual parte do corpo do outro você mais gosta?', options: ['Olhos', 'Boca', 'Pernas', 'Bumbum'], answer: 'Boca' },
    { question: 'Quem tem mais iniciativa na intimidade?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende'], answer: 'Ambos' },
    { question: 'Quem demora mais pra perder a roupa depois de um beijo?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende'], answer: 'Depende' },
    { question: 'Quem faz mais surpresa romântica?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Tallis' },
    { question: 'Quem é mais ciumento(a)?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Ambos' },
    { question: 'Quem fala mais “eu te amo”?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Ambos' },
    { question: 'Qual programa juntos é mais divertido?', options: ['Filme', 'Jantar', 'Passeio', 'Videogame'], answer: 'Filme' },
    { question: 'Quem escolhe melhor o restaurante?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende'], answer: 'Yasmin' },
    { question: 'Qual roupa do outro te deixa mais louco(a)?', options: ['Casual', 'Social', 'Esportiva', 'Surpresa'], answer: 'Casual' },
    { question: 'Quem é mais bagunceiro(a) no quarto?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Tallis' },
    { question: 'Quem é mais romântico(a)?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende'], answer: 'Ambos' },
    { question: 'Quem planeja melhor viagens/rolês?', options: ['Tallis', 'Yasmin', 'Ambos', 'Nenhum'], answer: 'Tallis' },
    { question: 'Qual foi o presente mais marcante que recebeu do outro?', options: ['Flores', 'Jóias', 'Carta', 'Surpresa'], answer: 'Carta' },
    { question: 'Qual lugar seria perfeito para nosso próximo encontro?', options: ['Praia', 'Cinema', 'Parque', 'Chalé'], answer: 'Chalé' },
    { question: 'Quem é mais carinhoso(a) no dia a dia?', options: ['Tallis', 'Yasmin', 'Ambos', 'Depende'], answer: 'Ambos' },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [turn, setTurn] = useState('Tallis');
  const [scores, setScores] = useState({ Tallis: 0, Yasmin: 0 });
  const [gameOver, setGameOver] = useState(false);

  const handleAnswer = (option) => {
    const correct = option === questions[currentQuestion].answer;

    setScores(prev => ({
      ...prev,
      [turn]: prev[turn] + (correct ? 1 : 0)
    }));

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTurn(turn === 'Tallis' ? 'Yasmin' : 'Tallis');
    } else {
      setGameOver(true);
    }
  };

  const restartGame = () => {
    setCurrentQuestion(0);
    setTurn('Tallis');
    setScores({ Tallis: 0, Yasmin: 0 });
    setGameOver(false);
  };

  const totalQuestions = questions.length;
  const tallisPercent = Math.round((scores.Tallis / totalQuestions) * 100);
  const yasminPercent = Math.round((scores.Yasmin / totalQuestions) * 100);
  const winner = tallisPercent > yasminPercent ? 'Tallis' : yasminPercent > tallisPercent ? 'Yasmin' : 'Empate';

  // Frase bonitinha pro vencedor
  const winnerPhrase = winner === 'Empate'
    ? 'Uau! Empate perfeito! ❤️ Vocês são incríveis juntos!'
    : `Parabéns ${winner}! 🏆 Você conhece o outro melhor! 😍`;

  return (
    <div className="w-full max-w-2xl mx-auto text-center p-4">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 text-pink-600">Quiz do Amor ❤️</h2>

      {!gameOver ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="mb-2 font-semibold text-gray-700">Turno de: {turn}</p>
          <p className="text-lg mb-4">{questions[currentQuestion].question}</p>
          <div className="space-y-2">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="block w-full bg-pink-100 hover:bg-pink-200 text-pink-700 py-2 rounded transition duration-300"
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-4 text-gray-500 text-sm">Pergunta {currentQuestion + 1} de {totalQuestions}</p>
        </div>
      ) : (
        <div className="relative bg-white p-6 rounded-lg shadow-md">
          <Confetti numberOfPieces={300} recycle={false} />
          <h3 className="text-2xl font-bold mb-4 text-pink-600">Fim do Quiz!</h3>
          <p className="mb-2">Tallis: {scores.Tallis} / {totalQuestions} ({tallisPercent}%)</p>
          <p className="mb-2">Yasmin: {scores.Yasmin} / {totalQuestions} ({yasminPercent}%)</p>
          <h4 className="text-xl font-semibold mb-4">{winnerPhrase}</h4>
          <button
            onClick={restartGame}
            className="bg-pink-500 hover:bg-pink-600 text-white py-2 px-4 rounded transition duration-300"
          >
            Jogar Novamente
          </button>
          <button
            onClick={onNext}
            className="ml-2 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded transition duration-300"
          >
            Sair do Quiz
          </button>
        </div>
      )}
    </div>
  );
}

export default QuizGame;
