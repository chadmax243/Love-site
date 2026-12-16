import { useState } from "react";
import "./VideoMessage.css";

const images = [
  "/images/photo1.jpeg",
  "/images/photo2.jpeg",
  "/images/photo3.jpeg",
];

export default function VideoMessage({ onNext, onRestart }) {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <main className="page video-page">
      <section className="card video-card">
        <span className="video-sticker">♡ made with love ♡</span>

        <h1 className="script">A little message for you</h1>

        <p className="caption">Every picture holds a little memory 🎀</p>

        <div className="video-frame">
          <div className="video-frame-inner">
            <img
              className="love-slideshow"
              src={images[currentImage]}
              alt={`Memory ${currentImage + 1}`}
            />
          </div>

          <span className="frame-heart heart-one">♥</span>
          <span className="frame-heart heart-two">♡</span>
          <span className="frame-sparkle sparkle-one">✧</span>
          <span className="frame-sparkle sparkle-two">✦</span>
        </div>

        <div className="slideshow-controls">
          <button className="slide-arrow" onClick={previousImage}>
            ❮
          </button>

          <div className="slide-dots">
            {images.map((_, index) => (
              <button
                key={index}
                className={`slide-dot ${currentImage === index ? "active" : ""}`}
                onClick={() => setCurrentImage(index)}
                aria-label={`Show picture ${index + 1}`}
              />
            ))}
          </div>

          <button className="slide-arrow" onClick={nextImage}>
            ❯
          </button>
        </div>

        <p className="slide-count">
          {currentImage + 1} / {images.length} ♡
        </p>

        <div className="video-note">
          <p className="script">Save a little place for me in your heart ♡</p>
        </div>

        <button className="btn video-btn" onClick={onNext}>
          Read your letter 💌
        </button>

        <button className="video-back" onClick={onRestart}>
          Start again ↺
        </button>
      </section>
    </main>
  );
}
