const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const links = nav.querySelectorAll("a");
const sections = document.querySelectorAll("main section");

menuBtn.addEventListener("click", () => {
	nav.classList.toggle("open");
});

links.forEach((link) => {
	link.addEventListener("click", () => {
		nav.classList.remove("open");
	});
});

const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add("reveal");
			}
		});
	},
	{ threshold: 0.2 }
);

sections.forEach((section) => {
	section.classList.add("fade-in");
	observer.observe(section);
});

const setActiveLink = () => {
	let index = sections.length;

	while (--index && window.scrollY + 140 < sections[index].offsetTop) {}

	links.forEach((link) => link.classList.remove("active"));
	links[index].classList.add("active");
};

setActiveLink();
window.addEventListener("scroll", setActiveLink);
