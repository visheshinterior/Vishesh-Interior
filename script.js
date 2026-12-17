console.log("SCRIPT JS IS WORKING");
const menuButton = document.getElementById("menuButton");
const menuPanel = document.getElementById("menuPanel");

const heroImage = document.getElementById("heroImage");
const previewImage = document.getElementById("previewImage");
const previewLabel = document.getElementById("previewLabel");

const rooms = {
  Bedroom: {
  hero: "https://www.beautifulhomes.asianpaints.com/content/dam/asianpaintsbeautifulhomes/gallery/bedroom/contemporary-master-bedroom-with-beige-upholstered-bed-and-wooden-paneling/elegant-wooden-wall-bedroom-design.jpg",
  preview: "https://www.beautifulhomes.asianpaints.com/content/dam/asianpaintsbeautifulhomes/gallery/bedroom/contemporary-master-bedroom-with-beige-upholstered-bed-and-wooden-paneling/elegant-wooden-wall-bedroom-design.jpg"
},

  Living: {
    hero: "https://goldarainteriors.com/cdn/shop/articles/blog_e9412f17-9bff-4e5e-9065-e03b78d3fb9d.png?v=1779397948&width=3840",
    preview: "https://goldarainteriors.com/cdn/shop/articles/blog_e9412f17-9bff-4e5e-9065-e03b78d3fb9d.png?v=1779397948&width=3840"
  },

  Kitchen: {
    hero: "https://d3gq2merok8n5r.cloudfront.net/abhinav/designs-sg-1633500163-pPxOT/1-2025-1736069156-Mlnx2/jfm-1736069166-hHEHT/ki-1736069174-McAfS/123-1728551364-avfjusgsdsg-1740642185-kD7q5.jpg",
    preview: "https://d3gq2merok8n5r.cloudfront.net/abhinav/designs-sg-1633500163-pPxOT/1-2025-1736069156-Mlnx2/jfm-1736069166-hHEHT/ki-1736069174-McAfS/123-1728551364-avfjusgsdsg-1740642185-kD7q5.jpg"
  },

 Dining: {
  hero: "https://images.squarespace-cdn.com/content/v1/6144ada1425c1c77172405e4/efa0dae8-18de-4ccd-842d-87634b5307d0/Dining%2BRoom.jpg",
  preview: "https://images.squarespace-cdn.com/content/v1/6144ada1425c1c77172405e4/efa0dae8-18de-4ccd-842d-87634b5307d0/Dining%2BRoom.jpg"
}
};

