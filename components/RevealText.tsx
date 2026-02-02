'use client';

import { useEffect, useRef } from 'react';

export default function RevealText({
    children,
    className = '',
    delay = 0
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) {
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = textRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            const lines = element.querySelectorAll('.reveal-line-inner');
                            lines.forEach((line) => {
                                line.classList.add('revealed');
                            });

                            const underlines = element.querySelectorAll('.elegant-underline');
                            underlines.forEach((underline) => {
                                underline.classList.add('revealed');
                            });
                        }, delay);
                    }
                });
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -100px 0px',
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [delay]);

    return (
        <div ref={textRef} className={className}>
            {children}
        </div>
    );
}
