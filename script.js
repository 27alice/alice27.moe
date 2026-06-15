(() => {
	const loveArea = document.querySelector("#love-area");
	const loveButton = document.querySelector("#love-button");

	if (!loveArea || !loveButton) return;

	loveButton.addEventListener("click", () => {
		const sound = new Audio("assets/tada1.mp3");
		sound.volume = 0.2;
		sound.play();

		const heart = document.createElement("span");

		heart.className = "heart";
		heart.textContent = "❤️";
		heart.style.setProperty("--x", `${Math.random() * 4 - 2}rem`);
		heart.style.setProperty("--y", `${Math.random() * 2 - 1}rem`);
		heart.style.setProperty("--angle", `${Math.random() * 40 - 20}deg`);

		loveArea.append(heart);
		heart.addEventListener("animationend", () => heart.remove());
	});
})();