// Menu button
menuButton.addEventListener("click", () => {
  const isOpen = menuPanel.classList.toggle("open");

  menuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

// Close menu after clicking a link
menuPanel.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuPanel.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Room image changing
document.querySelectorAll(".room-tab").forEach(button => {

  button.addEventListener("click", () => {

    const room = button.dataset.room;
    const images = rooms[room];

    heroImage.style.backgroundImage =
      `url("${images.hero}")`;

    previewImage.src = images.preview;
    previewImage.alt = `${room} interior preview`;

    previewLabel.textContent = room;

    document.querySelectorAll(".room-tab")
      .forEach(tab => tab.classList.remove("active"));

    button.classList.add("active");

  });

});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();


const galleryImages = {
  "Living Room": [
  "images/living-room/living1.jpeg",
  "images/living-room/living2.jpeg",
  "images/living-room/living3.jpeg",
  "images/living-room/living4.jpeg",
  "images/living-room/living5.jpeg",
  "images/living-room/living6.jpeg",
  "images/living-room/living7.jpeg",
  "images/living-room/living8.jpeg",
  "images/living-room/living9.jpeg",
  "images/living-room/living10.jpeg",
  "images/living-room/living11.jpeg",
  "images/living-room/living12.jpeg",
  "images/living-room/living13.jpeg",
  "images/living-room/living14.jpeg",
  "images/living-room/living15.jpeg"
],

  "Modular Kitchen": [
  "images/modular-kitchen/kitchen1.jpeg",
  "images/modular-kitchen/kitchen2.jpeg",
  "images/modular-kitchen/kitchen3.jpeg",
  "images/modular-kitchen/kitchen4.jpeg",
  "images/modular-kitchen/kitchen5.jpeg",
  "images/modular-kitchen/kitchen6.jpeg",
  "images/modular-kitchen/kitchen7.jpeg",
  "images/modular-kitchen/kitchen8.jpeg",
  "images/modular-kitchen/kitchen9.jpeg",
  "images/modular-kitchen/kitchen10.jpeg",
  "images/modular-kitchen/kitchen11.jpeg",
  "images/modular-kitchen/kitchen12.jpeg",
  "images/modular-kitchen/kitchen13.jpeg",
  "images/modular-kitchen/kitchen14.jpeg",
  "images/modular-kitchen/kitchen15.jpeg"
],

"Bedroom": [
  "images/bedroom/bedroom1.jpeg",
  "images/bedroom/bedroom2.jpeg",
  "images/bedroom/bedroom3.jpeg",
  "images/bedroom/bedroom4.jpeg",
  "images/bedroom/bedroom5.jpeg",
  "images/bedroom/bedroom6.jpeg",
  "images/bedroom/bedroom7.jpeg",
  "images/bedroom/bedroom8.jpeg",
  "images/bedroom/bedroom9.jpeg",
  "images/bedroom/bedroom10.jpeg",
  "images/bedroom/bedroom11.jpeg",
  "images/bedroom/bedroom12.jpeg",
  "images/bedroom/bedroom13.jpeg",
  "images/bedroom/bedroom14.jpeg"
],

"Bathroom": [
  "images/bathroom/bathroom1.jpeg",
  "images/bathroom/bathroom2.jpeg",
  "images/bathroom/bathroom3.jpeg",
  "images/bathroom/bathroom4.jpeg",
  "images/bathroom/bathroom5.jpeg",
  "images/bathroom/bathroom6.jpeg",
  "images/bathroom/bathroom7.jpeg",
  "images/bathroom/bathroom8.jpeg",
  "images/bathroom/bathroom9.jpeg",
  "images/bathroom/bathroom10.jpeg",
  "images/bathroom/bathroom11.jpeg",
  "images/bathroom/bathroom12.jpeg",
  "images/bathroom/bathroom13.jpeg",
  "images/bathroom/bathroom14.jpeg",
  "images/bathroom/bathroom15.jpeg"
],

"TV Unit": [
  "images/tv-panel/tv1.jpeg",
  "images/tv-panel/tv2.jpeg",
  "images/tv-panel/tv3.jpeg",
  "images/tv-panel/tv4.jpeg",
  "images/tv-panel/tv5.jpeg",
  "images/tv-panel/tv6.jpeg",
  "images/tv-panel/tv7.jpeg",
  "images/tv-panel/tv8.jpeg",
  "images/tv-panel/tv9.jpeg",
  "images/tv-panel/tv10.jpeg",
  "images/tv-panel/tv11.jpeg",
  "images/tv-panel/tv12.jpeg",
  "images/tv-panel/tv13.jpeg",
  "images/tv-panel/tv14.jpeg",
  "images/tv-panel/tv15.jpeg",
  "images/tv-panel/tv16.jpeg",
  "images/tv-panel/tv17.jpeg"
],

"Fall Ceiling": [
  "images/fall-ceiling/ceiling1.jpeg",
  "images/fall-ceiling/ceiling2.jpeg",
  "images/fall-ceiling/ceiling3.jpeg",
  "images/fall-ceiling/ceiling4.jpeg",
  "images/fall-ceiling/ceiling5.jpeg",
  "images/fall-ceiling/ceiling6.jpeg",
  "images/fall-ceiling/ceiling7.jpeg",
  "images/fall-ceiling/ceiling8.jpeg",
  "images/fall-ceiling/ceiling9.jpeg",
  "images/fall-ceiling/ceiling10.jpeg",
  "images/fall-ceiling/ceiling11.jpeg"
]
};
 

document.querySelectorAll("[data-gallery]").forEach((folder, index) => {

  const category = folder.querySelector("h3").textContent
  .replace(/^\d+\.\s*/, "")
  .trim();
  const images = galleryImages[category];

  const image = folder.querySelector(".gallery-image");
  const count = folder.querySelector(".gallery-count");
  const prev = folder.querySelector(".prev");
  const next = folder.querySelector(".next");

  let current = 0;

  function showImage(newIndex) {
    current = (newIndex + images.length) % images.length;

    image.src = images[current];

    count.textContent =
      String(current + 1).padStart(2, "0") +
      " / " + String(images.length).padStart(2, "0");
  }

  prev.onclick = () => showImage(current - 1);
  next.onclick = () => showImage(current + 1);

  showImage(0);
});


const lightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");

let activeGallery = [];
let activeImageIndex = 0;

document.querySelectorAll(".gallery-image").forEach((img) => {
  img.addEventListener("click", () => {
    const folder = img.closest("[data-gallery]");
    const category = Object.keys(galleryImages)[
      [...document.querySelectorAll("[data-gallery]")].indexOf(folder)
    ];

    activeGallery = galleryImages[category];
    activeImageIndex = activeGallery.indexOf(img.src.split("?")[0]);

    if (activeImageIndex < 0) {
      activeImageIndex = activeGallery.findIndex(url =>
        img.src.startsWith(url.split("?")[0])
      );
    }

    if (activeImageIndex < 0) activeImageIndex = 0;

    lightbox.classList.add("active");
    updateLightbox();
  });
});

function updateLightbox() {
  lightboxImage.src = activeGallery[activeImageIndex];
}

function closeLightbox() {
  lightbox.classList.remove("active");
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

document.getElementById("lightboxPrev").addEventListener("click", () => {
  activeImageIndex = (activeImageIndex - 1 + activeGallery.length) % activeGallery.length;
  updateLightbox();
});

document.getElementById("lightboxNext").addEventListener("click", () => {
  activeImageIndex = (activeImageIndex + 1) % activeGallery.length;
  updateLightbox();
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") {
    activeImageIndex = (activeImageIndex + 1) % activeGallery.length;
    updateLightbox();
  }
  if (e.key === "ArrowLeft") {
    activeImageIndex = (activeImageIndex - 1 + activeGallery.length) % activeGallery.length;
    updateLightbox();
  }
});


document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value;
    const phone = document.getElementById("mobile").value;
    const project = document.getElementById("projectType").value;
    const budget = document.getElementById("budget").value;
    const room = document.getElementById("room").value;
    const date = document.getElementById("consultationDate").value;

    const whatsappNumber = "918085597504";

    const text = `Hello Vishesh Interior!

I want to book a design consultation.

Name: ${name}
Phone: ${phone}
Project Type: ${project}
Budget: ${budget || "Not specified"}
Room: ${room}
Consultation Date: ${date}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
});
