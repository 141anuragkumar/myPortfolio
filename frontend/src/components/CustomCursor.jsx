import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
    if (!isDesktop) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mx = 0, my = 0, gx = 0, gy = 0;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`;
      }
    };
    window.addEventListener('mousemove', move);

    let raf;
    const animateGlow = () => {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      if (glowRef.current) glowRef.current.style.transform = `translate(${gx}px, ${gy}px)`;
      raf = requestAnimationFrame(animateGlow);
    };
    raf = requestAnimationFrame(animateGlow);

    const growTargets = 'a, button, [role="button"], input, textarea, select';
    const onOver = (e) => {
      if (e.target.closest?.(growTargets)) dotRef.current?.classList.add('scale-[2.4]', 'bg-white/80');
    };
    const onOut = (e) => {
      if (e.target.closest?.(growTargets)) dotRef.current?.classList.remove('scale-[2.4]', 'bg-white/80');
    };
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-xl"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.35), transparent 70%)' }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-transform duration-150 ease-out"
      />
    </>
  );
}
