import React, {useState} from 'react';
import {ArrowDownCircle} from 'lucide-react';

interface PullToRefreshProps {
    children: React.ReactNode;
}

export function PullToRefresh({children}: PullToRefreshProps) {
    const [startY, setStartY] = useState(0);
    const [pulling, setPulling] = useState(false);
    const [pullDistance, setPullDistance] = useState(0);
    const threshold = 80;

    const handleTouchStart = (e: React.TouchEvent) => {
        if (window.scrollY === 0) {
            setStartY(e.touches[0].clientY);
            setPulling(true);
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!pulling) return;

        const y = e.touches[0].clientY;
        const distance = Math.max(0, y - startY);
        setPullDistance(Math.min(distance * 0.5, threshold * 1.5));

        if (distance >= threshold) {
            window.location.reload();
        }
    };

    const handleTouchEnd = () => {
        setPulling(false);
        setPullDistance(0);
    };

    return (
        <div
            className="min-h-screen"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <div
                className="flex items-center justify-center transition-transform"
                style={{
                    height: `${pullDistance}px`,
                    transform: `scale(${Math.min(pullDistance / threshold, 1)})`,
                }}
            >
                <ArrowDownCircle
                    className="text-blue-500 transition-transform"
                    style={{
                        transform: `rotate(${(pullDistance / threshold) * 180}deg)`,
                    }}
                    size={24}
                />
            </div>
            {children}
        </div>
    );
}