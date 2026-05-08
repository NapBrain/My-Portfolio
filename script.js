const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// Toggle Mobile Menu
menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
    menuIcon.classList.toggle('fa-xmark');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.onclick = () => {
        navLinks.classList.remove('active');
        menuIcon.classList.remove('fa-xmark');
    }
});

const contactForm = document.querySelector('#contact-form');
const statusMsg = document.querySelector('#form-status');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.querySelector('#submit-btn');
    
    btn.innerText = "Sending...";
    btn.disabled = true;

    // To fully satisfy the "Cloudflare" requirement, he would point this 'fetch' 
    // to a Cloudflare Worker URL later.
    try {
        // Simulate a backend call for now
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        statusMsg.innerText = "Message sent successfully! I'll get back to you soon.";
        statusMsg.style.color = "#FFB173";
        contactForm.reset();
    } catch (err) {
        statusMsg.innerText = "Something went wrong. Please try again.";
    } finally {
        btn.innerText = "Send Message";
        btn.disabled = false;
    }
});