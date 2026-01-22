import { useState, useEffect } from "react";

export function useTypingEffect(text: string, isHover: boolean, isVisible: boolean) {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    
    if (isHover) {
      setDisplayText(text);
      setIsDeleting(false);
      return;
    }

    const handleTyping = () => {
      if (!isDeleting) {
        if (displayText.length < text.length) {
          setDisplayText(text.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(text.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
        }
      }
    };

    const timeout = setTimeout(handleTyping, isDeleting ? 100 : 150);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, isVisible, isHover, text]);

  return displayText;
}