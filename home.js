document.addEventListener("DOMContentLoaded", () => {
    const exploreBtn = document.querySelector(".butoni");
    if (exploreBtn) {
        exploreBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "perfumes.html";
        });
    }

    const registerBtn = document.getElementById("register-btn");
    if (registerBtn) {
        registerBtn.addEventListener("click", () => {
            window.location.href = "register.html";
        });
    }

    const searchBtn = document.getElementById("search-btn");
    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            const searchQuery = prompt("Enter the name of the perfume you are looking for (e.g. Miss Dior):");
            if (searchQuery && searchQuery.trim() !== "") {
                localStorage.setItem("searchQuery", searchQuery.trim().toLowerCase());
                window.location.href = "perfumes.html";
            }
        });
    }

    const cartCountElement = document.getElementById("cart-count");
    const shopBtn = document.getElementById("shop-btn");

    function updateCart() {
        const cart = JSON.parse(localStorage.getItem("aromaCart")) || [];
        const totalItems = cart.reduce((total, item) => total + (item.quantity || 1), 0);
        if (cartCountElement) {
            cartCountElement.textContent = totalItems;
        }
    }

    if (shopBtn) {
        shopBtn.addEventListener("click", () => {
            const cart = JSON.parse(localStorage.getItem("aromaCart")) || [];
            if (cart.length === 0) {
                alert("Your cart is empty! Go to 'Perfumes' to add fragrances.");
            } else {
                const list = cart.map(p => `- ${p.name} (${p.quantity || 1})`).join("\n");
                alert("Perfumes in your cart:\n\n" + list);
            }
        });
    }

    updateCart();
});
        
    
