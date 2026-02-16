'use client';

import { useState, useEffect } from 'react';

export default function MouseAura() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [isVisible]);

    return (
        <div
            className="fixed pointer-events-none z-50 transition-opacity duration-500"
            style={{
                left: mousePos.x,
                top: mousePos.y,
                transform: 'translate(-50%, -50%)',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(60, 100, 255, 0.10) 0%, rgba(255,255,255,0) 70%)',
                mixBlendMode: 'screen',
                opacity: isVisible ? 1 : 0
            }}
        />
    );
}
