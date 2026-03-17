// ==========================================
// RECIPE FINDER - JAVASCRIPT FILE
// ==========================================

// ---------- RECIPE DATA ----------
const recipes = [
    {
        name: "Pancakes",
        category: "Breakfast",
        ingredients: ["flour", "egg", "milk"],
        instructions: "Mix ingredients and cook on a pan.",
        image: "https://source.unsplash.com/300x200/?pancakes"
    },
    {
        name: "Chicken Burger",
        category: "Lunch",
        ingredients: ["chicken", "bread", "lettuce"],
        instructions: "Grill chicken and assemble burger.",
        image: "https://source.unsplash.com/300x200/?burger"
    },
    {
        name: "Pizza",
        category: "Dinner",
        ingredients: ["flour", "cheese", "tomato"],
        instructions: "Bake with toppings in oven.",
        image: "https://source.unsplash.com/300x200/?pizza"
    },
    {
        name: "Chocolate Cake",
        category: "Dessert",
        ingredients: ["flour", "sugar", "cocoa"],
        instructions: "Bake for 30 minutes.",
        image: "https://source.unsplash.com/300x200/?cake"
    }
];

// ---------- FAVORITES STORAGE ----------
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

// ==========================================
// SEARCH FUNCTION
// ==========================================
function handleSearch() {

    // Get user input
    const input = document.getElementById("searchInput").value.toLowerCase().trim();

    // Validation
    if (input === "") {
        alert("Please enter an ingredient!");
        return;
    }

    // Get selected categories
    const checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    const selectedCategories = Array.from(checkedBoxes).map(cb => cb.value);

    // Filter recipes
    const filteredRecipes = recipes.filter(recipe =>
        recipe.ingredients.includes(input) ||
        selectedCategories.includes(recipe.category)
    );

    // Display results
    displayRecipes(filteredRecipes);
}

// Attach event
document.getElementById("searchBtn").addEventListener("click", handleSearch);

// ==========================================
// DISPLAY RECIPES FUNCTION
// ==========================================
function displayRecipes(recipeList) {

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    // No results case
    if (recipeList.length === 0) {
        resultsDiv.innerHTML = "<p>No recipes found 😢</p>";
        return;
    }

    // Loop through recipes
    recipeList.forEach(recipe => {

        const card = createRecipeCard(recipe);
        resultsDiv.appendChild(card);

    });
}

// ==========================================
// CREATE RECIPE CARD (DOM CREATION)
// ==========================================
function createRecipeCard(recipe) {

    const card = document.createElement("div");
    card.classList.add("recipe");

    // Card HTML
    card.innerHTML = `
        <img src="${recipe.image}" alt="${recipe.name}">
        <h3>${recipe.name}</h3>
        <p><strong>Category:</strong> ${recipe.category}</p>

        <button class="toggleBtn">Show Instructions</button>
        <p class="instructions" style="display:none;">${recipe.instructions}</p>

        <button class="favBtn">⭐ Add to Favorites</button>
    `;

    // ---------- COLLAPSIBLE INSTRUCTIONS ----------
    const toggleBtn = card.querySelector(".toggleBtn");
    const instructions = card.querySelector(".instructions");

    toggleBtn.addEventListener("click", () => {
        const isHidden = instructions.style.display === "none";

        instructions.style.display = isHidden ? "block" : "none";
        toggleBtn.textContent = isHidden ? "Hide Instructions" : "Show Instructions";
    });

    // ---------- ADD TO FAVORITES ----------
    const favBtn = card.querySelector(".favBtn");

    favBtn.addEventListener("click", () => {

        // Check if already exists
        const exists = favorites.some(fav => fav.name === recipe.name);

        if (exists) {
            alert("This recipe is already in favorites!");
            return;
        }

        favorites.push(recipe);

        // Save in localStorage
        localStorage.setItem("favorites", JSON.stringify(favorites));

        renderFavorites();
    });

    return card;
}

// ==========================================
// RENDER FAVORITES
// ==========================================
function renderFavorites() {

    const favDiv = document.getElementById("favorites");
    favDiv.innerHTML = "";

    favorites.forEach((recipe, index) => {

        const card = document.createElement("div");
        card.classList.add("recipe");

        card.innerHTML = `
            <h3>${recipe.name}</h3>
            <p>${recipe.category}</p>
            <button class="removeBtn">Remove</button>
        `;

        // Remove functionality
        card.querySelector(".removeBtn").addEventListener("click", () => {

            favorites.splice(index, 1);

            localStorage.setItem("favorites", JSON.stringify(favorites));

            renderFavorites();
        });

        favDiv.appendChild(card);
    });
}

// ==========================================
// LOAD FAVORITES ON PAGE LOAD
// ==========================================
renderFavorites();