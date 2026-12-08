"use client";

import "./cat.css";

import { useEffect, useRef, useState } from "react";

const NAP = 2400;

export function Cat() {
    const [pets, setPets] = useState(0);
    const [awake, setAwake] = useState(false);
    const nap = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(nap.current), []);

    const pet = () => {
        clearTimeout(nap.current);
        setPets((n) => n + 1);
        setAwake(true);
        nap.current = setTimeout(() => setAwake(false), NAP);
    };

    return (
        <button
            type="button"
            aria-label="Pet the sleeping cat"
            data-awake={awake ? "" : undefined}
            onClick={pet}
            className="cat"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 60 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="block w-full overflow-visible"
            >
                <path d="M8 43l48-1 1 5-49 1zM5 49l50-1 1 6-50 1z" strokeWidth="1.2" />
                <g className="cat-hop">
                    <g className="cat-body">
                        <path d="M9 41C6 27 18 18 31 22c3 1 5 3 7 5l1-6 5 4c2 0 4 0 6 1l4-4 1 8c2 5-1 10-7 11H11c-2 0-2 0-2-1" />
                        <path d="M47 36l1 1M20 41c8 1 14-3 14-8" strokeWidth="1.2" />
                        <path className="cat-shut" d="M42 33c1 1 2 1 3 0" strokeWidth="1.2" />
                        <path
                            className="cat-shut cat-peek"
                            d="M50 33c1 1 2 1 3 0"
                            strokeWidth="1.2"
                        />
                        <path className="cat-open" d="M43.5 32.6v.6" strokeWidth="2.2" />
                        <path className="cat-open cat-peek" d="M51.5 32.6v.6" strokeWidth="2.2" />
                    </g>
                </g>
                <g className="cat-zs">
                    <path className="cat-z" d="M46 13l5-.5-5 6 5.5-.5" />
                    <path className="cat-z" d="M50 4l6-.5-6 7 6.5-.5" />
                    <path className="cat-z" d="M45-7l7-.5-7 8 7.5-.5" />
                </g>
                {pets > 0 && (
                    <path
                        key={pets}
                        className="cat-heart"
                        d="M47 17c-9-6-4-12 0-7 4-5 9 1 0 7z"
                        fill="#ff4f58"
                        strokeWidth="1.2"
                    />
                )}
            </svg>
        </button>
    );
}
