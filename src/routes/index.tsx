import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, RotateCcw, Share2, Sparkles, Zap } from "lucide-react";

import {
  calculateScore,
  getPersonalityRank,
  quizQuestions,
  shuffleQuestions,
  type AnswerOption,
  type QuizQuestion,
} from "@/lib/quiz";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "BRAIN DAMAGE 🔞 — The Adult Personality Quiz" },
      {
        name: "description",
        content:
          "Ten questions. One deeply questionable personality report. Take the 18+ adult quiz and meet your romantic chaos score.",
      },
      { property: "og:title", content: "BRAIN DAMAGE 🔞 — The Adult Personality Quiz" },
      {
        property: "og:description",
        content: "Ten questions. One deeply questionable personality report.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

type Screen = "intro" | "quiz" | "result";

const confettiPieces = Array.from({ length: 32 }, (_, index) => index);

function Index() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [questions, setQuestions] = useState<QuizQuestion[]>(quizQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<AnswerOption | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [shareMessage, setShareMessage] = useState("");

  const startQuiz = () => {
    setQuestions(shuffleQuestions(quizQuestions));
    setCurrentIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinalScore(null);
    setShareMessage("");
    setScreen("quiz");
  };

  const continueQuiz = () => {
    if (!selected) return;

    const updatedAnswers = [...answers, selected.points];
    setAnswers(updatedAnswers);

    if (currentIndex === questions.length - 1) {
      setFinalScore(calculateScore(updatedAnswers));
      setScreen("result");
      return;
    }

    setCurrentIndex((index) => index + 1);
    setSelected(null);
  };

  const shareResult = async () => {
    if (finalScore === null) return;
    const rank = getPersonalityRank(finalScore);
    const message = `I scored ${finalScore}%: ${rank.name}. Take the BRAIN DAMAGE adult quiz.`;

    try {
      if (navigator.share) {
        await navigator.share({ title: "BRAIN DAMAGE 🔞", text: message, url: window.location.href });
        setShareMessage("Shared. Regretfully iconic.");
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${message} ${window.location.href}`);
        setShareMessage("Result copied. Go be a problem.");
      } else {
        setShareMessage("Sharing is unavailable here. Screenshot your damage.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareMessage("Share failed. Screenshot this glorious mess instead.");
    }
  };

  const rank = finalScore === null ? null : getPersonalityRank(finalScore);
  const activeQuestion = questions[currentIndex];
  const progress = ((currentIndex + (selected ? 1 : 0)) / quizQuestions.length) * 100;

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <div className="site-frame">
        <header className="topbar">
          <a className="wordmark" href="/" aria-label="BRAIN DAMAGE home">
            <span className="wordmark-icon" aria-hidden="true">BD</span>
            <span>BRAIN DAMAGE</span>
          </a>
          <span className="age-badge"><span className="age-dot" /> 18+ ONLY</span>
        </header>

        {screen === "intro" && (
          <section className="intro-stage" aria-labelledby="page-title">
            <div className="intro-copy">
              <div className="eyebrow"><Sparkles size={14} /> THE ROMANTIC CHAOS AUDIT</div>
              <div className="mascot-orbit" aria-hidden="true">
                <span className="orbit orbit-a" />
                <span className="orbit orbit-b" />
                <span className="mascot-face">🫠</span>
                <span className="orbit-emoji orbit-emoji-one">💘</span>
                <span className="orbit-emoji orbit-emoji-two">🧠</span>
              </div>
              <h1 id="page-title" className="display-title">
                BRAIN<br /><span>DAMAGE</span><sup>🔞</sup>
              </h1>
              <p className="intro-lede">Your love life called.<br className="mobile-break" /> It wants plausible deniability.</p>
              <p className="intro-description">
                Ten questions. Three choices. One suspiciously accurate report about your dating
                decisions, emotional side quests, and talent for making a simple text weird.
              </p>
              <button className="primary-button start-button" onClick={startQuiz}>
                <Zap size={17} fill="currentColor" />
                START THE DAMAGE
                <ArrowRight size={17} />
              </button>
              <div className="intro-footnote">
                <span><Check size={13} /> No sign-up</span>
                <span><Check size={13} /> No data saved</span>
                <span><Check size={13} /> All jokes, no judgment</span>
              </div>
            </div>

            <div className="intro-bottomline">
              <span>10 QUESTIONS <i>✳</i> 11 POSSIBLE PERSONALITIES</span>
              <span className="bottomline-tag">PROCEED WITH SELF-AWARENESS</span>
            </div>
          </section>
        )}

        {screen === "quiz" && activeQuestion && (
          <section className="quiz-stage" aria-labelledby="question-title">
            <div className="quiz-meta-row">
              <span className="round-label"><span className="live-dot" /> LIVE DIAGNOSIS</span>
              <span className="question-count">{String(currentIndex + 1).padStart(2, "0")} <span>/ {quizQuestions.length}</span></span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="question-card" key={activeQuestion.id}>
              <div className="question-category">{activeQuestion.category}</div>
              <div className="question-number">QUESTION {String(currentIndex + 1).padStart(2, "0")}</div>
              <h2 id="question-title" className="question-title">{activeQuestion.prompt}</h2>
              <p className="question-hint">{activeQuestion.hint}</p>

              <div className="answer-list" aria-label="Answer choices">
                {activeQuestion.options.map((option, optionIndex) => {
                  const isSelected = selected?.id === option.id;
                  return (
                    <button
                      key={option.id}
                      className={`answer-option${isSelected ? " is-selected" : ""}`}
                      onClick={() => setSelected(option)}
                      aria-pressed={isSelected}
                    >
                      <span className="answer-index">0{optionIndex + 1}</span>
                      <span className="answer-label">{option.label}</span>
                      <span className="answer-emoji" aria-hidden="true">{option.emoji}</span>
                    </button>
                  );
                })}
              </div>

              <div className={`reaction-slot${selected ? " reaction-visible" : ""}`} aria-live="polite">
                {selected ? (
                  <>
                    <span className="reaction-icon" aria-hidden="true">{selected.reactionEmoji}</span>
                    <span>{selected.reaction}</span>
                  </>
                ) : (
                  <span className="reaction-placeholder">Choose wisely. Or at least entertainingly.</span>
                )}
              </div>

              <button
                className="primary-button next-button"
                onClick={continueQuiz}
                disabled={!selected}
              >
                {currentIndex === questions.length - 1 ? "REVEAL MY DAMAGE" : "LOCK IT IN"}
                <ArrowRight size={17} />
              </button>
            </div>

            <p className="quiz-disclaimer">An extremely unserious quiz for adults. Please do not cite it in court.</p>
          </section>
        )}

        {screen === "result" && finalScore !== null && rank && (
          <section className="result-stage" aria-labelledby="result-title">
            {finalScore === 100 && (
              <div className="confetti-layer" aria-hidden="true">
                {confettiPieces.map((piece) => (
                  <span
                    className="confetti-piece"
                    key={piece}
                    style={{
                      left: `${(piece * 37) % 100}%`,
                      animationDelay: `${(piece % 9) * 0.11}s`,
                    }}
                  />
                ))}
              </div>
            )}
            <div className="result-topline"><Sparkles size={15} /> YOUR OFFICIAL, TOTALLY UNOFFICIAL RESULT</div>
            <div className="result-score-wrap">
              <span className="score-caption">ROMANTIC CHAOS INDEX</span>
              <div className="score-number">{finalScore}<span>%</span></div>
              <div className="score-meter" aria-label={`Score ${finalScore} percent`}>
                <span style={{ width: `${finalScore}%` }} />
              </div>
            </div>
            <div className="result-card" key={rank.name}>
              <div className="result-emoji" aria-hidden="true">{rank.emoji}</div>
              <div className="rank-kicker">YOUR PERSONALITY RANK</div>
              <h1 id="result-title" className="rank-title">{rank.name}</h1>
              <p className="rank-description">{rank.description}</p>
              <div className="roast-divider"><span /> THE LOVING ROAST <span /></div>
              <p className="rank-roast">“{rank.roast}”</p>
            </div>

            <div className="result-actions">
              <button className="primary-button replay-button" onClick={startQuiz}>
                <RotateCcw size={16} /> PLAY AGAIN
              </button>
              <button className="secondary-button" onClick={shareResult}>
                <Share2 size={16} /> SHARE RESULT
              </button>
            </div>
            <p className="share-message" aria-live="polite">{shareMessage || "Your diagnosis is not peer-reviewed. Your friends may still agree."}</p>
          </section>
        )}

        <footer className="site-footer">
          <span>MADE OF PIXELS & QUESTIONABLE PATTERNS</span>
          <span>CONSENT IS HOT. COMMUNICATION IS HOTTER.</span>
        </footer>
      </div>
    </main>
  );
}
