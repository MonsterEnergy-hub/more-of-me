import { useEffect, useRef, useState } from 'react';

// Farben des Ladebildschirms. 'hell' passt zur Karten-Ansicht: gleicher Grund und gleiches Bordeaux wie die Seite.
const FARBEN = {
  dunkel: {
    grund: '#10100f', rot: '#c7192b', dunkelrot: '#7d0d19', licht: '#f0444d', glanz: '#f04a53', schatten: 'rgba(0,0,0,.5)',
    faserHell: 'rgba(255,105,110,.78)', faserHell2: 'rgba(255,130,132,.55)', schlinge: 'rgba(224,35,49,.9)', schlinge2: 'rgba(173,19,32,.65)',
    wisch: ['#d32636', '#b51220', '#8e0d19'], ringe: '#ff7a7e',
  },
  hell: {
    grund: '#f6f1e7', rot: '#7a2e2a', dunkelrot: '#5a1f1c', licht: '#a8514a', glanz: '#a04a44', schatten: 'rgba(60,20,15,.28)',
    faserHell: 'rgba(214,140,132,.75)', faserHell2: 'rgba(222,155,148,.5)', schlinge: 'rgba(122,46,42,.9)', schlinge2: 'rgba(122,46,42,.5)',
    wisch: ['#8a3732', '#7a2e2a', '#672421'], ringe: '#c98a84',
  },
};

