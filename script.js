console.log("hi");
// alert("hi");

(() => {
	const loveButton = document.querySelector("#love-button");
	const overlay = document.querySelector("#overlay");

	if (!loveButton || !overlay) return;

	loveButton.addEventListener("click", () => {
		// alert("love");
		// loveButton.classList.add("loved");
		overlay.classList.add("loved");
	});
})();
