import { useEffect, useRef, useState } from 'react';

export default function YarnIntro({ onComplete }) {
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

    let width = 0, height = 0, dpr = 1;
    let raf = 0;
    let finishTimer = 0;
    let disposed = false;
    const resize = () => {
      dpr = 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const start = performance.now();
    const arrivalDuration = 3150;
    const loadingDuration = 2000;
    const wipeDuration = 800;
    const duration = arrivalDuration + loadingDuration + wipeDuration;
    const red = '#c7192b';
    const darkRed = '#7d0d19';
    const easeOut = value => 1 - Math.pow(1 - value, 3);
    const easeInOut = value => value < .5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;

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

    let ballTexture = null;
    let textureRadius = 0;

    function buildBallTexture(radius) {
      const pad = Math.ceil(radius * .42);
      const size = Math.ceil((radius + pad) * 2);
      const ballCanvas = document.createElement('canvas');
      ballCanvas.width = size;
      ballCanvas.height = size;
      const ballCtx = ballCanvas.getContext('2d');
      const cx = size / 2, cy = size / 2;
      ballCtx.shadowColor = 'rgba(0,0,0,.42)';
      ballCtx.shadowBlur = 20;
      ballCtx.shadowOffsetY = 9;
      const gradient = ballCtx.createRadialGradient(cx-radius*.32, cy-radius*.4, radius*.08, cx, cy, radius*1.12);
      gradient.addColorStop(0, '#f0444d');
      gradient.addColorStop(.52, red);
      gradient.addColorStop(1, darkRed);
      ballCtx.fillStyle = gradient;
      ballCtx.beginPath();
      ballCtx.arc(cx, cy, radius, 0, Math.PI*2);
      ballCtx.fill();
      ballCtx.shadowColor = 'transparent';
      ballCtx.save();
      ballCtx.beginPath();
      ballCtx.arc(cx, cy, radius*.985, 0, Math.PI*2);
      ballCtx.clip();
      for (let k = -7; k <= 7; k++) {
        const offset = k * radius * .19;
        ballCtx.beginPath();
        ballCtx.ellipse(cx, cy + offset*.12, radius*(.48 + Math.abs(k)*.035), radius*(.22 + Math.abs(k)*.018), k*.105, -.95, Math.PI*1.08);
        ballCtx.strokeStyle = k % 2 ? 'rgba(255,105,110,.78)' : 'rgba(91,5,17,.48)';
        ballCtx.lineWidth = Math.max(1.2, radius*.045);
        ballCtx.lineCap = 'round';
        ballCtx.stroke();
      }
      for (let k = 0; k < 5; k++) {
        ballCtx.beginPath();
        ballCtx.ellipse(cx, cy, radius*(.22 + k*.13), radius*(.82 - k*.075), k*.42, -.2, Math.PI*1.25);
        ballCtx.strokeStyle = k%2 ? 'rgba(255,130,132,.55)' : 'rgba(95,6,18,.42)';
        ballCtx.lineWidth = Math.max(1, radius*.032);
        ballCtx.stroke();
      }
      ballCtx.restore();
      return { canvas: ballCanvas, radius, cx, cy };
    }

    function drawBall(x, y, radius, rotation) {
      const maxRadius = Math.max(34, Math.min(82, Math.min(width, height)*.105));
      if (!ballTexture || textureRadius !== maxRadius) {
        ballTexture = buildBallTexture(maxRadius);
        textureRadius = maxRadius;
      }
      const scale = radius / maxRadius;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(scale, scale);
      ctx.drawImage(ballTexture.canvas, -ballTexture.cx, -ballTexture.cy);
      ctx.restore();
      return [x + radius*.72, y + radius*.42];
    }

    function frame(now) {
      if (disposed) return;
      const elapsed = now - start;
      const motionElapsed = Math.min(elapsed, arrivalDuration);
      const progress = Math.max(0, Math.min(1, (elapsed - arrivalDuration) / loadingDuration));
      const travel = easeInOut(Math.min(1, elapsed / arrivalDuration));
      const eased = easeOut(Math.min(1, elapsed / arrivalDuration));
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#10100f';
      ctx.fillRect(0, 0, width, height);

      const radius = Math.max(34, Math.min(82, Math.min(width, height)*.105)) * (1 - .18*eased);
      const startX = width * .17;
      const travelX = width * .48 * travel;
      const x = startX + travelX;
      const y = height*(.52 - .025*Math.sin(eased*Math.PI));
      const rollAngle = travelX / Math.max(radius, 1) * .92;
      const tail = drawBall(x, y, radius, rollAngle);

      const threadLength = Math.max(0, (width*.9 + height*.35) * eased);
      const points = [];
      const count = 36;
      for (let i = 0; i <= count; i++) {
        const q = i/count;
        const px = tail[0] - threadLength*q;
        const py = tail[1] + Math.sin(q*9.5 + motionElapsed*.002)*Math.min(36, height*.045)*q + Math.sin(q*22)*8*q;
        points.push([px, py]);
      }
      strand(points, Math.max(2.4, radius*.075), darkRed, .95);
      strand(points.map(([px,py]) => [px,py-1.2]), Math.max(1.1, radius*.027), '#f04a53', .95);

      for (let j = 0; j < 3; j++) {
        const loopT = Math.max(0, Math.min(1, (eased - j*.16)/.84));
        if (loopT <= 0) continue;
        ctx.beginPath();
        const loopR = radius*(.55 + loopT*(1.9 + j*.34));
        for (let a = 0; a <= 24; a++) {
          const angle = a/24*Math.PI*2;
          const wobble = 1 + .08*Math.sin(angle*3 + rollAngle*.35 + j);
          const px = x + Math.cos(angle + rollAngle*.22)*(loopR*wobble);
          const py = y + Math.sin(angle + rollAngle*.22)*(loopR*.62*wobble);
          if (a===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
        }
        ctx.strokeStyle = j===0 ? 'rgba(224,35,49,.9)' : 'rgba(173,19,32,.65)';
        ctx.lineWidth = Math.max(1.8, radius*.035);
        ctx.stroke();
      }

      if (elapsed >= arrivalDuration) {
        const ringRadius = radius*.69;
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(2.5, radius*.075);
        ctx.strokeStyle = 'rgba(75, 4, 14, .78)';
        ctx.beginPath();
        ctx.arc(x, y, ringRadius, 0, Math.PI*2);
        ctx.stroke();
        ctx.strokeStyle = '#ffe4dc';
        ctx.shadowColor = 'rgba(255,225,215,.5)';
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(x, y, ringRadius, -Math.PI/2, -Math.PI/2 + Math.PI*2*progress);
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff4ee';
        ctx.font = `bold ${Math.max(12, radius*.29)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(65,0,10,.65)';
        ctx.shadowBlur = 5;
        ctx.fillText(`${Math.round(progress*100)}%`, x, y);
        ctx.restore();
      }

      const wipeProgress = Math.max(0, Math.min(1, (elapsed-arrivalDuration-loadingDuration)/wipeDuration));
      if (wipeProgress > 0) {
        const wipeRadius = Math.hypot(width, height)*easeOut(wipeProgress)*1.18;
        const wipe = ctx.createRadialGradient(x, y, wipeRadius*.08, x, y, wipeRadius);
        wipe.addColorStop(0, '#d32636');
        wipe.addColorStop(.72, '#b51220');
        wipe.addColorStop(1, '#8e0d19');
        ctx.fillStyle = wipe;
        ctx.fillRect(0, 0, width, height);
        ctx.save();
        ctx.globalAlpha = .22;
        ctx.strokeStyle = '#ff7a7e';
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

    raf = requestAnimationFrame(frame);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(finishTimer);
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
        background: '#10100f',
        opacity: fading ? 0 : 1,
        transition: 'opacity 520ms ease',
        pointerEvents: 'none'
      }}
    >
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
