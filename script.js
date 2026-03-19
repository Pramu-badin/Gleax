// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Booking Modal Functions
let currentRoomPrice = 0;

function openBookingModal(roomName, price) {
    const modal = document.getElementById('bookingModal');
    document.getElementById('selectedRoom').value = roomName;
    document.getElementById('modalRoomInfo').textContent = `Booking ${roomName} - $${price}/night`;
    currentRoomPrice = price;
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkin').min = today;
    document.getElementById('checkout').min = today;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    calculateTotal();
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('bookingForm').reset();
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
}

function selectPayment(element, method) {
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    document.getElementById('paymentMethod').value = method;
}

function calculateTotal() {
    const checkin = new Date(document.getElementById('checkin').value);
    const checkout = new Date(document.getElementById('checkout').value);
    
    if (checkin && checkout && checkout > checkin) {
        const nights = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
        const total = nights * currentRoomPrice;
        document.getElementById('priceDisplay').textContent = `Total: $${total} (${nights} nights)`;
    } else {
        document.getElementById('priceDisplay').textContent = `Total: $${currentRoomPrice} (1 night)`;
    }
}

document.getElementById('checkin').addEventListener('change', calculateTotal);
document.getElementById('checkout').addEventListener('change', calculateTotal);

// Booking Form Submission
document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const paymentMethod = document.getElementById('paymentMethod').value;
    if (!paymentMethod) {
        alert('Please select a payment method');
        return;
    }

    const room = document.getElementById('selectedRoom').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const name = document.getElementById('guestName').value;

    alert(`Booking Confirmed!\n\nRoom: ${room}\nGuest: ${name}\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nPayment: ${paymentMethod.toUpperCase()}\n\nThank you for choosing GLEAX Hotel!`);
    closeBookingModal();
});

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    // Simple validation
    if (name.length < 2) {
        alert('Please enter a valid name');
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (phone.length < 10) {
        alert('Please enter a valid phone number');
        return;
    }

    alert(`Thank you ${name}! Your message has been sent successfully. We will contact you soon.`);
    e.target.reset();
});

// Close modal when clicking outside
document.getElementById('bookingModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('bookingModal')) {
        closeBookingModal();
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Gallery image click (simple lightbox effect)
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        // In a real implementation, this would open a lightbox
        console.log('Gallery image clicked:', img.src);
    });
});