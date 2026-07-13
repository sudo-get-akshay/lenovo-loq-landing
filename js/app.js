// ==========================================================================
// Lenovo LOQ Landing Page JavaScript Operations
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Bento Spotlight Card Position Tracker
  const spotlightCards = document.querySelectorAll('.spotlight-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 2. Intersection Observer for Scroll Reveals and Animations
  const revealElems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // Trigger GPU stats bar animation when RTX card enters viewport
        const fpsBars = entry.target.querySelectorAll('.fps-bar');
        if (fpsBars.length > 0) {
          fpsBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            // Timeout creates a tiny delay for visually premium feel
            setTimeout(() => {
              bar.style.width = targetWidth;
            }, 150);
          });
        }
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElems.forEach(el => revealObserver.observe(el));

  // 3. Responsive Navigation Drawer Trigger
  const navToggle = document.getElementById('nav-toggle-btn');
  const mobileMenu = document.getElementById('mobile-nav-menu');
  
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      navToggle.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking link items
    const mobileLinks = mobileMenu.querySelectorAll('a, .btn');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navToggle.textContent = '☰';
        document.body.style.overflow = '';
      });
    });
  }

  // 4. Specifications Comparison Tabs Controller
  const tabButtons = document.querySelectorAll('.spec-tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const tabId = btn.getAttribute('data-tab');
      document.querySelectorAll('.specs-table').forEach(table => {
        table.style.display = table.id === tabId ? 'table' : 'none';
      });
    });
  });

  // 5. Slideshow Gallery Transitions
  const track = document.getElementById('gallery-track-elem');
  const dots = document.querySelectorAll('.gallery-dot');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  
  if (track && dots.length > 0) {
    let currentSlide = 0;
    const totalSlides = 4;
    
    function goToSlide(slideIndex) {
      if (slideIndex < 0) slideIndex = totalSlides - 1;
      if (slideIndex >= totalSlides) slideIndex = 0;
      currentSlide = slideIndex;
      
      // Update sliding track
      track.style.transform = `translateX(-${currentSlide * 25}%)`;
      
      // Update DOTS active visual
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }
    
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const slideIdx = parseInt(dot.getAttribute('data-slide'));
        goToSlide(slideIdx);
      });
    });
    
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
      nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    }
    
    // Auto slide play every 6 seconds
    let autoSlideInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, 6000);
    
    // Pause auto slide on manual hover/interaction
    const galleryContainer = document.querySelector('.gallery-container');
    if (galleryContainer) {
      galleryContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
      });
      galleryContainer.addEventListener('mouseleave', () => {
        autoSlideInterval = setInterval(() => {
          goToSlide(currentSlide + 1);
        }, 6000);
      });
    }
  }

  // 6. Interactive Configurator & Live Price Calculator (in INR)
  const configOptions = document.querySelectorAll('.config-option');
  const swatchButtons = document.querySelectorAll('.swatch-btn');
  const liveTotal = document.getElementById('live-total');
  const summaryText = document.getElementById('summary-text');
  const buyBtn = document.getElementById('buy-cta-btn');
  
  if (liveTotal && summaryText) {
    let currentGPU = 'RTX 4060';
    let currentRAM = '32GB DDR5';
    let currentColor = 'Luna Grey';
    
    const basePrice = 109999; // Base price in INR
    let gpuPriceDiff = 0;
    let ramPriceDiff = 0;
    
    function recalculateTotal() {
      const finalPrice = basePrice + gpuPriceDiff + ramPriceDiff;
      // Format number to en-IN representation (e.g. ₹1,09,999)
      liveTotal.textContent = `₹${finalPrice.toLocaleString('en-IN')}`;
      summaryText.textContent = `${currentGPU}, ${currentRAM}, ${currentColor}`;
    }
    
    configOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        const type = opt.getAttribute('data-type');
        const priceOffset = parseInt(opt.getAttribute('data-price'));
        const label = opt.getAttribute('data-label');
        
        // Remove active state from group siblings
        const parentGroup = opt.closest('.config-group');
        if (parentGroup) {
          parentGroup.querySelectorAll('.config-option').forEach(sibling => {
            sibling.classList.remove('active');
          });
        }
        opt.classList.add('active');
        
        // Update selection offsets
        if (type === 'gpu') {
          gpuPriceDiff = priceOffset;
          currentGPU = label;
        } else if (type === 'ram') {
          ramPriceDiff = priceOffset;
          currentRAM = label;
        }
        recalculateTotal();
      });
    });
    
    swatchButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        swatchButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentColor = btn.getAttribute('data-color');
        recalculateTotal();
      });
    });
    
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        alert(`🛒 Simulated Order Received!\n\nConfiguration:\n- GPU: ${currentGPU}\n- RAM: ${currentRAM}\n- Finish: ${currentColor}\n\nSimulated Price: ${liveTotal.textContent}\n\n(This is a demo/mock transaction under assignment guidelines. No real payment is processed.)`);
      });
    }
  }
});
