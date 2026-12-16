import { useEffect, useState } from "react";
import "./Letter.css";

const LETTER_TEXT = `Happy Birthday to my bestest best friend! 😚❤️🥹

I still remember the day we met in 6th standard. I never thought that one day you would become such an important part of my life.

You are the one who understands my feelings without me saying anything. You always support me, motivate me and correct me whenever I'm wrong. You know how to make me feel better even when I don't say what's bothering me.

I'm so lucky to have you in my life. Thank you for being so sweet, caring and understanding. I may not tell you every day, but I love you so much and you mean a lot to me.

I wish you all the happiness in the world. I hope we stay best friends forever. No matter what happens, you'll always have a special place in my heart.

Love you so muchhh! ❤️🫂`;

const CLOSING_LINE = "Love you bestiee..";

export default function Letter({ onNext, onRestart }) {
  const [typedText, setTypedText] = useState("");
  const [finished, setFinished] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (finished) return;

    let position = 0;

    const timer = window.setInterval(() => {
      position += 1;
      setTypedText(LETTER_TEXT.slice(0, position));

      if (position >= LETTER_TEXT.length) {
        window.clearInterval(timer);
        setFinished(true);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [finished]);

  const skipTyping = () => {
    setTypedText(LETTER_TEXT);
    setFinished(true);
  };

  return (
    <main className="page letter-page">
      <section className="letter-card">
        <p className="letter-eyebrow">A LITTLE SOMETHING FROM ME</p>

        <h1 className="script letter-heading">A Letter From My Heart 💌</h1>

        <div className="letter-paper">
          <div className="letter-copy">
            {typedText}
            {!finished && <span className="letter-cursor">|</span>}
          </div>
        </div>

        {!finished && (
          <button className="btn letter-skip" onClick={skipTyping}>
            Skip the typing ✨
          </button>
        )}

        {finished && (
          <div className="letter-finale">
            <div className="letter-confetti" aria-hidden="true">
              {Array.from({ length: 28 }, (_, i) => (
                <span
                  key={i}
                  style={{
                    "--i": i,
                    "--x": `${(i * 37) % 100}%`,
                    "--delay": `${(i % 8) * 0.12}s`,
                  }}
                >
                  {i % 3 === 0 ? "♥" : i % 3 === 1 ? "✦" : "•"}
                </span>
              ))}
            </div>

            <div className="final-heart" aria-label="A beating heart">
              💗
            </div>

            <p className="letter-closing">{CLOSING_LINE}</p>

            <p className="letter-signature">
              Forever yours,
              <br />
              <span>Dhanya </span>
            </p>

            <div className="letter-actions">
              <button className="btn" onClick={onNext}>
                Back to my gifts
              </button>

              <button
                className="btn letter-replay"
                onClick={() => setShowConfirm(true)}
              >
                Replay from the start ↻
              </button>
            </div>
          </div>
        )}
      </section>

      {showConfirm && (
        <div
          className="letter-modal-backdrop"
          onClick={() => setShowConfirm(false)}
        >
          <section
            className="letter-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="restart-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="letter-modal-heart">💗</div>

            <h2 id="restart-title">Start our story again?</h2>

            <p>
              Are you sure you want to replay everything from the beginning?
            </p>

            <div className="letter-modal-actions">
              <button
                className="btn"
                onClick={() => {
                  setShowConfirm(false);
                  onRestart();
                }}
              >
                Yes, start again
              </button>

              <button
                className="btn letter-replay"
                onClick={() => setShowConfirm(false)}
              >
                Not yet
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