export default function YarnIntro({ onComplete, ton = 'dunkel' }) {
  const f = FARBEN[ton];
  const canvasRef = useRef(null);
  const completeRef = useRef(onComplete);
  const [fading, setFading] = useState(false);
  completeRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      completeRef.current?.();
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      completeRef.current?.();
      return;
    }

    let w = 0, h = 0, dpr = 1;
    let raf = 0;
    let finishTimer = 0;
    let startTimer = 0;
    let disposed = false;
    let elapsed = 0;
    let previousFrame = 0;

    const resize = () => {
      dpr = 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const duration = 3150;
    const red = f.rot;
    const darkRed = f.dunkelrot;
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function strand(points, lineWidth, color, alpha = 1) {
      if (points.length < 2) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.stroke();
      ctx.restore();
    }

    function drawBall(x, y, r, rotation) {
      ctx.save();
      ctx.shadowColor = f.schatten;
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 12;
      const grad = ctx.createRadialGradient(x-r*.32, y-r*.4, r*.08, x, y, r*1.12);
      grad.addColorStop(0, f.licht);
      grad.addColorStop(.52, red);
      grad.addColorStop(1, darkRed);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI*2);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r*.985, 0, Math.PI*2);
      ctx.clip();

      for (let k = -7; k <= 7; k++) {
        const offset = k * r * .19;
        ctx.beginPath();
        ctx.ellipse(
          x + Math.sin(rotation + k*.33)*r*.13,
          y + offset*.12,
          r*(.48 + Math.abs(k)*.035),
          r*(.22 + Math.abs(k)*.018),
          rotation + k*.105,
          -.95,
          Math.PI*1.08
        );
        ctx.strokeStyle = k % 2 ? f.faserHell : 'rgba(91,5,17,.48)';
        ctx.lineWidth = Math.max(1.2, r*.045);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      for (let k = 0; k < 5; k++) {
        ctx.beginPath();
        ctx.ellipse(x, y, r*(.22 + k*.13), r*(.82 - k*.075), rotation + k*.42, -.2, Math.PI*1.25);
        ctx.strokeStyle = k%2 ? f.faserHell2 : 'rgba(95,6,18,.42)';
        ctx.lineWidth = Math.max(1, r*.032);
        ctx.stroke();
      }
      ctx.restore();
      const tailX = x + r*.72;
      const tailY = y + r*.42;
      ctx.restore();
      return [tailX, tailY];
    }

    function frame(now) {
      if (disposed) return;
      if (!previousFrame) previousFrame = now;
      // Bei ausgelastetem Main-Thread lieber kurz langsamer werden, statt Animationszeit zu überspringen.
      elapsed += Math.min(34, Math.max(0, now - previousFrame));
      previousFrame = now;
      const e = easeOut(Math.min(1, elapsed / 2250));
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = f.grund;
      ctx.fillRect(0, 0, w, h);

      const r = Math.max(34, Math.min(82, Math.min(w, h)*.105)) * (1 - .18*e);
      const x = w*(.17 + .48*e);
      const y = h*(.52 - .025*Math.sin(e*Math.PI));
      const tail = drawBall(x, y, r, elapsed*.00125);

      const threadLength = Math.max(0, (w*.9 + h*.35) * e);
      const pts = [];
      const count = 150;
      for (let i = 0; i <= count; i++) {
        const q = i/count;
        const px = tail[0] - threadLength*q;
        const py = tail[1] + Math.sin(q*9.5 + elapsed*.002)*Math.min(36, h*.045)*q + Math.sin(q*22)*8*q;
        pts.push([px, py]);
      }
      strand(pts, Math.max(2.4, r*.075), darkRed, .95);
      strand(pts.map(([px, py]) => [px, py-1.2]), Math.max(1.1, r*.027), f.glanz, .95);

      for (let j = 0; j < 3; j++) {
        const loopT = Math.max(0, Math.min(1, (e - j*.16)/.84));
        if (loopT <= 0) continue;
        ctx.beginPath();
        const loopR = r*(.55 + loopT*(1.9 + j*.34));
        for (let a = 0; a <= 100; a++) {
          const ang = a/100*Math.PI*2;
          const wobble = 1 + .12*Math.sin(ang*3 + elapsed*.002 + j);
          const px = x + Math.cos(ang + elapsed*.0008)*(loopR*wobble);
          const py = y + Math.sin(ang + elapsed*.0008)*(loopR*.62*wobble);
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = j === 0 ? f.schlinge : f.schlinge2;
        ctx.lineWidth = Math.max(1.8, r*.035);
        ctx.stroke();
      }

      const wipeT = Math.max(0, Math.min(1, (elapsed - 2350)/650));
      if (wipeT > 0) {
        const wipeRadius = Math.hypot(w, h) * easeOut(wipeT) * 1.18;
        const wipe = ctx.createRadialGradient(x, y, wipeRadius*.08, x, y, wipeRadius);
        wipe.addColorStop(0, f.wisch[0]);
        wipe.addColorStop(.72, f.wisch[1]);
        wipe.addColorStop(1, f.wisch[2]);
        ctx.fillStyle = wipe;
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.globalAlpha = .22;
        ctx.strokeStyle = f.ringe;
        ctx.lineWidth = 1;
        for (let k = 1; k <= 8; k++) {
          ctx.beginPath();
          ctx.arc(x, y, wipeRadius*k/8, 0, Math.PI*2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (elapsed < duration) {
        raf = requestAnimationFrame(frame);
      } else {
        setFading(true);
        finishTimer = window.setTimeout(() => completeRef.current?.(), 520);
      }
    }

    const beginAfterPageSettles = () => {
      // Die Animation startet erst, wenn die Website fertig geladen und der erste Render-Peak vorbei ist.
      startTimer = window.setTimeout(() => {
        requestAnimationFrame(() => {
          raf = requestAnimationFrame(frame);
        });
      }, 350);
    };
    if (document.readyState === 'complete') beginAfterPageSettles();
    else window.addEventListener('load', beginAfterPageSettles, { once: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimer);
      window.clearTimeout(startTimer);
      window.removeEventListener('load', beginAfterPageSettles);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2147483000,
        overflow: 'hidden',
        background: f.grund,
        opacity: fading ? 0 : 1,
        transition: 'opacity 520ms ease',
        pointerEvents: 'none'
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
