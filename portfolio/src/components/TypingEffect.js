import { useState, useEffect } from "react";


function TypingEffect({
  text,
  speed = 80,
  startTyping,
  onDone,
  useStorage = true,      // NEW FLAG
  storageKey = "typed_greet"
}) {
  
  // Decide whether to check storage
  const alreadyTyped =
    useStorage && sessionStorage.getItem(storageKey) === "done";

  const [displayedText, setDisplayedText] = useState(
    alreadyTyped ? text : ""
  );
  const [currentIndex, setCurrentIndex] = useState(
    alreadyTyped ? text.length : 0
  );

  useEffect(() => {
    // Already typed in this session → show instantly
    if (alreadyTyped) {
      if (onDone) onDone();
      return;
    }

    if (!startTyping) return;

    // Finished typing
    if (currentIndex === text.length) {
      if (useStorage) {
        sessionStorage.setItem(storageKey, "done");
      }
      if (onDone) onDone();
      return;
    }

    // Typing animation
    const timeout = setTimeout(() => {
      setDisplayedText(prev => prev + text[currentIndex]);
      setCurrentIndex(prev => prev + 1);
    }, speed);

    return () => clearTimeout(timeout);

  }, [alreadyTyped, currentIndex, startTyping, speed, text, onDone, useStorage, storageKey]);

  return (
    <span>
      {displayedText}
      {!alreadyTyped && currentIndex < text.length && (
        <span className="cursor">_</span>
      )}
    </span>
  );
}

export default TypingEffect;
