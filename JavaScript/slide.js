console.log("Slide script is running");
/* ===== Main Slider ===== */
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;
let slideInterval;

// Remove all state classes
function resetClasses() {
    slides.forEach(slide => slide.classList.remove(
        "active", "prev", "next", "auto", "manual"
    ));
}

// Show slide with overlap effect
function showSlide(index, type = "auto", direction = "next") {
    resetClasses();

    const total = slides.length;
    const nextIndex = (index + total) % total;
    const prevIndex = currentSlide;

    if (type === "auto") {
        slides[nextIndex].classList.add("active", "auto");
        slides[prevIndex].classList.add("prev", "auto");
    } else if (type === "manual") {
        slides[nextIndex].classList.add("active", "manual");
        if (direction === "next") {
            slides[prevIndex].classList.add("prev", "manual");
        } else {
            slides[prevIndex].classList.add("next", "manual");
        }
    }

    currentSlide = nextIndex;
}

// Auto slide
function nextAutoSlide() {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex, "auto");
}

// Manual slide controls
function nextMainSlide() {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex, "manual", "next");
    resetInterval();
}

function prevMainSlide() {
    let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex, "manual", "prev");
    resetInterval();
}

// Auto interval
function startInterval() {
    slideInterval = setInterval(nextAutoSlide, 5000);
}

// Reset interval when manual navigation
function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

// Initialize
showSlide(currentSlide, "auto");
startInterval();



/* ===== Car Banner Slider ===== */
const carTrack = document.getElementById("carSlide");
const carItems = document.querySelectorAll(".car-item");
let carIndex = 0;

function getVisibleItems() {
    const width = window.innerWidth;
    if (width >= 1200) return 5;
    if (width >= 992) return 4;
    if (width >= 768) return 3;
    if (width >= 480) return 2;
    return 1;
}

function showCarSlide() {
    const visibleItems = getVisibleItems();
    if (carIndex > carItems.length - visibleItems) carIndex = carItems.length - visibleItems;
    if (carIndex < 0) carIndex = 0;
    const translateX = -(carIndex * (100 / visibleItems));
    carTrack.style.transform = `translateX(${translateX}%)`;
}

// Buttons
document.getElementById("next-btn").addEventListener("click", () => {
    carIndex++;
    showCarSlide();
});

document.getElementById("prev-btn").addEventListener("click", () => {
    carIndex--;
    showCarSlide();
});

// Update on resize
window.addEventListener('resize', showCarSlide);

// Initial render
showCarSlide();