/* ============================================
   Rally & Rosé - Main JavaScript
   Handles navigation and interactive elements
   ============================================ */

/**
 * Wait for DOM to be fully loaded before initializing
 * This ensures all elements are available for manipulation
 */
document.addEventListener('DOMContentLoaded', function() {
	initMobileMenu();
	initSmoothScroll();
	initActiveNavHighlighting();
	initFaqAccordion();
	initScrollAnimations();
});

/* --------------------------------------------
   Mobile Menu Toggle
   Controls the hamburger menu and slide-in nav
   -------------------------------------------- */
function initMobileMenu() {
	// Get DOM elements
	const navToggle = document.querySelector('.nav-toggle');
	const mobileNav = document.querySelector('.mobile-nav');
	const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
	const mobileNavLinks = document.querySelectorAll('.mobile-nav__link');

	// Exit if elements don't exist (e.g., on pages without mobile nav)
	if (!navToggle || !mobileNav) return;

	/**
	 * Toggle the mobile menu open/closed state
	 * Handles both the menu slide-in and the overlay
	 */
	function toggleMenu() {
		// Toggle active class on hamburger button (for X animation)
		navToggle.classList.toggle('nav-toggle--active');

		// Toggle open class on mobile nav (for slide-in)
		mobileNav.classList.toggle('mobile-nav--open');

		// Toggle overlay visibility
		if (mobileNavOverlay) {
			mobileNavOverlay.classList.toggle('mobile-nav-overlay--visible');
		}

		// Toggle body scroll lock when menu is open
		// Prevents background scrolling while menu is visible
		document.body.style.overflow = mobileNav.classList.contains('mobile-nav--open') ? 'hidden' : '';
	}

	/**
	 * Close the mobile menu
	 * Called when clicking overlay or nav links
	 */
	function closeMenu() {
		navToggle.classList.remove('nav-toggle--active');
		mobileNav.classList.remove('mobile-nav--open');
		if (mobileNavOverlay) {
			mobileNavOverlay.classList.remove('mobile-nav-overlay--visible');
		}
		document.body.style.overflow = '';
	}

	// Event listener for hamburger button click
	navToggle.addEventListener('click', toggleMenu);

	// Close menu when clicking the overlay
	if (mobileNavOverlay) {
		mobileNavOverlay.addEventListener('click', closeMenu);
	}

	// Close menu when clicking a nav link
	// This provides better UX - user doesn't have to manually close
	mobileNavLinks.forEach(function(link) {
		link.addEventListener('click', closeMenu);
	});

	// Close menu on escape key press for accessibility
	document.addEventListener('keydown', function(event) {
		if (event.key === 'Escape' && mobileNav.classList.contains('mobile-nav--open')) {
			closeMenu();
		}
	});
}

/* --------------------------------------------
   Smooth Scroll for Anchor Links
   Enables smooth scrolling to sections when
   clicking navigation links with hash (#) hrefs
   -------------------------------------------- */
function initSmoothScroll() {
	// Find all links that start with # (anchor links)
	const anchorLinks = document.querySelectorAll('a[href^="#"]');

	anchorLinks.forEach(function(link) {
		link.addEventListener('click', function(event) {
			// Get the target section ID from the href
			const targetId = this.getAttribute('href');

			// Skip if it's just "#" (often used for placeholder links)
			if (targetId === '#') return;

			// Find the target element
			const targetElement = document.querySelector(targetId);

			if (targetElement) {
				// Prevent default anchor behavior
				event.preventDefault();

				// Get header height for offset calculation
				// This ensures the target isn't hidden behind fixed header
				const header = document.querySelector('.header');
				const headerHeight = header ? header.offsetHeight : 0;

				// Calculate scroll position
				const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

				// Smooth scroll to target
				window.scrollTo({
					top: targetPosition,
					behavior: 'smooth'
				});
			}
		});
	});
}

/* --------------------------------------------
   Active Navigation Highlighting
   Highlights the current page in the navigation
   based on the URL path
   -------------------------------------------- */
