import React, { useEffect, useState } from 'react';
import { Fab, Zoom, useScrollTrigger } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';

interface ScrollToTopButtonProps {
  /** Element to scroll; defaults to the window. */
  target?: HTMLElement | null;
  threshold?: number;
}

/** Floating "go to top" button — appears after scrolling, smooth-scrolls to top. */
const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ threshold = 320 }) => {
  // useScrollTrigger covers window scroll; keep a manual fallback for safety.
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold });
  const [manualVisible, setManualVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setManualVisible(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  const visible = trigger || manualVisible;

  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <Zoom in={visible}>
      <Fab
        color="primary"
        size="medium"
        aria-label="Scroll back to top"
        onClick={handleClick}
        sx={{
          position: 'fixed',
          bottom: { xs: 16, sm: 24 },
          right: { xs: 16, sm: 24 },
          zIndex: (t) => t.zIndex.tooltip + 1,
          boxShadow: '0 8px 24px rgba(16,24,40,0.28)',
        }}
      >
        <KeyboardArrowUp />
      </Fab>
    </Zoom>
  );
};

export default ScrollToTopButton;
