
const FLAVORS = [
  {
    name: "Guava",
    accent: "Fresh",
    tagline: "Fresh | Natural | Healthy",
    desc: "Made from handpicked guavas, Jai Café Guava Fresh is a delicious blend of nature's goodness and refreshing taste. Pure fruit power to revitalize your day.",
    image: "images/guava.jpg",
    accentColor: "#f88a8a",
    accentRGB: "248, 138, 138",
    haloColor: "#ffdf6d",
    haloRGB: "255, 223, 109",
    themeBg: "linear-gradient(135deg, #07170f 0%, #0d291a 100%)",
    features: [
      { title: "100% Natural", desc: "Made from real fruits", icon: "fa-leaf" },
      { title: "No Preservatives", desc: "Pure & Safe", icon: "fa-flask" },
      { title: "Rich in Vitamin C", desc: "Goodness in every sip", icon: "fa-droplet" }
    ]
  },
  {
    name: "Grape",
    accent: "Delight",
    tagline: "Rich | Antioxidant | Sweet",
    desc: "Sourced from premier vineyards, Jai Café Grape Delight captures the lush sweetness and antioxidant benefits of vine-ripened grapes in a rich, pure sip.",
    image: "images/grape.jpg",
    accentColor: "#c59eff",
    accentRGB: "197, 158, 255",
    haloColor: "#e040fb",
    haloRGB: "224, 64, 251",
    themeBg: "linear-gradient(135deg, #10061e 0%, #210c3b 100%)",
    features: [
      { title: "Antioxidant Rich", desc: "Combats free radicals", icon: "fa-shield-halved" },
      { title: "Pure Fruit Extract", desc: "No added sugar", icon: "fa-wine-bottle" },
      { title: "Heart Healthy", desc: "Natural polyphenol support", icon: "fa-heart" }
    ]
  },
  {
    name: "Mango",
    accent: "Fresh",
    tagline: "Luscious | Tropical | Energy",
    desc: "Indulge in the king of fruits. Jai Café Mango Fresh features velvety, sweet mango pulp harvested at peak ripeness for a tropical energy boost.",
    image: "images/mango.jpg",
    accentColor: "#ffd54f",
    accentRGB: "255, 213, 79",
    haloColor: "#ff6d00",
    haloRGB: "255, 109, 0",
    themeBg: "linear-gradient(135deg, #1a1005 0%, #301f0a 100%)",
    features: [
      { title: "Vitamin A Rich", desc: "Supports eye health", icon: "fa-eye" },
      { title: "High Fiber", desc: "Aids healthy digestion", icon: "fa-seedling" },
      { title: "Natural Sugars", desc: "Instant healthy energy", icon: "fa-bolt" }
    ]
  },
  {
    name: "Kiwi",
    accent: "Fresh",
    tagline: "Zesty | Tangy | Hydrating",
    desc: "A punch of refreshing tanginess. Jai Café Kiwi Fresh blends organic, green kiwi fruit to deliver a high-fiber, vitamin-packed hydrating drink.",
    image: "images/kiwi.jpg",
    accentColor: "#a7ffeb",
    accentRGB: "167, 255, 235",
    haloColor: "#64ffda",
    haloRGB: "100, 255, 218",
    themeBg: "linear-gradient(135deg, #051a13 0%, #0d3829 100%)",
    features: [
      { title: "High Fiber", desc: "Promotes gut wellness", icon: "fa-sprout" },
      { title: "Vitamin E Boost", desc: "Great for skin vitality", icon: "fa-wand-magic-sparkles" },
      { title: "Electrolyte Balance", desc: "Perfect post-workout", icon: "fa-person-running" }
    ]
  },
  {
    name: "Pineapple",
    accent: "Fresh",
    tagline: "Sun-kissed | Vibrant | Bromelain",
    desc: "Sip on sunny vibrance. Jai Café Pineapple Fresh is packed with bromelain enzymes and crisp juice from organically grown tropical pineapples.",
    image: "images/pineapple.jpg",
    accentColor: "#ffe082",
    accentRGB: "255, 224, 130",
    haloColor: "#ffdf6d",
    haloRGB: "255, 223, 109",
    themeBg: "linear-gradient(135deg, #181405 0%, #2e260a 100%)",
    features: [
      { title: "Digestive Enzymes", desc: "Natural bromelain content", icon: "fa-dna" },
      { title: "Immune Support", desc: "Loaded with daily minerals", icon: "fa-shield-virus" },
      { title: "Anti-inflammatory", desc: "Helps muscle recovery", icon: "fa-dumbbell" }
    ]
  }
];

// Current State
let currentFlavorIndex = 0;
let isTransitioning = false;

// DOM Elements
const docRoot = document.documentElement;
const bottleFrame = document.getElementById("bottleFrame");
const bottleImg = document.getElementById("bottleImg");
const neonHalo = document.getElementById("neonHalo");
const flavorTitle = document.getElementById("flavorTitle");
const flavorTagline = document.getElementById("flavorTagline");
const flavorDesc = document.getElementById("flavorDesc");

// Features elements
const featIcon1 = document.getElementById("featIcon1");
const featTitle1 = document.getElementById("featTitle1");
const featDesc1 = document.getElementById("featDesc1");

const featIcon2 = document.getElementById("featIcon2");
const featTitle2 = document.getElementById("featTitle2");
const featDesc2 = document.getElementById("featDesc2");

const featIcon3 = document.getElementById("featIcon3");
const featTitle3 = document.getElementById("featTitle3");
const featDesc3 = document.getElementById("featDesc3");

// Controls elements
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const paginationDotsContainer = document.getElementById("paginationDots");
const thumbnails = document.querySelectorAll(".flavor-thumbnail");

