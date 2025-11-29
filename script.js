const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    burger.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!burger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        burger.classList.remove('active');
    }
});

// Close menu when clicking a link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        burger.classList.remove('active');
    });
});

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all about boxes
document.addEventListener('DOMContentLoaded', () => {
    const boxes = document.querySelectorAll('.about-box');
    boxes.forEach(box => observer.observe(box));
});

const historyObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const historyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, historyObserverOptions);

// Observe history elements
document.addEventListener('DOMContentLoaded', () => {
    const factBoxes = document.querySelectorAll('.fact-box');
    const historyContent = document.querySelector('.history-content');
    
    factBoxes.forEach(box => historyObserver.observe(box));
    if (historyContent) historyObserver.observe(historyContent);
});

// How To Get There - Side Panel Toggle
var destinationBtn = document.getElementById('destination-btn');
var sidePanel = document.getElementById('sidePanel');
var howContent = document.getElementById('howContent');
var btnText = document.getElementById('btnText');
var isPanelOpen = false;

if (destinationBtn) {
    destinationBtn.addEventListener('click', function() {
        isPanelOpen = !isPanelOpen;
        
        if (isPanelOpen) {
            sidePanel.classList.add('open');
            howContent.classList.add('shifted');
            btnText.textContent = 'Directions';
        } else {
            sidePanel.classList.remove('open');
            howContent.classList.remove('shifted');
            btnText.textContent = 'Directions';
        }
    });
}

// Carousel Functionality
var carouselWrapper = document.getElementById('carouselWrapper');
var prevBtn = document.getElementById('prevBtn');
var nextBtn = document.getElementById('nextBtn');
var indicatorsContainer = document.getElementById('indicators');

if (carouselWrapper && prevBtn && nextBtn) {
    var slides = carouselWrapper.querySelectorAll('.activity-card');
    var currentSlide = 0;
    var totalSlides = slides.length;

    // Create indicators
    for (var i = 0; i < totalSlides; i++) {
        var indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (i === 0) indicator.classList.add('active');
        indicator.setAttribute('data-slide', i);
        indicatorsContainer.appendChild(indicator);
    }

    var indicators = indicatorsContainer.querySelectorAll('.indicator');

    // Update carousel position
    function updateCarousel() {
        var offset = -currentSlide * 100;
        carouselWrapper.style.transform = 'translateX(' + offset + '%)';
        
        // Update indicators
        indicators.forEach(function(indicator, index) {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    // Next button
    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    });

    // Previous button
    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    });

    // Indicator click
    indicators.forEach(function(indicator) {
        indicator.addEventListener('click', function() {
            currentSlide = parseInt(this.getAttribute('data-slide'));
            updateCarousel();
        });
    });

    // Auto-play (optional)
    var autoplayInterval = setInterval(function() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }, 5000); // Change slide every 5 seconds

    // Pause autoplay on hover
    carouselWrapper.addEventListener('mouseenter', function() {
        clearInterval(autoplayInterval);
    });

    carouselWrapper.addEventListener('mouseleave', function() {
        autoplayInterval = setInterval(function() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }, 5000);
    });
}

// Personal Reviews Scroll Animation
var reviewsContainer = document.getElementById('reviewsContainer');

if (reviewsContainer) {
    var reviewsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                reviewsContainer.classList.add('expanded');
                reviewsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px'
    });

    reviewsObserver.observe(reviewsContainer);
}

// Flippable Image - Click to Flip
var flipCard = document.getElementById('flipCard');

if (flipCard) {
    flipCard.addEventListener('click', function() {
        this.classList.toggle('flipped');
    });
}

var navbar = document.querySelector('.navbar');

if (navbar) {
    // Small delay before expanding
    setTimeout(function() {
        navbar.classList.add('expanded');
    }, 300);
}

var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.navbar ul li a');

function setActiveLink() {
    var scrollPosition = window.pageYOffset + 200; // Adjust offset as needed
    
    sections.forEach(function(section) {
        var sectionTop = section.offsetTop;
        var sectionHeight = section.clientHeight;
        var sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(function(link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Run on scroll
window.addEventListener('scroll', setActiveLink);

// Run on page load
setActiveLink();