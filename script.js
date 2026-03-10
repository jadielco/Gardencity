// Page load animations
window.addEventListener('load', () => {
    // Animate header title
    const headerTitle = document.querySelector('header h1');
    if (headerTitle) {
        headerTitle.style.animation = 'slideInUp 0.8s ease-out';
    }
    
    // Animate hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.animation = 'fadeInScale 1s ease-out';
    }
    
    // Cascade animation for stats
    const stats = document.querySelectorAll('.stat');
    stats.forEach((stat, idx) => {
        setTimeout(() => {
            stat.style.animation = `slideInUp 0.6s ease-out forwards`;
        }, idx * 150);
    });
});

// Form validation and submission
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
        document.getElementById('errorMessage').style.display = 'none';
        document.getElementById('successMessage').style.display = 'none';
        
        // Get form values
        const fname = document.getElementById('fname').value.trim();
        const lname = document.getElementById('lname').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const grade = document.getElementById('grade').value;
        const program = document.getElementById('program').value;
        
        let hasErrors = false;
        
        // Validate First Name
        if (!fname) {
            document.getElementById('fnameError').textContent = 'First name is required';
            document.getElementById('fname').classList.add('has-error');
            hasErrors = true;
        } else if (fname.length < 2) {
            document.getElementById('fnameError').textContent = 'First name must be at least 2 characters';
            document.getElementById('fname').classList.add('has-error');
            hasErrors = true;
        } else {
            document.getElementById('fname').classList.remove('has-error');
        }
        
        // Validate Last Name
        if (!lname) {
            document.getElementById('lnameError').textContent = 'Last name is required';
            document.getElementById('lname').classList.add('has-error');
            hasErrors = true;
        } else if (lname.length < 2) {
            document.getElementById('lnameError').textContent = 'Last name must be at least 2 characters';
            document.getElementById('lname').classList.add('has-error');
            hasErrors = true;
        } else {
            document.getElementById('lname').classList.remove('has-error');
        }
        
        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required';
            document.getElementById('email').classList.add('has-error');
            hasErrors = true;
        } else if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            document.getElementById('email').classList.add('has-error');
            hasErrors = true;
        } else {
            document.getElementById('email').classList.remove('has-error');
        }
        
        // Validate Phone
        const phoneRegex = /^[\d\s\-\(\)\+]+$/;
        if (!phone) {
            document.getElementById('phoneError').textContent = 'Phone number is required';
            document.getElementById('phone').classList.add('has-error');
            hasErrors = true;
        } else if (!phoneRegex.test(phone)) {
            document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
            document.getElementById('phone').classList.add('has-error');
            hasErrors = true;
        } else {
            document.getElementById('phone').classList.remove('has-error');
        }
        
        // Validate Grade
        if (!grade) {
            document.getElementById('gradeError').textContent = 'Please select a grade level';
            document.getElementById('grade').classList.add('has-error');
            hasErrors = true;
        } else {
            document.getElementById('grade').classList.remove('has-error');
        }
        
        // Validate Program
        if (!program) {
            document.getElementById('programError').textContent = 'Please select an interested program';
            document.getElementById('program').classList.add('has-error');
            hasErrors = true;
        } else {
            document.getElementById('program').classList.remove('has-error');
        }
        
        if (hasErrors) {
            document.getElementById('errorMessage').style.display = 'block';
            document.getElementById('errorText').textContent = 'Please fix the errors above and try again.';
            return;
        }
        
        // If all validations pass, show success message
        document.getElementById('successMessage').style.display = 'block';
        
        // Optionally reset form after delay
        setTimeout(() => {
            registrationForm.reset();
            document.getElementById('successMessage').style.display = 'none';
        }, 3000);
    });
    
    // Real-time validation on blur
    document.getElementById('fname').addEventListener('blur', function() {
        const error = document.getElementById('fnameError');
        if (this.value.trim().length < 2 && this.value.trim()) {
            error.textContent = 'First name must be at least 2 characters';
        } else {
            error.textContent = '';
        }
    });
    
    document.getElementById('lname').addEventListener('blur', function() {
        const error = document.getElementById('lnameError');
        if (this.value.trim().length < 2 && this.value.trim()) {
            error.textContent = 'Last name must be at least 2 characters';
        } else {
            error.textContent = '';
        }
    });
    
    document.getElementById('email').addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const error = document.getElementById('emailError');
        if (this.value.trim() && !emailRegex.test(this.value.trim())) {
            error.textContent = 'Please enter a valid email address';
        } else {
            error.textContent = '';
        }
    });
}
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        // only perform smooth scrolling for same-page anchors with a valid ID
        if (targetId.startsWith('#') && targetId.length > 1) {
            e.preventDefault();
            const targetElem = document.querySelector(targetId);
            if (targetElem) {
                targetElem.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// FAQ toggle
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
        const ans = q.nextElementSibling;
        ans.classList.toggle('visible');
    });
});

