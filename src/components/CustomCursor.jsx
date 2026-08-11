import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [particles, setParticles] = useState([]);

  // Spring physics for smooth fluid cursor motion
  const cursorX = useSpring(-100, { stiffness: 800, damping: 45 });
  const cursorY = useSpring(-100, { stiffness: 800, damping: 45 });

  const ringX = useSpring(-100, { stiffness: 220, damping: 24 });
  const ringY = useSpring(-100, { stiffness: 220, damping: 24 });

  useEffect(() => {
    // Disable custom cursor on touch/coarse devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    setIsVisible(true);

    const onMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      ringX.set(e.clientX);
      ringY.set(e.clientY);

      // Randomly spawn subtle drifting ember sparks on cursor motion
      if (Math.random() < 0.25) {
        const newParticle = {
          id: Date.now() + Math.random(),
          x: e.clientX + (Math.random() - 0.5) * 12,
          y: e.clientY + (Math.random() - 0.5) * 12,
          size: Math.random() * 3 + 1.5,
        };
        setParticles((prev) => [...prev.slice(-15), newParticle]);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    // Detect clickable elements for hover expansion effect
    const onMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.closest('button') ||
        target.closest('a') ||
        target.closest('.group') ||
        target.getAttribute('role') === 'button'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const onMouseLeaveWindow = () => setIsVisible(false);
    const onMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    document.addEventListener('mouseenter', onMouseEnterWindow);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseenter', onMouseEnterWindow);
    };
  }, [cursorX, cursorY, ringX, ringY]);

  // Cleanup old ember particles
  useEffect(() => {
    if (particles.length === 0) return;
    const timeout = setTimeout(() => {
      setParticles((prev) => prev.slice(1));
    }, 450);
    return () => clearTimeout(timeout);
  }, [particles]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden select-none">
      
      {/* 1. Drifting Ember Sparks Trail */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0.8, scale: 1, y: 0 }}
          animate={{ opacity: 0, scale: 0.2, y: -18 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
          }}
          className="fixed rounded-full bg-[#E10600] shadow-[0_0_8px_#E10600] -translate-x-1/2 -translate-y-1/2"
        />
      ))}

      {/* 2. Outer Katana Reticle Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: isClicked ? 0.75 : isHovered ? 1.8 : 1,
          backgroundColor: isHovered ? 'rgba(225, 6, 0, 0.12)' : 'rgba(225, 6, 0, 0)',
          borderColor: isHovered ? '#E10600' : 'rgba(225, 6, 0, 0.5)',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed w-9 h-9 border border-[#E10600]/50 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(225,6,0,0.3)] backdrop-blur-[0.5px]"
      />

      {/* 3. Core Crimson Ember Dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: isClicked ? 1.4 : isHovered ? 1.3 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed w-2.5 h-2.5 bg-[#E10600] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#E10600] border border-white/80"
      />

    </div>
  );
};

export default CustomCursor;
