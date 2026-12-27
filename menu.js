
const currentUser = localStorage.getItem("currentUser");

const cartKey = `cart_${currentUser}`;
const favoriteKey = `favorites_${currentUser}`;

let allRecipes = [];



async function loadRecipes() {

    let container = document.getElementById("recipe-container");

    try {

        let res = await fetch("http://localhost:3000/recipes");

        if (!res.ok) {
            throw new Error("Unable to load recipes");
        }

        let data = await res.json();

        allRecipes = data;

        displayRecipes(allRecipes);

    } catch (error) {

        container.innerHTML = `
            <h2 class="empty">
                Unable to load menu. Please try again!
            </h2>
        `;

        console.log(error);

    }
}

loadRecipes();



function searchRecipe() {

    let text = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    let filtered = allRecipes.filter(recipe =>
        recipe.name.toLowerCase().includes(text)
    );

    displayRecipes(filtered);

}



function displayRecipes(recipes) {

    let container = document.getElementById("recipe-container");

    container.innerHTML = "";

    if (recipes.length === 0) {

        container.innerHTML = `
            <h2 class="empty">
                No dishes found. Try another search!
            </h2>
        `;

        return;
    }

    recipes.forEach((recipe) => {

        container.innerHTML += `
        <div class="recipe-card">

            <img src="${recipe.image}" alt="${recipe.name}">

            <h2>${recipe.name}</h2>

            <p class="desc">${recipe.description}</p>

            <div class="details">

                <span class="price">
                    <i class="bi bi-currency-rupee"></i> ${recipe.price}
                </span>

                <span class="rating">
                    <i class="bi bi-star-fill"></i> ${recipe.rating}
                </span>

                <span class="time">
                    <i class="bi bi-clock-fill"></i> ${recipe.time}
                </span>

            </div>

            <div class="btns">

                <button class="fav-btn" onclick="addtofavorite('${recipe.id}')">
                    Add to Favourites ❤️
                </button>

                <button class="cart-btn" onclick="addtocart('${recipe.id}')">
                    Add to Basket 🛒
                </button>

                <button class="order-btn" onclick="ordernow('${recipe.name.replace(/'/g, "\\'")}')">
                    <i class="bi bi-truck"></i> Order Now
                </button>

            </div>

        </div>
        `;

    });

}


// Order recipe
function ordernow(name) {

    alert(`${name} Order Placed Successfully!`);

}



function addtofavorite(id) {

    fetch(`http://localhost:3000/recipes/${id}`)

    .then(res => {

        if (!res.ok) {
            throw new Error("Recipe not found");
        }

        return res.json();

    })

    .then(recipe => {

        let favorites = JSON.parse(localStorage.getItem(favoriteKey)) || [];

        let exists = favorites.some(item => String(item.id) === String(recipe.id));

        if (exists) {

            alert("Already added to favourites!");

            return;
        }

        favorites.push(recipe);

        localStorage.setItem(favoriteKey, JSON.stringify(favorites));

        alert(`${recipe.name} added to Favourites!`);

    })

    .catch(error => {

        alert("Unable to add favourite. Please try again.");

        console.log(error);

    });

}


function addtocart(id) {

    fetch(`http://localhost:3000/recipes/${id}`)

    .then(res => {

        if (!res.ok) {
            throw new Error("Recipe not found");
        }

        return res.json();

    })

    .then(recipe => {

        let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

        let exists = cart.some(item => String(item.id) === String(recipe.id));

        if (exists) {

            alert("Already added to basket!");

            return;
        }

        cart.push(recipe);

        localStorage.setItem(cartKey, JSON.stringify(cart));

        alert(`${recipe.name} added to Basket!`);

    })

    .catch(error => {

        alert("Unable to add item to basket. Please try again.");

        console.log(error);

    });

}