// Back-to-top button
const toTopBtn = document.getElementById('toTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        toTopBtn.style.display = 'block';
    } else {
        toTopBtn.style.display = 'none';
    }
});

toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Rotating status messages
const statusElem = document.getElementById('submission-status');
const messages = [
    '🎓 Registration Open! Submit your form now. 🎓',
    '📚 New AP Physics course coming soon!',
    '🏆 Congratulations to our robotics champions!',
    '🤝 Join a club and make new friends!'
];
let msgIndex = 0;
setInterval(() => {
    msgIndex = (msgIndex + 1) % messages.length;
    statusElem.textContent = messages[msgIndex];
}, 5000);

// Highlight active nav link on scroll
const sections = document.querySelectorAll('main section, #contact');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Scroll-reveal effect for sections
const observerOptions = {
    threshold: 0.1
};
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

sections.forEach(sec => {
    sec.classList.add('reveal');
    revealObserver.observe(sec);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');
navToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
});
// hide mobile menu upon link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navList.classList.contains('show')) {
            navList.classList.remove('show');
        }
    });
});

// Header shrink on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        header.classList.add('shrink');
    } else {
        header.classList.remove('shrink');
    }
});

// filter subjects and clubs
const searchInput = document.getElementById('subjectSearch');
if (searchInput) {
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const subjectItems = document.querySelectorAll('#subjectList li');
        const clubItems = document.querySelectorAll('#clubList li');
        subjectItems.forEach(li => {
            li.style.display = li.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
        clubItems.forEach(li => {
            li.style.display = li.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}
// Parallax effect for gallery images
window.addEventListener('scroll', () => {
    const images = document.querySelectorAll('.gallery-image');
    images.forEach((img, index) => {
        const scrollPos = window.pageYOffset;
        img.style.transform = `translateY(${scrollPos * 0.3 * (index % 2 === 0 ? 1 : -1)}px) scale(1)`;
    });
});

// Stagger animation for cards on scroll
const cards = document.querySelectorAll('.info-card, .event-card, .achievement-badge');
const cardObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.animation = `fadeInScale 0.6s ease-out forwards`;
            }, index * 100);
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => cardObserver.observe(card));

// Add cursor glow effect to cards
const allCards = document.querySelectorAll('.info-card, .event-card, .achievement-badge, .card-section');
allCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(78,205,196,0.2) 0%, transparent 60%), linear-gradient(135deg, ${card.style.background || 'transparent'} 0%, transparent 100%)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.background = '';
    });
});

// Add input field animations
const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], select');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 15px rgba(78,205,196,0.7)';
        this.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});
// Stats counter animation
const counters = document.querySelectorAll('.stat-count');
const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = +el.getAttribute('data-target');
            let count = 0;
            const increment = target / 100;
            const update = () => {
                count += increment;
                if (count < target) {
                    el.textContent = Math.floor(count);
                    requestAnimationFrame(update);
                } else {
                    el.textContent = target;
                }
            };
            update();
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// Testimonial slider
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;
const nextBtn = document.getElementById('nextSlide');
const prevBtn = document.getElementById('prevSlide');
function showSlide(index) {
    slides.forEach((s, i) => {
        s.classList.toggle('active', i === index);
    });
}
nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});
prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});
// auto rotate
setInterval(() => {
    nextBtn.click();
}, 5000);

// Countdown timer
const countdownElem = document.getElementById('countdownTimer');
function updateCountdown() {
    const deadline = new Date('June 1, 2026 23:59:59');
    const now = new Date();
    const diff = deadline - now;
    if (diff <= 0) {
        countdownElem.textContent = '0d 0h 0m';
    } else {
        const days = Math.floor(diff / (1000*60*60*24));
        const hours = Math.floor((diff / (1000*60*60)) % 24);
        const mins = Math.floor((diff / (1000*60)) % 60);
        countdownElem.textContent = `${days}d ${hours}h ${mins}m`;
    }
}
setInterval(updateCountdown, 60000);
updateCountdown();

// Modal
const modal = document.getElementById('modal');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');
openModal.addEventListener('click', () => {
    modal.style.display = 'block';
});
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});
window.addEventListener('click', e => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// auto show modal after a short delay to prompt registration
setTimeout(() => {
    if (modal) {
        modal.style.display = 'block';
    }
}, 10000); // 10 seconds after page load


