// DOM
//D= Document
//O= Object
//M= Model
// const social_link = document.querySelector("#social_link")

// Select to JS
// querySelector           90%
// querySelectorAll        [] 5%
// getElemetnById             2%
// getElemetntsByTagName   [] 1%
// getElemetntsByClassName [] 1%

// JS Event

const navbar = document.querySelector("#navbar");

window.addEventListener("scroll", function () {
	const scroll = this.pageYOffset;
	console.log(scroll);

	if (scroll < 200) {
		navbar.classList.remove("navbar-fixed");
	} else {
		navbar.classList.add("navbar-fixed");
	}
});

const discountModal = document.querySelector("#discount-modal");
const modalClose = document.querySelector("#modal_close");
const modalContent = document.querySelector("#modal_content");

setTimeout(() => {
	discountModal.classList.add("flex");
	discountModal.classList.remove("hidden");

	modalContent.classList.add("grid");
	modalContent.classList.remove("hidden");
}, 1000 * 300);

const handleModal = () => {
	discountModal.classList.add("hidden");
	discountModal.classList.remove("flex");

	modalContent.classList.add("hidden");
	modalContent.classList.remove("grid");
};

modalClose.addEventListener("click", handleModal);

discountModal.addEventListener("click", handleModal);

// Nabvar JS
const small_menu = document.querySelector("#small_menu");
const menu_bar = document.querySelector("#menu_bar");
const closeAndOpen = menu_bar.querySelector("img");

let isMenuShow = false;


const handleShowMenu = () => {
	if (isMenuShow) {
		small_menu.classList.remove("show");
		closeAndOpen.setAttribute("src", "./images/bars.png");
		isMenuShow = false;
	} 
    else {
		closeAndOpen.setAttribute("src", "./images/close-window.png");
		small_menu.classList.add("show");
		isMenuShow = true; // true
	}
};

menu_bar.addEventListener("click", handleShowMenu);


