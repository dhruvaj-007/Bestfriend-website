function showMessage() {
    document.getElementById("message").style.display = "block";

    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });
}