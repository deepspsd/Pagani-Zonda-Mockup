"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface ScrambleTextProps {
    children: string;
    className?: string;
    scrambleSpeed?: number;
    revealSpeed?: number;
    scrambleChars?: string;
    trigger?: boolean;
}

export function ScrambleText({
    children,
    className = "",
    scrambleSpeed = 30,
    revealSpeed = 50,
    scrambleChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*",
    trigger = true,
}: ScrambleTextProps) {
    const [displayText, setDisplayText] = useState(children);
    const [isScrambling, setIsScrambling] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: false, amount: 0.5 });

    useEffect(() => {
        if (!trigger || !isInView) return;

        let iteration = 0;
        setIsScrambling(true);

        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            setDisplayText(
                children
                    .split("")
                    .map((char, index) => {
                        if (index < iteration) {
                            return children[index];
                        }
                        return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                    })
                    .join("")
            );

            if (iteration >= children.length) {
                if (intervalRef.current) clearInterval(intervalRef.current);
                setIsScrambling(false);
            }

            iteration += 1 / 3;
        }, scrambleSpeed);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [children, trigger, isInView, scrambleSpeed, revealSpeed, scrambleChars]);

    return (
        <span ref={ref} className={className}>
            {displayText}
        </span>
    );
}
