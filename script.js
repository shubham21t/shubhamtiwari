// 1. Initialize EmailJS with your Public Key ONLY
(function() {
    emailjs.init("7wogn8U08fH0QgyDV"); 
})();

// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
    });
}

// 2. Handle the Contact Form Submission
window.onload = function() {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Prevent the default page reload
            event.preventDefault();

            // Show a loading state
            formStatus.style.display = 'block';
            formStatus.innerText = 'Sending message...';
            formStatus.style.color = '#cbd5e1';

            // 3. Send the form via EmailJS
            // Make sure these IDs match your current EmailJS dashboard
            emailjs.sendForm('service_a5y3xig', 'template_8pgattl', this)
                .then(function() {
                    console.log('SUCCESS!');
                    formStatus.innerText = 'Message sent successfully! I will get back to you soon.';
                    formStatus.style.color = '#38bdf8';
                    contactForm.reset(); // Clear the form
                }, function(error) {
                    console.log('FAILED...', error);
                    formStatus.innerText = 'Failed to send the message. Please try again later.';
                    formStatus.style.color = 'red';
                });
        });
    }
}