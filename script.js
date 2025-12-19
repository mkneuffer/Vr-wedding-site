document.addEventListener('DOMContentLoaded', () => {
  // --- Navbar Logic ---
  const nav = document.querySelector('nav');
  const navLogoText = document.querySelectorAll('.nav-logo-text');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.querySelector('.menu-icon');
  const closeIcon = document.querySelector('.close-icon');
  
  // Check if we are on the homepage (transparent nav initially)
  const isHome = document.body.classList.contains('page-home');

  function updateNavbar() {
    const isScrolled = window.scrollY > 50;
    const isMobileOpen = !mobileMenu.classList.contains('hidden');
    
    // Background
    if (isScrolled || isMobileOpen || !isHome) {
      nav.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'py-4');
      nav.classList.remove('bg-transparent', 'py-6');
      
      // Text Colors -> Dark
      navLogoText.forEach(el => el.classList.remove('text-white'));
      navLogoText.forEach(el => el.classList.add('text-stone-900'));
      
      navLinks.forEach(el => {
        el.classList.remove('text-white');
        el.classList.add('text-stone-900');
      });
      
      // Icons
      if(menuIcon) menuIcon.classList.replace('text-white', 'text-stone-900');
      
    } else {
      // Transparent State (Only on Home top)
      nav.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'py-4');
      nav.classList.add('bg-transparent', 'py-6');
      
      // Text Colors -> White
      navLogoText.forEach(el => el.classList.remove('text-stone-900'));
      navLogoText.forEach(el => el.classList.add('text-white'));
      
      navLinks.forEach(el => {
        el.classList.remove('text-stone-900');
        el.classList.add('text-white');
      });

       // Icons
       if(menuIcon) menuIcon.classList.replace('text-stone-900', 'text-white');
    }
  }

  window.addEventListener('scroll', updateNavbar);
  // Initial check
  updateNavbar();

  // Mobile Menu Toggle
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      }
      updateNavbar();
    });
  }

  // --- Hero Parallax (Home Only) ---
  const heroContainer = document.getElementById('hero-bg');
  if (heroContainer) {
    window.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;

      heroContainer.style.transform = `scale(1.1) translate(${-x}px, ${-y}px)`;
    });
  }

  // --- VR Preview Animation (Experience Page) ---
  const scrollContainer = document.getElementById('vr-scroll-container');
  const vrWrapper = document.getElementById('vr-wrapper');
  
  if (scrollContainer && vrWrapper) {
    let isHovering = false;
    let animationFrame;

    vrWrapper.addEventListener('mouseenter', () => {
      isHovering = true;
      document.getElementById('vr-overlay').classList.add('opacity-0');
    });

    vrWrapper.addEventListener('mouseleave', () => {
      isHovering = false;
      document.getElementById('vr-overlay').classList.remove('opacity-0');
    });

    const animateScroll = () => {
      if (!isHovering) {
        // Endless scroll logic
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0;
        } else {
          scrollContainer.scrollLeft += 1;
        }
      }
      animationFrame = requestAnimationFrame(animateScroll);
    };
    
    animationFrame = requestAnimationFrame(animateScroll);
  }
});