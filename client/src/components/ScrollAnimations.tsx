'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollAnimations({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Clear existing triggers to avoid duplicates on re-render
        ScrollTrigger.getAll().forEach(t => t.kill());

        // Standardized revealing animation for section elements
        const revealElements = document.querySelectorAll('.gsap-reveal');
        revealElements.forEach((el) => {
            gsap.fromTo(el,
                { y: 40, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        toggleActions: "play none none reverse",
                        // markers: true, // For debugging symmetry/balancing
                    },
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: "expo.out",
                    clearProps: "all" // Important for layout stability after animation
                }
            );
        });

        // Consistent stagger for grids
        const staggerContainers = document.querySelectorAll('.gsap-stagger-container');
        staggerContainers.forEach((container) => {
            const items = container.querySelectorAll('.gsap-reveal, .glass-card-inner');
            if (items.length > 0) {
                gsap.fromTo(items,
                    { y: 50, opacity: 0 },
                    {
                        scrollTrigger: {
                            trigger: container,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        },
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        stagger: 0.1,
                        ease: "power3.out",
                        clearProps: "all"
                    }
                );
            }
        });

        // Parallax effects on specific elements (e.g., 3D scenes or background glows)
        const parallaxEls = document.querySelectorAll('.parallax-el');
        parallaxEls.forEach((el) => {
            const speed = (el as HTMLElement).dataset.speed || 50;
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
                y: -Number(speed),
                ease: "none"
            });
        });

        const timeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

        return () => {
            clearTimeout(timeout);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return <>{children}</>;
}
