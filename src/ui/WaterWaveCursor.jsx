import React, { useEffect, useRef } from 'react';

const WaterWaveCursor = ({ isDayMode }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let ripples = [];
        let lastPos = { x: 0, y: 0 };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const addRipple = (x, y, maxRadius = 65, speed = 1.6, lineWidth = 2) => {
            ripples.push({ x, y, radius: 4, maxRadius, speed, alpha: 0.75, lineWidth });
        };

        const handleMouseMove = (e) => {
            const dist = Math.hypot(e.clientX - lastPos.x, e.clientY - lastPos.y);
            if (dist > 18) {
                addRipple(e.clientX, e.clientY, 55, 1.4, 1.5);
                lastPos = { x: e.clientX, y: e.clientY };
            }
        };

        const handleClick = (e) => {
            addRipple(e.clientX, e.clientY, 120, 2.6, 2.5);
            setTimeout(() => addRipple(e.clientX, e.clientY, 95, 2.2, 1.8), 90);
            setTimeout(() => addRipple(e.clientX, e.clientY, 70, 1.8, 1.2), 180);
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('click', handleClick);

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = ripples.length - 1; i >= 0; i--) {
                const r = ripples[i];
                r.radius += r.speed;
                r.alpha -= 0.015;

                if (r.alpha <= 0 || r.radius >= r.maxRadius) {
                    ripples.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
                ctx.strokeStyle = isDayMode
                    ? `rgba(2, 132, 199, ${r.alpha})`
                    : `rgba(34, 211, 238, ${r.alpha})`;
                ctx.lineWidth = r.lineWidth;
                ctx.stroke();

                if (r.radius > 14) {
                    ctx.beginPath();
                    ctx.arc(r.x, r.y, r.radius - 10, 0, Math.PI * 2);
                    ctx.strokeStyle = isDayMode
                        ? `rgba(56, 189, 248, ${r.alpha * 0.5})`
                        : `rgba(103, 232, 249, ${r.alpha * 0.45})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };
        render();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('click', handleClick);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isDayMode]);

    return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50" />;
};

export default WaterWaveCursor;