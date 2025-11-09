import { useEffect, useState, useRef } from 'react';

export default function useTypewriter(words, { typingSpeed = 100, deletingSpeed = 50, pauseMs = 1000 } = {}) {
  const [index, setIndex] = useState(0); // word index
  const [subIndex, setSubIndex] = useState(0); // character index
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState('');
  const timeoutRef = useRef(null);

  useEffect(() => {
    const currentWord = words[index % words.length];
    // typing
    if (!deleting && subIndex <= currentWord.length) {
      timeoutRef.current = setTimeout(() => {
        setText(currentWord.slice(0, subIndex));
        setSubIndex(s => s + 1);
      }, typingSpeed);
      return () => clearTimeout(timeoutRef.current);
    }

    // pause at full word
    if (!deleting && subIndex === currentWord.length + 1) {
      timeoutRef.current = setTimeout(() => {
        setDeleting(true);
        setSubIndex(s => s - 1);
      }, pauseMs);
      return () => clearTimeout(timeoutRef.current);
    }

    // deleting
    if (deleting && subIndex >= 0) {
      timeoutRef.current = setTimeout(() => {
        setText(currentWord.slice(0, subIndex));
        setSubIndex(s => s - 1);
      }, deletingSpeed);
      return () => clearTimeout(timeoutRef.current);
    }

    // move to next word
    if (deleting && subIndex < 0) {
      setDeleting(false);
      setIndex(i => (i + 1) % words.length);
      setSubIndex(0);
    }
  }, [words, index, subIndex, deleting, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}
