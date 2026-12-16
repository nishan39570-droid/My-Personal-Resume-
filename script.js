
function showPage(pageId) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo(0, 0);
}

function printPage(pageId) {
    let page = document.getElementById(pageId);

    page.classList.add("printing");

    window.print();

    page.classList.remove("printing");
}

function submitForm(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    event.target.reset();
}
