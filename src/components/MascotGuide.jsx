import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import senangImg from '../assets/mascot/mascot-senang.png';
import kagetImg from '../assets/mascot/mascot-kaget.png';
import sedihImg from '../assets/mascot/mascot-sedih.png';
import berpikirImg from '../assets/mascot/mascot-berpikir.png';
import banggaImg from '../assets/mascot/mascot-bangga.png';

const MASCOT_IMAGES = {
  senang: senangImg,
  kaget: kagetImg,
  sedih: sedihImg,
  berpikir: berpikirImg,
  bangga: banggaImg
};

export default function MascotGuide({
  expression = 'senang',
  message = '',
  celebrate = false
}) {
  const prevCelebrateRef = useRef(false);

  useEffect(() => {
    if (celebrate && !prevCelebrateRef.current) {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.65 }
        });
      } catch {
        // ignore confetti error
      }
    }
    prevCelebrateRef.current = celebrate;
  }, [celebrate]);

  const imgSrc = MASCOT_IMAGES[expression] || MASCOT_IMAGES.senang;

  return (
    <div className={`mascot-guide mascot-state-${expression}`}>
      <div className="mascot-avatar-wrap">
        {expression === 'berpikir' && (
          <span className="mascot-thinking-dots" aria-hidden="true">
            ...
          </span>
        )}
        <img
          src={imgSrc}
          alt={`Karakter host ekspresi ${expression}`}
          className="mascot-image"
        />
      </div>

      {message && (
        <div className="mascot-bubble" role="status">
          {message}
        </div>
      )}
    </div>
  );
}