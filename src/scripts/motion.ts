const motion = matchMedia("(prefers-reduced-motion: no-preference)");

if (motion.matches && "IntersectionObserver" in window) {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add("reveal");
					observer.unobserve(entry.target);
				}
			}
		},
		{ rootMargin: "0px 0px 24px" },
	);
	for (const element of document.querySelectorAll("[data-reveal]")) {
		observer.observe(element);
	}
}

if (
	motion.matches &&
	matchMedia("(hover: hover) and (pointer: fine)").matches
) {
	for (const card of document.querySelectorAll("article")) {
		card.addEventListener("pointermove", (event) => {
			if (!motion.matches || event.pointerType !== "mouse") return;
			const rect = card.getBoundingClientRect();
			const x = (event.clientX - rect.left) / rect.width - 0.5;
			const y = (event.clientY - rect.top) / rect.height - 0.5;
			card.style.setProperty(
				"--tilt",
				`perspective(1000px) rotateX(${-8 * y}deg) rotateY(${8 * x}deg)`,
			);
		});
		card.addEventListener("pointerleave", () => {
			card.style.removeProperty("--tilt");
		});
	}
}
