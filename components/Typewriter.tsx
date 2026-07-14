"use client";

import { useState, useEffect, useRef } from "react";

interface TypewriterProps {
	words: string[];
	speed?: number;
	deleteSpeed?: number;
	pauseDuration?: number;
}

export default function Typewriter({
	words,
	speed = 150,
	deleteSpeed = 100,
	pauseDuration = 3000,
}: TypewriterProps) {
	const [displayText, setDisplayText] = useState("");
	const tickRef = useRef<ReturnType<typeof setTimeout>>();
	const stateRef = useRef({
		wordIndex: 0,
		charIndex: 0,
		isDeleting: false,
		isPaused: false,
	});

	useEffect(() => {
		const tick = () => {
			const s = stateRef.current;

			if (s.isPaused) {
				s.isPaused = false;
				s.isDeleting = true;
				tickRef.current = setTimeout(tick, deleteSpeed);
				return;
			}

			const currentWord = words[s.wordIndex];

			if (!s.isDeleting) {
				// Typing forward
				s.charIndex++;
				setDisplayText(currentWord.slice(0, s.charIndex));

				if (s.charIndex === currentWord.length) {
					s.isPaused = true;
					tickRef.current = setTimeout(tick, pauseDuration);
					return;
				}

				tickRef.current = setTimeout(tick, speed);
			} else {
				// Deleting
				s.charIndex--;
				setDisplayText(currentWord.slice(0, s.charIndex));

				if (s.charIndex === 0) {
					s.isDeleting = false;
					s.wordIndex = (s.wordIndex + 1) % words.length;
				}

				tickRef.current = setTimeout(tick, s.isDeleting ? deleteSpeed : speed);
			}
		};

		tickRef.current = setTimeout(tick, speed);

		return () => {
			if (tickRef.current) clearTimeout(tickRef.current);
		};
	}, [words, speed, deleteSpeed, pauseDuration]);

	return (
		<span>
			{displayText}
			<span
				className="inline-block w-[3px] ml-1 bg-[#f7057a] animate-pulse"
				style={{ height: "1em", verticalAlign: "text-bottom" }}
			/>
		</span>
	);
}
