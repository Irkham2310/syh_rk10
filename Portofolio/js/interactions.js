document.addEventListener('DOMContentLoaded', () => {
    // --- Typing Effect ---
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const text = "Syah Irkham Ramadhan";
        let index = 0;

        // Clear initial text
        typingElement.textContent = "";

        function type() {
            if (index < text.length) {
                typingElement.textContent += text.charAt(index);
                index++;
                setTimeout(type, 100); // Typing speed
            } else {
                // Remove cursor blink effect after typing is done
                typingElement.classList.remove('border-r-4');
            }
        }

        // Start typing after a small delay
        setTimeout(type, 500);
    }

    // --- Contact Form ---
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const btn = document.getElementById('formBtn');
            const originalText = btn.innerHTML;

            // Loading State
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            btn.classList.add('opacity-75', 'cursor-not-allowed');

            // Send Data via Formspark
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            fetch('https://submit-form.com/tv8YMHfu4', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
                .then(response => {
                    if (response.ok) {
                        // Success State
                        const successModal = document.getElementById('successModal');
                        if (successModal) {
                            successModal.classList.remove('hidden');
                            successModal.classList.add('flex');
                        }
                        // Reset Form
                        contactForm.reset();
                    } else {
                        alert('Oops! Something went wrong. Please try again.');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('Connection error. Please check your internet.');
                })
                .finally(() => {
                    // Reset Button
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.classList.remove('opacity-75', 'cursor-not-allowed');
                });
        });
    }
});

// Function to close Success Modal
function closeSuccessModal() {
    const successModal = document.getElementById('successModal');
    if (successModal) {
        successModal.classList.add('hidden');
        successModal.classList.remove('flex');
    }
}
