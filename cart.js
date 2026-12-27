
const currentUser = localStorage.getItem("currentUser");

const cartKey = `cart_${currentUser}`;

let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

displayCart(cart);


function displayCart(data) {

    let container = document.getElementById("cart-container");

    container.innerHTML = "";

    if (data.length === 0) {

        if (cart.length === 0) {

            container.innerHTML = `
                <div class="empty">
                    🥡 <h2>Your Basket is Empty!</h2>
                    <p>Explore our menu and add your favourite food.</p>
                </div>
            `;

        } else {

            container.innerHTML = `
                <div class="empty">
                    <h2>No matching food items found!</h2>
                    <p>Try searching with another name.</p>
                </div>
            `;

        }

        return;
    }

    data.forEach(recipe => {

        container.innerHTML += `

        <div class="cart-card">

            <img src="${recipe.image}" alt="${recipe.name}">

            <h2>${recipe.name}</h2>

            <p>${recipe.description || recipe.famousDish || ""}</p>

            ${recipe.price !== undefined && recipe.price !== "" 
                ? `<h3>₹ ${recipe.price}</h3>` 
                : ""}

            <p>⭐ ${recipe.rating || "Not rated"}</p>

            <p>⏰ ${recipe.time || recipe.deliveryTime || "Time not available"}</p>

            <div class="btns">

                <button
                    class="remove-btn"
                    onclick="removeCart('${recipe.id}')">

                    Remove 🗑️

                </button>

                <button
                    class="order-now"
                    onclick="ordernow('${recipe.name.replace(/'/g, "\\'")}')">

                    Order Now <i class="bi bi-truck"></i>

                </button>

            </div>

        </div>

        `;

    });

}



function searchCart() {

    let text = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    let filtered = cart.filter(recipe =>

        recipe.name.toLowerCase().includes(text) ||
        (recipe.description || recipe.famousDish || "").toLowerCase().includes(text)

    );

    displayCart(filtered);

}



function removeCart(id) {

    let removedItem = cart.find(recipe => String(recipe.id) === String(id));

    cart = cart.filter(recipe => String(recipe.id) !== String(id));

    localStorage.setItem(cartKey, JSON.stringify(cart));

    alert(`${removedItem.name} Removed From Basket 🛒`);

    displayCart(cart);

}



function ordernow(name) {

    alert(`🎉 ${name} Ordered Successfully! 🚚`);

}
