import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Typewriter({ texts, typeSpeed = 80, deleteSpeed = 50, pauseDelay = 1000, startDelay = 0 }) {
  const [currentText, setCurrentText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setStarted(true);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;

    let timeout;
    const currentFullText = texts[textIndex];

    if (isDeleting) {
      const nextText = texts[(textIndex + 1) % texts.length];
      let commonPrefixLength = 0;
      
      if (textIndex !== texts.length - 1) {
        while (
          commonPrefixLength < currentFullText.length &&
          commonPrefixLength < nextText.length &&
          currentFullText[commonPrefixLength] === nextText[commonPrefixLength]
        ) {
          commonPrefixLength++;
        }
      }

      if (currentText.length > commonPrefixLength) {
        timeout = setTimeout(() => {
          setCurrentText(prev => prev.slice(0, -1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        setTextIndex(prev => (prev + 1) % texts.length);
      }
    } else {
      if (currentText.length < currentFullText.length) {
        timeout = setTimeout(() => {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
        }, typeSpeed);
      } else {
        const delay = textIndex === texts.length - 1 ? pauseDelay * 4 : pauseDelay;
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, delay);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, textIndex, texts, typeSpeed, deleteSpeed, pauseDelay, started]);

  return (
    <span>
      {currentText}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
        className="inline-block w-[3px] h-[0.9em] bg-teal-accent ml-1 align-baseline translate-y-[2px]"
      />
    </span>
  );
}