// Mobile menu toggle elements
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

// Initialize Application UI
function init() {
  updateUI(currentFlavorIndex, true);
  setupEventListeners();
}

// Update Page Layout and Styles dynamically
function updateUI(index, initial = false) {
  if (isTransitioning && !initial) return;
  isTransitioning = true;
  
  const flavor = FLAVORS[index];
  
  // Transition duration match for smooth animation
  const transitionTime = initial ? 0 : 500;
  
  // Apply visual fade-out scale animation to bottle
  if (!initial) {
    bottleFrame.style.opacity = 0;
    bottleFrame.style.transform = "scale(0.8) rotateY(-15deg)";
    
    // Slide text out slightly
    flavorTitle.style.transform = "translateY(15px)";
    flavorTitle.style.opacity = 0;
  }
  
  setTimeout(() => {
    // 1. Update CSS variables for layout theme & neon glow
    docRoot.style.setProperty("--accent", flavor.accentColor);
    docRoot.style.setProperty("--accent-rgb", flavor.accentRGB);
    docRoot.style.setProperty("--accent-glow", `rgba(${flavor.accentRGB}, 0.45)`);
    docRoot.style.setProperty("--halo", flavor.haloColor);
    docRoot.style.setProperty("--halo-rgb", flavor.haloRGB);
    docRoot.style.setProperty("--theme-bg", flavor.themeBg);
    
    // 2. Change image src
    bottleImg.src = flavor.image;
    bottleImg.alt = `${flavor.name} ${flavor.accent} Bottle`;
    
    // 3. Update Titles & description
    flavorTitle.innerHTML = `${flavor.name} <span>${flavor.accent}</span>`;
    flavorTagline.textContent = flavor.tagline;
    flavorDesc.textContent = flavor.desc;
    
    // 4. Update Features
    updateFeatureItem(featIcon1, featTitle1, featDesc1, flavor.features[0]);
    updateFeatureItem(featIcon2, featTitle2, featDesc2, flavor.features[1]);
    updateFeatureItem(featIcon3, featTitle3, featDesc3, flavor.features[2]);
    
    // 5. Update pagination dots
    updatePagination(index);
    
    // 6. Update vertical thumbnail active styles
    thumbnails.forEach((thumb, tIdx) => {
      if (tIdx === index) {
        thumb.classList.add("active");
      } else {
        thumb.classList.remove("active");
      }
    });
    
    // Slide/Fade back in
    bottleFrame.style.opacity = 1;
    bottleFrame.style.transform = "scale(1) rotateY(0deg)";
    
    flavorTitle.style.transform = "translateY(0)";
    flavorTitle.style.opacity = 1;
    
    setTimeout(() => {
      isTransitioning = false;
    }, 200);
    
  }, transitionTime);
}

// Helper to update features
function updateFeatureItem(iconEl, titleEl, descEl, data) {
  iconEl.innerHTML = `<i class="fa-solid ${data.icon}"></i>`;
  titleEl.textContent = data.title;
  descEl.textContent = data.desc;
}

// Helper for pagination active index
function updatePagination(index) {
  paginationDotsContainer.innerHTML = "";
  for (let i = 0; i < FLAVORS.length; i++) {
    const dot = document.createElement("span");
    dot.className = `dot ${i === index ? 'active' : ''}`;
    dot.addEventListener("click", () => {
      if (i !== currentFlavorIndex) {
        currentFlavorIndex = i;
        updateUI(currentFlavorIndex);
      }
    });
    paginationDotsContainer.appendChild(dot);
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Arrow Button Listeners
  prevBtn.addEventListener("click", () => {
    navigateCarousel(-1);
  });
  
  nextBtn.addEventListener("click", () => {
    navigateCarousel(1);
  });
  
  // Keyboard Arrow Listeners
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      navigateCarousel(-1);
    } else if (e.key === "ArrowRight") {
      navigateCarousel(1);
    }
  });
  
  // Thumbnail Clicks
  thumbnails.forEach(thumb => {
    thumb.addEventListener("click", () => {
      const targetIdx = parseInt(thumb.getAttribute("data-index"), 10);
      if (targetIdx !== currentFlavorIndex) {
        currentFlavorIndex = targetIdx;
        updateUI(currentFlavorIndex);
      }
    });
  });
  
  // Parallax Bottle Tilt Effect on Mouse Move
  const container = document.querySelector(".hero-center");
  container.addEventListener("mousemove", (e) => {
    if (isTransitioning) return;
    
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Parallax degree tilt
    const tiltX = -y / 18;
    const tiltY = x / 18;
    
    bottleFrame.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03)`;
    neonHalo.style.transform = `translate(-50%, -50%) translate(${x/25}px, ${y/25}px)`;
  });
  
  container.addEventListener("mouseleave", () => {
    bottleFrame.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    neonHalo.style.transform = "translate(-50%, -50%) translate(0, 0)";
  });
  
  // Mobile Menu Navigation drawer toggle
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active");
      const isActive = sidebar.classList.contains("active");
      menuToggle.innerHTML = isActive 
        ? `<i class="fa-solid fa-xmark"></i>` 
        : `<i class="fa-solid fa-bars"></i>`;
    });
  }
}

// Carousel Nav direction step
function navigateCarousel(direction) {
  if (isTransitioning) return;
  
  currentFlavorIndex += direction;
  if (currentFlavorIndex < 0) {
    currentFlavorIndex = FLAVORS.length - 1;
  } else if (currentFlavorIndex >= FLAVORS.length) {
    currentFlavorIndex = 0;
  }
  
  updateUI(currentFlavorIndex);
}

// Run App
window.addEventListener("DOMContentLoaded", init);