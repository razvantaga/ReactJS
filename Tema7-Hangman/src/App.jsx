import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

function App() {
  const alphabet = Array.from({ length: 26 }, (_element, index) => String.fromCharCode(97 + index));
  const words = ["let", "code", "react", "class"];
  const randomWord = words[Math.floor(Math.random() * words.length)];
  const [secretWord, setSecretWord] = useState(randomWord);

  const [maxAttempts, setMaxAttempts] = useState(3);
  const [enable, setEnable] = useState(true);
  const [wrongLetters, setWrongLetter] = useState([]);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [winner, setWinner] = useState(false);

  const handleProcessLetter = (letter) => {
    if (!enable) return;

    if (guessedLetters.includes(letter) || wrongLetters.includes(letter)) return;

    if (secretWord.includes(letter)) {
      setGuessedLetters((prev) => [...prev, letter]);
    } else {
      setWrongLetter((prev) => [...prev, letter]);

      setMaxAttempts((prev) => {
        console.log("prev", prev);
        const remaining = prev - 1;

        if (remaining <= 0) {
          setEnable(false);
          setWinner(false);
        }

        return remaining;
      });
    }

    const updatedLetters = [...guessedLetters, letter];
    const won = [...secretWord].every((char) =>
      updatedLetters.includes(char)
    );

    if (won) {
      console.log('ok');
      setEnable(false);
      setWinner(true);
    }

  }

  useEffect(() => {
    if (!enable) {
      if (winner) {
        toast.success("Felicitări! Joc câștigat!");
      } else {
        toast.warning("Ai pierdut! Încearcă din nou!");
      }
    }

    const hendleKeyPress = (event) => {
      if (alphabet.includes(event.key)) {
        handleProcessLetter(String(event.key));
      }
    }

    window.addEventListener('keyup', hendleKeyPress);

    return () => {
      window.removeEventListener('keyup', hendleKeyPress);
    }
  }, [handleProcessLetter]);


  const handleReset = () => {
    setSecretWord(randomWord);
    setMaxAttempts(3);
    setWrongLetter([]);
    setGuessedLetters([]);
    setWinner(false);
    setEnable(true);
  };


  return (
    <main className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col items-center px-6 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-extrabold tracking-wide text-amber-400 drop-shadow-lg">
          Guess My Word!
        </h1>
        <p className="mt-2 text-slate-400">
          Try to guess the hidden word before you run out of attempts.
        </p>
      </header>

      <div className="w-full max-w-5xl grid gap-6 md:grid-cols-[2fr_1fr]">
        <section className="rounded-2xl bg-slate-800/70 border border-slate-700 p-8 shadow-xl flex items-center justify-center">
          <div className="flex justify-center items-center gap-3 flex-wrap ">

            <div className="inputs-container flex gap-5 flex-wrap justify-center">
              {[...secretWord].map((letter, index) => (
                <input key={index} type="text" readOnly value={guessedLetters.includes(letter) ? letter.toUpperCase() : ""} className="w-24 h-24 text-center bg-slate-700 rounded-lg text-3xl" />
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-slate-800/70 border border-slate-700 p-8 shadow-xl flex flex-col gap-6">
          <div>
            <p className="text-slate-400 uppercase text-sm tracking-wider">
              Max Attempts
            </p>
            <span className="text-5xl font-bold text-emerald-400">
              {maxAttempts}
            </span>
          </div>

          <div>
            <p className="text-slate-400 uppercase text-sm tracking-wider mb-2">
              Wrong Letters
            </p>

            <div className="min-h-12.5 rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-lg text-red-400 break-all">
              {
                wrongLetters.map((letter, index) => (
                  <span key={letter} className="wrong-letters">
                    {letter.toUpperCase()}
                    {index < wrongLetters.length - 1 && ", "}
                  </span>
                ))
              }
            </div>
          </div>
          {(maxAttempts === 0 || winner) && (
            <button
              onClick={handleReset}
              className="mt-auto rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-white hover:bg-emerald-600 transition"
            >
              New Game
            </button>
          )}

        </section>
      </div>

      <section className="mt-10 w-full max-w-5xl">
        <div className="keyboard grid grid-cols-7 sm:grid-cols-9 md:grid-cols-13 gap-3 justify-center">
          {alphabet.map((letter) => (
            <button disabled={!enable} key={letter} onClick={() => handleProcessLetter(letter)} onKeyUp={() => handleProcessLetter(letter)}
              className="h-12 w-12 rounded-lg bg-amber-400 text-slate-900 font-bold hover:bg-amber-300 transition disabled:bg-slate-600 disabled:cursor-not-allowed mx-auto" >
              {letter.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      <ToastContainer />
    </main>
  );
}

export default App
