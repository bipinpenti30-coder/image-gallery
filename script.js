// ==============================
// Select Elements
// ==============================

const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close-btn");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const counter = document.querySelector(".counter");

const loader = document.querySelector(".loader");

const downloadBtn = document.getElementById("downloadBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

// ==============================
// Store Images
// ==============================

let images = [];
let currentIndex = 0;

galleryItems.forEach((item) => {

    images.push(item.querySelector("img").src);

});

// ==============================
// Loader
// ==============================

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hide");

    },1000);

});

// ==============================
// Filter Images
// ==============================

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter = button.dataset.filter;

galleryItems.forEach(item=>{

if(filter==="all"){

item.style.display="block";

}

else if(item.classList.contains(filter)){

item.style.display="block";

}

else{

item.style.display="none";

}

});

});

});

// ==============================
// Open Lightbox
// ==============================

galleryItems.forEach((item,index)=>{

item.addEventListener("click",()=>{

currentIndex=index;

showImage();

lightbox.style.display="flex";

document.body.classList.add("no-scroll");

});

});

// ==============================
// Show Current Image
// ==============================

function showImage(){

lightboxImg.src=images[currentIndex];

counter.innerHTML=`${currentIndex+1} / ${images.length}`;

}

// ==============================
// Close Lightbox
// ==============================

closeBtn.addEventListener("click",()=>{

lightbox.style.display="none";

document.body.classList.remove("no-scroll");

});

// ==============================
// Next Image
// ==============================

nextBtn.addEventListener("click",()=>{

currentIndex++;

if(currentIndex>=images.length){

currentIndex=0;

}

showImage();

});

// ==============================
// Previous Image
// ==============================

prevBtn.addEventListener("click",()=>{

currentIndex--;

if(currentIndex<0){

currentIndex=images.length-1;

}

showImage();

});

// ==============================
// Keyboard Navigation
// ==============================

document.addEventListener("keydown", (e) => {

    if (lightbox.style.display !== "flex") return;

    if (e.key === "ArrowRight") {

        currentIndex++;

        if (currentIndex >= images.length) {
            currentIndex = 0;
        }

        showImage();

    }

    if (e.key === "ArrowLeft") {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = images.length - 1;
        }

        showImage();

    }

    if (e.key === "Escape") {

        lightbox.style.display = "none";
        document.body.classList.remove("no-scroll");

    }

});

// ==============================
// Close Lightbox by Clicking Outside
// ==============================

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";
        document.body.classList.remove("no-scroll");

    }

});

// ==============================
// Download Image
// ==============================

downloadBtn.addEventListener("click", () => {

    const link = document.createElement("a");

    link.href = images[currentIndex];

    link.download = `Image-${currentIndex + 1}.jpg`;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

});

// ==============================
// Fullscreen Mode
// ==============================

fullscreenBtn.addEventListener("click", () => {

    if (!document.fullscreenElement) {

        lightbox.requestFullscreen().catch(err => {

            console.log(err);

        });

    } else {

        document.exitFullscreen();

    }

});

// ==============================
// Touch Swipe Support (Mobile)
// ==============================

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener("touchstart", (e) => {

    touchStartX = e.changedTouches[0].screenX;

});

lightbox.addEventListener("touchend", (e) => {

    touchEndX = e.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe() {

    if (touchEndX < touchStartX - 50) {

        currentIndex++;

        if (currentIndex >= images.length) {

            currentIndex = 0;

        }

        showImage();

    }

    if (touchEndX > touchStartX + 50) {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = images.length - 1;

        }

        showImage();

    }

}

// ==============================
// Image Preloading
// ==============================

function preloadImages() {

    images.forEach((src) => {

        const img = new Image();

        img.src = src;

    });

}

preloadImages();

// ==============================
// Hover Animation
// ==============================

galleryItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        item.style.transition = "0.4s";

        item.style.transform = "translateY(-10px) scale(1.02)";

    });

    item.addEventListener("mouseleave", () => {

        item.style.transform = "translateY(0) scale(1)";

    });

});

// ==============================
// Smooth Page Fade
// ==============================

window.addEventListener("pageshow", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "opacity 0.8s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// ==============================
// Console Message
// ==============================

console.log("=========================================");
console.log(" Modern Image Gallery Loaded Successfully ");
console.log(" HTML + CSS + JavaScript ");
console.log(" Developed for College Project ");
console.log("=========================================");