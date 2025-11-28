// Home page button alert
function showMessage() {
    alert("Welcome! Explore thousands of books and digital resources.");
}

// Catalog search function
function searchBooks() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let items = document.getElementById("bookList").getElementsByTagName("li");

    for (let i = 0; i < items.length; i++) {
        let text = items[i].textContent.toLowerCase();
        items[i].style.display = text.includes(input) ? "" : "none";
    }
}

// Contact form submission
function submitForm(event) {
    event.preventDefault();

    document.getElementById("formStatus").textContent =
        "Thank you! Your message has been sent.";
}
                                    