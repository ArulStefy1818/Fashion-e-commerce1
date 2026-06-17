const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
});

const buttons = document.querySelectorAll(".shop-btn");

buttons.forEach(button => {

    button.addEventListener("click", function(e){

        e.preventDefault();

        const card = this.closest(".shirt-card");

        const product = {
            name: card.dataset.name,
            price: card.dataset.price,
            image: card.dataset.image
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

         

    });

});

function updateCartCount(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const count = document.getElementById("cart-count");

    if(count){
        count.textContent = cart.length;
    }
}

updateCartCount();


AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

document.getElementById("newsletterForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    // Empty check
    if(email === ""){
        alert("Please enter your email address.");
        return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    // Success message
    alert("Thank you for subscribing!");

    // Redirect to 404 page
    window.location.href = "404.html";

});
