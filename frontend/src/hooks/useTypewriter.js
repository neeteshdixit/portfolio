import { useEffect, useState } from 'react';

export function useTypewriter(words, options = {}) {
  const { typingSpeed = 65, deletingSpeed = 42, pauseDuration = 1600 } = options;
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words?.length) {
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    const completed = text === currentWord;
    const empty = text.length === 0;

    const timeout = setTimeout(
      () => {
        if (isDeleting) {
          setText(currentWord.slice(0, text.length - 1));
          if (empty) {
            setIsDeleting(false);
            setWordIndex((value) => (value + 1) % words.length);
          }
          return;
        }

        if (completed) {
          setIsDeleting(true);
          return;
        }

        setText(currentWord.slice(0, text.length + 1));
      },
      isDeleting ? deletingSpeed : completed ? pauseDuration : typingSpeed,
    );

    return () => clearTimeout(timeout);
  }, [words, wordIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseDuration]);

  return text;
}

