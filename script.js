

const productCards = document.querySelectorAll(".product-card");

productCards.forEach((card) => {
    const button = card.querySelector("button");

    if (button) {
        button.addEventListener("click", () => {
            const name = card.querySelector("h3").textContent;
            const price = card.querySelector("p").textContent;

            window.location.href =
                "product.html?name=" + encodeURIComponent(name) +
                "&price=" + encodeURIComponent(price);
        });
    }
});

console.log("GlowNest website is running!");

// GlowNest Product Search

const searchInput = document.getElementById("productSearch");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = this.value.toLowerCase();

        productCards.forEach((card) => {
            const productName = card.querySelector("h3").textContent.toLowerCase();

            if (productName.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// GlowNest Category Filters

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.category;

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        productCards.forEach((card) => {
            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

    });
});
