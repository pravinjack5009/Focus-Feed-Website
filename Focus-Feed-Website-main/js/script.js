// Focus Feed Main JavaScript

document.addEventListener('DOMContentLoaded', () => {

    /* ==============================================
       1. Sticky Header & Smooth Scroll
    ============================================== */
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                // Close mobile menu if open
                const navbar = document.querySelector('.navbar');
                navbar.classList.remove('active');

                // Scroll to target
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    /* ==============================================
       2. Mobile Menu Toggle
    ============================================== */
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');

    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
        // Animate hamburger lines if needed, or simple css toggle is enough

        // Optional: Body Lock
        // document.body.style.overflow = navbar.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navbar.contains(e.target) && navbar.classList.contains('active')) {
            navbar.classList.remove('active');
        }
    });

    /* ==============================================
       3. Testimonial Slider
    ============================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    function showSlide(index) {
        // Wrap around
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Hide all
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Show current
        slides[currentSlide].classList.add('active');
    }

    if (slides.length > 0) {
        if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
        if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

        // Auto slide
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000); // 5 seconds
    }

    /* ==============================================
       4. Form Validation & Submission
    ============================================== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Simple Validation
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const statusDiv = document.querySelector('.form-status');

            if (name && email && message) {
                const submitBtn = contactForm.querySelector('button');
                const originalText = submitBtn.innerText;

                submitBtn.innerText = 'Opening Email...';
                submitBtn.disabled = true;

                // Construct Mailto Link
                // This opens the user's default email client with the message pre-filled
                const subjectEncoded = encodeURIComponent(subject || 'New Contact Form Submission');
                const bodyEncoded = encodeURIComponent(
                    `Name: ${name}\n` +
                    `Email: ${email}\n\n` +
                    `Message:\n${message}`
                );

                const mailtoLink = `mailto:praveendivya96@gmail.com?subject=${subjectEncoded}&body=${bodyEncoded}`;

                // SweetAlert Success Message
                Swal.fire({
                    title: 'Message Sent Successfully!',
                    text: 'Thank you for contacting FocusFeed. We have received your message and will get back to you shortly.',
                    icon: 'success',
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#3a86ff'
                }).then((result) => {
                    // Redirect after user sees the alert (or immediately if preferred, but 'then' is better for UX)
                    window.location.href = mailtoLink;

                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    contactForm.reset();
                });

                // Fallback timeout in case user doesn't click OK quickly? 
                // Actually, let's just trigger the mailto after a short delay regardless of click 
                // or just wait for click. Standard practice for these static forms is tricky. 
                // Let's stick to the promise, OR maybe set a timeout to open it anyway.
                // Reverting to immediate open after short delay to ensure popup is seen.
                setTimeout(() => {
                    window.location.href = mailtoLink;
                }, 1500);
            } else {
                statusDiv.innerHTML = '<p style="color: red; margin-top: 10px;">Please fill in all required fields.</p>';
            }
        });
    }

    /* ==============================================
       5. Scroll Animation (Fade In Up)
    ============================================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, observerOptions);

    // Select elements to animate
    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));


    /* ==============================================
       6. Portfolio Filtering
    ============================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add to clicked
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    const categories = item.getAttribute('data-category');

                    if (filterValue === 'all' || categories.includes(filterValue)) {
                        item.classList.remove('hidden');
                        // Optional: Add fade-in animation
                        item.style.opacity = '0';
                        setTimeout(() => item.style.opacity = '1', 50);
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }


});
