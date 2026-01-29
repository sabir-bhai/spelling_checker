
import { useState, useEffect } from "react";
import WORDS_A from "./assets/A_Word.js";
import WORDS_B from "./assets/B_Word.js";
import WORDS_C from "./assets/C_Word.js";
import WORDS_D from "./assets/D_Word.js";
import WORDS_E from "./assets/E_Word.js";
import WORDS_F from "./assets/F_Word.js";
import WORDS_G from "./assets/G_Word.js";
import WORDS_H from "./assets/H_Word.js";
import WORDS_I from "./assets/I_Word.js";
import WORDS_J from "./assets/J_Word.js";
import WORDS_K from "./assets/K_Word.js";
import WORDS_L from "./assets/L_Word.js";
import WORDS_M from "./assets/M_Word.js";
import WORDS_N from "./assets/N_Word.js";
import WORDS_O from "./assets/O_Word.js";
import WORDS_P from "./assets/P_Word.js";
import WORDS_Q from "./assets/Q_Word.js";
import WORDS_R from "./assets/R_Word.js";
import WORDS_S from "./assets/S_Word.js";
import WORDS_T from "./assets/T_Word.js";
import WORDS_U from "./assets/U_Word.js";
import WORDS_V from "./assets/V_Word.js";
import WORDS_W from "./assets/W_Word.js";
import WORDS_Y from "./assets/Y_Word.js";

function App() {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [wordList, setWordList] = useState([]);
  const [showSpelling, setShowSpelling] = useState(false);

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const wordsByLetter = {
    A: WORDS_A,
    B: WORDS_B,
    C: WORDS_C,
    D: WORDS_D,
    E: WORDS_E,
    F: WORDS_F,
    G: WORDS_G,
    H: WORDS_H,
    I: WORDS_I,
    J: WORDS_J,
    K: WORDS_K,
    L: WORDS_L,
    M: WORDS_M,
    N: WORDS_N,
    O: WORDS_O,
    P: WORDS_P,
    Q: WORDS_Q,
    R: WORDS_R,
    S: WORDS_S,
    T: WORDS_T,
    U: WORDS_U,
    V: WORDS_V,
    W: WORDS_W,
    Y: WORDS_Y,
  };

  // Load saved progress on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem("spellingProgress");
    if (savedProgress) {
      const { letter, index } = JSON.parse(savedProgress);
      if (letter && wordsByLetter[letter]) {
        setSelectedLetter(letter);
        setWordList(wordsByLetter[letter]);
        setCurrentWordIndex(index || 0);
      }
    }
  }, []);

  // Save progress whenever letter or index changes
  useEffect(() => {
    if (selectedLetter) {
      localStorage.setItem(
        "spellingProgress",
        JSON.stringify({ letter: selectedLetter, index: currentWordIndex })
      );
    }
  }, [selectedLetter, currentWordIndex]);

  const handleLetterClick = (letter) => {
    const words = wordsByLetter[letter];
    if (words) {
      setWordList(words);
      setSelectedLetter(letter);
      setCurrentWordIndex(0);
      setUserInput("");
      setFeedback("");
      setShowSpelling(false);
    }
  };

  const handleBackToLetters = () => {
    setSelectedLetter(null);
    setCurrentWordIndex(0);
    setUserInput("");
    setFeedback("");
    setWordList([]);
    setShowSpelling(false);
    localStorage.removeItem("spellingProgress");
  };

  const handleCheckSpelling = () => {
    const currentWord = wordList[currentWordIndex];
    if (userInput.toLowerCase().trim() === currentWord.word.toLowerCase()) {
      setFeedback("correct");
      setTimeout(() => {
        if (currentWordIndex < wordList.length - 1) {
          setCurrentWordIndex(currentWordIndex + 1);
          setUserInput("");
          setFeedback("");
          setShowSpelling(false);
        } else {
          // All words completed
          handleBackToLetters();
        }
      }, 1000);
    } else {
      setFeedback("wrong");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleCheckSpelling();
    }
  };

  const currentWord = wordList[currentWordIndex];
  const progress =
    wordList.length > 0 ? ((currentWordIndex + 1) / wordList.length) * 100 : 0;

  // Letter Selection Screen
  if (!selectedLetter) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full">
          {/* Header */}
          <div className="flex items-center justify-center mb-8">
            <div className="bg-blue-600 rounded-2xl p-3 mr-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              Spelling Practice
            </h1>
          </div>

          {/* Subtitle */}
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Select a Letter
            </h2>
            <p className="text-gray-500">
              Choose a letter to practice words starting with it
            </p>
          </div>

          {/* Letter Grid */}
          <div className="grid grid-cols-6 gap-3">
            {letters.map((letter) => (
              <button
                key={letter}
                onClick={() => handleLetterClick(letter)}
                disabled={!wordsByLetter[letter]}
                className={`aspect-square rounded-2xl text-white font-bold text-xl transition-all duration-200 ${
                  wordsByLetter[letter]
                    ? "bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl cursor-pointer"
                    : "bg-gray-300 cursor-not-allowed opacity-50"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Practice Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full">
        {/* Header */}
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-600 rounded-2xl p-3 mr-4">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800">
            Spelling Practice
          </h1>
        </div>

        {/* Back Button */}
        <button
          onClick={handleBackToLetters}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Letters
        </button>

        {/* Progress */}
        <div className="text-center mb-4">
          <p className="text-gray-600 mb-2">
            Word {currentWordIndex + 1} of {wordList.length}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-blue-600 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 mt-8">
          <p className="text-gray-600 text-center mb-4 uppercase tracking-wide text-sm font-semibold">
            Spell This Word
          </p>

          {/* Bengali Pronunciation */}
          <div className="text-center mb-6">
            <p className="text-5xl md:text-6xl font-bold text-gray-800 mb-3">
              {currentWord?.pronounce}
            </p>
            {currentWord?.meaning && (
              <p className="text-xl text-gray-600">{currentWord.meaning}</p>
            )}
          </div>

          {/* Show/Hide Spelling Hint */}
          <div className="mb-4">
            <button
              onClick={() => setShowSpelling(!showSpelling)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-amber-50 hover:bg-amber-100 border-2 border-amber-300 rounded-xl text-amber-700 font-medium transition-all duration-200"
            >
              {showSpelling ? (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  </svg>
                  Hide Spelling
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  Show Spelling
                </>
              )}
            </button>

            {/* Revealed Spelling */}
            {showSpelling && (
              <div className="mt-3 p-4 bg-amber-100 border-2 border-amber-300 rounded-xl text-center">
                <p className="text-sm text-amber-600 mb-1">Correct Spelling:</p>
                <p className="text-2xl font-bold text-amber-800 tracking-wide">
                  {currentWord?.word}
                </p>
              </div>
            )}
          </div>

          {/* Input Field */}
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type the English spelling..."
            className="w-full px-6 py-4 border-2 border-blue-300 rounded-xl text-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all mb-4"
          />

          {/* Check Button */}
          <button
            onClick={handleCheckSpelling}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95"
          >
            Check Spelling
          </button>

          {/* Feedback */}
          {feedback && (
            <div
              className={`mt-6 text-center text-xl font-bold ${
                feedback === "correct" ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback === "correct" ? "✓ Correct!" : "✗ Wrong, try again"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
