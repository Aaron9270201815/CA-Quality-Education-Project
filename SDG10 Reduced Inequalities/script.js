// ============================================
//  SDG 10 - Reduced Inequalities - JavaScript
//  This file uses the DOM (Document Object Model)
//  to find elements on the page and change them.
// ============================================


// --------------------------------------------
// 1. FACT BUTTON
//    Shows a random fact in the fact box.
// --------------------------------------------

// A list (array) of facts to pick from
let facts = [
	"The richest 10% of people own around three quarters of the world's wealth.",
	"Around 1 in 6 people in the world has a significant disability.",
	"Women earn about 20% less than men on average around the world.",
	"Over 280 million people live outside the country they were born in."
];

// Get the button and the paragraph from the page using their id
let factButton = document.getElementById("factButton");
let factText = document.getElementById("factText");

// When the button is clicked, run this function
factButton.addEventListener("click", function () {

	// Pick a random number between 0 and the number of facts
	let randomNumber = Math.floor(Math.random() * facts.length);

	// Change the text on the page to that fact
	factText.textContent = facts[randomNumber];
});


// --------------------------------------------
// 2. "READ MORE" BUTTONS
//    Each button shows or hides the extra info
//    that sits right after it.
// --------------------------------------------

// Get ALL the buttons that have the class "toggle-button"
let toggleButtons = document.querySelectorAll(".toggle-button");

// Go through each button one at a time
for (let i = 0; i < toggleButtons.length; i++) {

	toggleButtons[i].addEventListener("click", function () {

		// The extra info box is the next element after the button
		let extraInfo = this.nextElementSibling;

		// If it is hidden, show it. Otherwise, hide it.
		if (extraInfo.style.display === "block") {
			extraInfo.style.display = "none";
			this.textContent = "Read more";
		} else {
			extraInfo.style.display = "block";
			this.textContent = "Show less";
		}
	});
}


// --------------------------------------------
// 3. CONTACT FORM
//    Checks the boxes are filled in, then
//    writes a thank you message on the page.
// --------------------------------------------

// Get the form and the empty message paragraph
let contactForm = document.getElementById("contactForm");
let formMessage = document.getElementById("formMessage");

// When the form is submitted, run this function
contactForm.addEventListener("submit", function (event) {

	// Stop the page from reloading
	event.preventDefault();

	// Get what the user typed into each box
	let name = document.getElementById("name").value;
	let email = document.getElementById("email").value;
	let message = document.getElementById("message").value;

	// Check that none of the boxes are empty
	if (name === "" || email === "" || message === "") {
		formMessage.textContent = "Please fill in all the boxes.";
		formMessage.style.color = "red";
	} else {
		formMessage.textContent = "Thanks " + name + ", your message has been sent!";
		formMessage.style.color = "green";

		// Clear the form
		contactForm.reset();
	}
});
