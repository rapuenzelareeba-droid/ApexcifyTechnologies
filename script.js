// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const navMenu = document.getElementById("navMenu")

mobileMenuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Close menu when link is clicked
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// Portfolio Filter
const filterBtns = document.querySelectorAll(".filter-btn")
const portfolioItems = document.querySelectorAll(".portfolio-item")

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"))
    // Add active class to clicked button
    btn.classList.add("active")

    const filterValue = btn.getAttribute("data-filter")

    // Filter portfolio items
    portfolioItems.forEach((item) => {
      if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
        item.style.display = "block"
        setTimeout(() => {
          item.style.opacity = "1"
          item.style.transform = "scale(1)"
        }, 0)
      } else {
        item.style.opacity = "0"
        item.style.transform = "scale(0.8)"
        setTimeout(() => {
          item.style.display = "none"
        }, 300)
      }
    })
  })
})

// Lightbox functionality
const lightbox = document.getElementById("lightbox")
const lightboxImage = document.getElementById("lightboxImage")
const lightboxTitle = document.getElementById("lightboxTitle")
const lightboxDesc = document.getElementById("lightboxDesc")

const projects = [
  {
    title: "E-Commerce Platform",
    desc: "Full-stack web development with modern React architecture",
    img: "mechanical-keyboard.png",
  },
  {
    title: "AI Analytics Engine",
    desc: "Machine learning solution for data-driven insights",
    img: "smart-ring.jpg",
  },
  {
    title: "Cloud Infrastructure",
    desc: "Enterprise-grade cloud deployment and management",
    img: "assats/smartband.jpg",
  },
  {
    title: "Security Dashboard",
    desc: "Comprehensive cybersecurity monitoring platform",
    img: "assats/premium-headphones.jpg",
  },
  {
    title: "Mobile App UI",
    desc: "React Native cross-platform mobile application",
    img: "assats/portable-speaker.png",
  },
  {
    title: "Chatbot Platform",
    desc: "AI-powered automation and customer engagement",
    img: "assats/wireless-charger.png",
  },
]

let currentLightboxIndex = 0

function openLightbox(index) {
  currentLightboxIndex = index
  updateLightbox()
  lightbox.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeLightbox() {
  lightbox.classList.remove("active")
  document.body.style.overflow = "auto"
}

function updateLightbox() {
  const project = projects[currentLightboxIndex]
  lightboxImage.src = project.img
  lightboxTitle.textContent = project.title
  lightboxDesc.textContent = project.desc
}

function nextLightbox() {
  currentLightboxIndex = (currentLightboxIndex + 1) % projects.length
  updateLightbox()
}

function prevLightbox() {
  currentLightboxIndex = (currentLightboxIndex - 1 + projects.length) % projects.length
  updateLightbox()
}

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return

  if (e.key === "ArrowRight") nextLightbox()
  if (e.key === "ArrowLeft") prevLightbox()
  if (e.key === "Escape") closeLightbox()
})

// Close lightbox when clicking outside
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox()
})

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "slideUp 0.8s ease-out forwards"
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

document.querySelectorAll(".stat-item").forEach((item) => {
  observer.observe(item)
})

// Animated counter for stats
function animateCounter(element, target) {
  let current = 0
  const increment = target / 50
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current)
    }
  }, 30)
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".stat-number").forEach((stat) => {
          const target = Number.parseInt(stat.getAttribute("data-target"))
          animateCounter(stat, target)
        })
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.3 },
)

const statsSection = document.querySelector(".stats")
if (statsSection) {
  statsObserver.observe(statsSection)
}

// Contact form handling
const contactForm = document.getElementById("contactForm")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Add success animation
    const inputs = contactForm.querySelectorAll("input, textarea")
    inputs.forEach((input) => {
      input.style.borderColor = "var(--success)"
    })

    // Reset form
    setTimeout(() => {
      contactForm.reset()
      inputs.forEach((input) => {
        input.style.borderColor = "rgba(0, 217, 255, 0.2)"
      })
    }, 1500)
  })
}

// Add portfolio item fade-in animation on load
window.addEventListener("load", () => {
  portfolioItems.forEach((item, index) => {
    item.style.animation = `fadeInUp ${0.5 + index * 0.1}s ease-out`
  })
})

// Service card animation on scroll
const serviceCards = document.querySelectorAll(".service-card")
const serviceObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.6s ease-out forwards"
        serviceObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.2 },
)

serviceCards.forEach((card) => {
  serviceObserver.observe(card)
})
