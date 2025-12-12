// Sample product data
const products = [
    {
        id: 1,
        name: 'Chanel No. 5',
        description: 'Një parfum klasik me aroma të freskëta dhe të ëmblësira.',
        price: '120€',
        image: 'https://www.chanel.com/emea/img/prd-emea/sys-master/content/h39/ha3/8823527505950'
    },
    {
        id: 2,
        name: 'Dior Sauvage',
        description: 'Një parfum mashkullor me aroma të freskëta dhe të forta.',
        price: '95€',
        image: 'https://tse2.mm.bing.net/th/id/OIP.mr_qUfmspiQVLK0JJ7t_qgHaIr?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3'
    },
    {
        id: 3,
        name: 'J\'adore Dior',
        description: 'Një parfum elegant për gra me aroma lulesh dhe frutash.',
        price: '110€',
        image: 'https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw0be585c5/Y0715201/Y0715201_F071524009_E01_GHC.jpg?sw=800&sh=800&sm=fit'
    },
    {
        id: 4,
        name: 'Bleu de Chanel',
        description: 'Një parfum sofistiku për burra me nota të thella dhe të freskëta.',
        price: '130€',
        image: 'https://ifragranceofficial.com/wp-content/uploads/2023/05/bleu-de-chanel-eau-de-toilette.webp'
    },
    {
        id: 5,
        name: 'Black Opium',
        description: 'Një parfum misterioz dhe tërheqës me aroma kafeje dhe lulesh të bardha.',
        price: '85€',
        image: 'https://www.yslbeautyus.com/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-ysl-master-catalog/default/dw005e84a1/Black%20Opium%20Packshots/BO%20Le%20Parfum/3614273863360.jpg?sw=800&sh=800&sm=fit'
    },
    {
        id: 6,
        name: 'Acqua di Giò',
        description: 'Një parfum freskësues për burra me nota deti dhe qyteti.',
        price: '100€',
        image: 'https://media.sephora.eu/content/dam/digital/pim/published/A/ARMANI/P1000207909/111539-media_3.jpg?sw=800&sh=800&sm=fit'
    }
];

// DOM Elements
const navToggle = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const productGrid = document.querySelector('.product-grid');
const contactForm = document.getElementById('contact-form');

// Toggle mobile menu
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Display products
function displayProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${product.price}</p>
                <button class="btn" onclick="addToCart(${product.id})">Shto në Shportë</button>
            </div>
        </div>
    `).join('');
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // In a real application, you would add the product to a shopping cart
        alert(`${product.name} është shtuar në shportë!`);
        // Here you would typically update the cart count in the UI
    }
}

// Handle contact form submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        alert('Faleminderit për mesazhin tuaj! Do t\'ju kontaktojmë së shpejti.');
        
        // Reset form
        this.reset();
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll animation
window.addEventListener('scroll', revealOnScroll);

function revealOnScroll() {
    const reveals = document.querySelectorAll('.product-card, .about-content, .contact-container');
    
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    revealOnScroll();
});

// Add animation to elements when they come into view
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .about-content, .contact-container').forEach(el => {
    observer.observe(el);
});