function initActiveNavHighlighting() {
	// Get current page filename from URL
	const currentPath = window.location.pathname;
	const currentPage = currentPath.split('/').pop() || 'index.html';

	// Get all navigation links (both desktop and mobile)
	const navLinks = document.querySelectorAll('.nav__link, .mobile-nav__link');

	navLinks.forEach(function(link) {
		// Get the href attribute
		const linkHref = link.getAttribute('href');

		// Check if this link matches the current page
		// Handle both "index.html" and empty/root paths
		const isCurrentPage = (
			linkHref === currentPage ||
			(currentPage === '' && linkHref === 'index.html') ||
			(currentPage === 'index.html' && linkHref === 'index.html')
		);

		// Add or remove active class
		if (isCurrentPage) {
			link.classList.add('nav__link--active', 'mobile-nav__link--active');
		}
	});
}

/* --------------------------------------------
   FAQ Accordion
   Handles expand/collapse of FAQ items
   -------------------------------------------- */
function initFaqAccordion() {
	// Get all FAQ question buttons
	const faqQuestions = document.querySelectorAll('.faq__question');

	// Exit if no FAQ elements exist on the page
	if (faqQuestions.length === 0) return;

	faqQuestions.forEach(function(question) {
		question.addEventListener('click', function() {
			// Get the parent FAQ item
			const faqItem = this.closest('.faq__item');

			// Check if this item is currently open
			const isOpen = faqItem.classList.contains('faq__item--open');

			// Close all other FAQ items first
			// This creates an accordion effect where only one can be open
			document.querySelectorAll('.faq__item--open').forEach(function(openItem) {
				openItem.classList.remove('faq__item--open');
			});

			// Toggle the clicked item (if it was closed, open it)
			if (!isOpen) {
				faqItem.classList.add('faq__item--open');
			}
		});
	});
}

/* --------------------------------------------
   Scroll Animations
   Adds fade-in animations to elements as they
   enter the viewport
   -------------------------------------------- */
function initScrollAnimations() {
	// Elements to animate when they come into view
	const animatedElements = document.querySelectorAll('.highlight-card, .pricing-card, .schedule-item');

	// Exit if no animated elements exist
	if (animatedElements.length === 0) return;

	// Check if Intersection Observer is supported
	if ('IntersectionObserver' in window) {
		// Create observer with options
		const observerOptions = {
			root: null,           // Use viewport as root
			rootMargin: '0px',    // No margin
			threshold: 0.1        // Trigger when 10% visible
		};

		const observer = new IntersectionObserver(function(entries, observer) {
			entries.forEach(function(entry) {
				if (entry.isIntersecting) {
					// Add animation class when element enters viewport
					entry.target.classList.add('animate-fade-in-up');
					// Stop observing this element (animate only once)
					observer.unobserve(entry.target);
				}
			});
		}, observerOptions);

		// Observe each element
		animatedElements.forEach(function(element) {
			// Set initial opacity to 0 for animation
			element.style.opacity = '0';
			observer.observe(element);
		});
	} else {
		// Fallback for browsers without Intersection Observer
		// Just show all elements immediately
		animatedElements.forEach(function(element) {
			element.classList.add('animate-fade-in-up');
		});
	}
}

/* --------------------------------------------
   Header Scroll Effect (Optional Enhancement)
   Changes header appearance on scroll
   Uncomment to enable
   -------------------------------------------- */
/*
function initHeaderScroll() {
	const header = document.querySelector('.header');
	if (!header) return;

	let lastScrollY = window.scrollY;

	window.addEventListener('scroll', function() {
		const currentScrollY = window.scrollY;

		// Add/remove scrolled class based on scroll position
		if (currentScrollY > 100) {
			header.classList.add('header--scrolled');
		} else {
			header.classList.remove('header--scrolled');
		}

		// Optional: Hide header on scroll down, show on scroll up
		// if (currentScrollY > lastScrollY && currentScrollY > 200) {
		//     header.classList.add('header--hidden');
		// } else {
		//     header.classList.remove('header--hidden');
		// }

		lastScrollY = currentScrollY;
	});
}
*/
