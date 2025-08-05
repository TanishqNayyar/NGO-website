const images = ["ngo.jpg", "ngo2.jpg", "ngo4.jpg"];
let current = 0;
const changeBackground = () => {
    document.body.style.background = `url('${images[current]}') no-repeat center center fixed`;
    document.body.style.backgroundSize = "cover";
}

function nextImage() {
    current = (current + 1) % images.length;
    changeBackground();
}
setInterval(nextImage, 3500);
window.onload = changeBackground;
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("volunteer-form");
    if (form) {
        document.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for volunteering! We’ll contact you soon.");
            form.reset()
        })
    }
})