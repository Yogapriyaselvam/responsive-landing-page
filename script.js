// 1. Mobile Menu Logic
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. Cart Interaction Logic
let count = 0;
const cartCount = document.getElementById('cart-count');
const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Increment Cart
        count++;
        cartCount.textContent = count;
        
        // Visual Feedback (Interaction)
        const foodName = e.target.parentElement.querySelector('h3').innerText;
        alert(`${foodName} added to your choice!`);
        
        // Small animation on cart icon
        cartCount.style.transform = "scale(1.5)";
        setTimeout(() => {
            cartCount.style.transform = "scale(1)";
        }, 200);
    });
});

// 3. Smooth Close Mobile Menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});