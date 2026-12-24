const motion = matchMedia("(prefers-reduced-motion: no-preference)");

if (motion.matches && "IntersectionObserver" in window) {
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add("reveal");
				}
				if (entry.target.matches("#projects article")) {
					entry.target.classList.toggle("in-view", entry.isIntersecting);
				} else if (entry.isIntersecting) {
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

for (const image of document.querySelectorAll<HTMLElement>(".project-image")) {
	image.style.setProperty("--period", `${4 + Math.random() * 2}s`);
}
