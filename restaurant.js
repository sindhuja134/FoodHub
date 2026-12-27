
const currentUser = localStorage.getItem("currentUser");

const cartKey = `cart_${currentUser}`;

let allRestaurants = [];


async function loadRestaurants() {

    try {

        let response = await fetch("http://localhost:3000/restaurants");

        if (!response.ok) {
            throw new Error("Failed to load restaurants");
        }

        let data = await response.json();

        allRestaurants = data;

        displayRestaurants(allRestaurants);

    } catch (error) {

        console.log("Restaurant Error:", error);

        document.getElementById("restaurant-container").innerHTML =
            "<p>Unable to load restaurants. Please start JSON Server.</p>";

    }

}

loadRestaurants();


function searchRestaurants() {

    let text = document.getElementById("search").value.toLowerCase();

    let filtered = allRestaurants.filter(restaurant =>

        restaurant.name.toLowerCase().includes(text) ||
        restaurant.famousDish.toLowerCase().includes(text) ||
        restaurant.location.toLowerCase().includes(text)

    );

    displayRestaurants(filtered);

}


function displayRestaurants(restaurants) {

    let container = document.getElementById("restaurant-container");

    container.innerHTML = "";

    if (restaurants.length === 0) {

        container.innerHTML = "<p>No restaurants found!</p>";

        return;

    }

    restaurants.forEach(restaurant => {

        container.innerHTML += `
        <div class="restaurant-card">

            <img src="${restaurant.image}" alt="${restaurant.name}">

            <h2>${restaurant.name}</h2>

            <p>🍽️ Special: ${restaurant.famousDish}</p>

            <p>⭐ Rating: ${restaurant.rating}</p>

            <p>📍 ${restaurant.location}</p>

            <p>🚚 Delivery: ${restaurant.deliveryTime}</p>

            <div class="btns">

                <button class="cart-btn" onclick="addtocart('${restaurant.id}')">
                    Add to Cart 🛒
                </button>

                <button class="order-btn" data-name="${restaurant.name}">
                    Order Now <i class="bi bi-truck"></i>
                </button>

            </div>

        </div>
        `;

    });


    let orderButtons = document.getElementsByClassName("order-btn");

    for (let i = 0; i < orderButtons.length; i++) {

        orderButtons[i].addEventListener("click", function () {

            let restaurantName = this.getAttribute("data-name");

            ordernow(restaurantName);

        });

    }

}


function ordernow(name) {

    alert(`${name} Order Placed Successfully!`);

}


async function addtocart(id) {

    try {

        let response = await fetch(`http://localhost:3000/restaurants/${id}`);

        if (!response.ok) {
            throw new Error("Restaurant not found");
        }

        let restaurant = await response.json();

        let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

        let exists = cart.some(item => String(item.id) === String(restaurant.id));

        if (exists) {

            alert("This restaurant is already in your cart!");

            return;

        }

        let restaurantItem = {

            id: restaurant.id,

            name: restaurant.name,

            image: restaurant.image,

            description: restaurant.famousDish,

            price: restaurant.price || 0,

            rating: restaurant.rating,

            time: restaurant.deliveryTime

        };

        cart.push(restaurantItem);

        localStorage.setItem(cartKey, JSON.stringify(cart));

        alert(`${restaurant.name} added to cart!`);

    } catch (error) {

        console.log("Add to Cart Error:", error);

        alert("Unable to add restaurant to cart. Please try again.");

    }

}
