
const currentUser = localStorage.getItem("currentUser");

const favoriteKey = `favorites_${currentUser}`;

let favorites = JSON.parse(localStorage.getItem(favoriteKey)) || [];

displayFavorites(favorites);



function displayFavorites(data) {

    let container = document.getElementById("favorite-container");

    container.innerHTML = "";

    if (data.length === 0) {

        if (favorites.length === 0) {

            container.innerHTML = `
                <div class="empty">
                    ❤️ No Saved Favourites Yet!
                    <p>Explore our menu and save dishes you love.</p>
                </div>
            `;

        } else {

            container.innerHTML = `
                <div class="empty">
                    No matching favourite dishes found!
                </div>
            `;

        }

        return;
    }

    data.forEach(recipe => {

        container.innerHTML += `

        <div class="recipe-card">

            <img src="${recipe.image}" alt="${recipe.name}">

            <h2>${recipe.name}</h2>

            <p>${recipe.description || "Delicious food waiting for you!"}</p>

            ${recipe.price ? `<h3>₹ ${recipe.price}</h3>` : ""}

            <p>⭐ ${recipe.rating || "Not rated"}</p>

            <p>⏰ ${recipe.time || "Time not available"}</p>

            <button class="remove-btn"
                onclick="removefavorite('${recipe.id}', '${recipe.name.replace(/'/g, "\\'")}')">

                Remove ❤️

            </button>

        </div>

        `;

    });

}



function searchRecipe() {

    let text = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    let filtered = favorites.filter(recipe =>

        (recipe.name || "").toLowerCase().includes(text) ||
        (recipe.description || "").toLowerCase().includes(text)

    );

    displayFavorites(filtered);

}



function removefavorite(id, name) {

    favorites = favorites.filter(recipe =>
        String(recipe.id) !== String(id)
    );

    localStorage.setItem(favoriteKey, JSON.stringify(favorites));

    alert(`${name} Removed from Favourites ❤️`);

    displayFavorites(favorites);

}
