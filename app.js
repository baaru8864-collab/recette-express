const ingredients = [
  "Œufs", "Tomates", "Fromage", "Poulet",
  "Riz", "Pâtes", "Pommes de terre",
  "Carottes", "Oignons", "Courgettes",
  "Crème fraîche", "Jambon"
];

const recipes = [
  {
    name: "Omelette au fromage",
    ingredients: ["Œufs", "Fromage"],
    time: 10,
    description: "Une délicieuse omelette rapide."
  },
  {
    name: "Pâtes à la tomate",
    ingredients: ["Pâtes", "Tomates", "Fromage"],
    time: 20,
    description: "Un grand classique."
  },
  {
    name: "Poulet au riz",
    ingredients: ["Poulet", "Riz", "Oignons"],
    time: 30,
    description: "Un plat complet et savoureux."
  },
  {
    name: "Gratin de pommes de terre",
    ingredients: ["Pommes de terre", "Fromage", "Crème fraîche"],
    time: 40,
    description: "Un gratin gourmand."
  }
];

let selectedIngredients = [];

let favorites = [];

try {
  favorites = JSON.parse(
    localStorage.getItem("recetteExpressFavorites") || "[]"
  );
  if (!Array.isArray(favorites)) favorites = [];
} catch (error) {
  favorites = [];
}

function saveFavorites() {
  localStorage.setItem(
    "recetteExpressFavorites",
    JSON.stringify(favorites)
  );
}

function navigateTo(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

function updateCount() {
  const count = document.getElementById("selected-count");
  if (count) count.textContent = selectedIngredients.length;
}

function renderIngredients(filter = "") {
  const container = document.getElementById("ingredient-list");
  if (!container) return;

  container.innerHTML = "";

  ingredients
    .filter(item => item.toLowerCase().includes(filter.toLowerCase()))
    .forEach(item => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "ingredient" +
        (selectedIngredients.includes(item) ? " selected" : "");
      button.textContent = item;

      button.addEventListener("click", () => {
        if (selectedIngredients.includes(item)) {
          selectedIngredients = selectedIngredients.filter(x => x !== item);
        } else {
          selectedIngredients.push(item);
        }

        renderIngredients(
          document.getElementById("ingredient-search")?.value || ""
        );

        updateCount();
      });

      container.appendChild(button);
    });
}

function toggleFavorite(recipeName) {
  if (favorites.includes(recipeName)) {
    favorites = favorites.filter(name => name !== recipeName);
  } else {
    favorites.push(recipeName);
  }

  saveFavorites();
  findRecipes();
  renderFavorites();
}

function createRecipeCard(recipe) {
  const card = document.createElement("article");
  card.className = "recipe-card";

  const title = document.createElement("h3");
  title.textContent = recipe.name;

  const description = document.createElement("p");
  description.textContent = recipe.description;

  const time = document.createElement("p");
  time.textContent = "⏱ " + recipe.time + " minutes";

  const favoriteButton = document.createElement("button");
  favoriteButton.type = "button";

  function updateFavoriteButton() {
    favoriteButton.textContent = favorites.includes(recipe.name)
      ? "❤️ Retirer des favoris"
      : "🤍 Ajouter aux favoris";
  }

  updateFavoriteButton();

  favoriteButton.addEventListener("click", () => {
    toggleFavorite(recipe.name);
  });

  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(time);
  card.appendChild(favoriteButton);

  return card;
}

function findRecipes() {
  const container = document.getElementById("recipe-list");
  if (!container) return;

  container.innerHTML = "";

  if (selectedIngredients.length === 0) {
    container.textContent = "Sélectionne d'abord tes ingrédients !";
    return;
  }

  const matchingRecipes = recipes
    .filter(recipe =>
      recipe.ingredients.some(item =>
        selectedIngredients.includes(item)
      )
    )
    .sort((a, b) => {
      const scoreA = a.ingredients.filter(x =>
        selectedIngredients.includes(x)
      ).length;

      const scoreB = b.ingredients.filter(x =>
        selectedIngredients.includes(x)
      ).length;

      return scoreB - scoreA;
    });

  if (matchingRecipes.length === 0) {
    container.textContent = "Aucune recette trouvée.";
    return;
  }

  matchingRecipes.forEach(recipe => {
    container.appendChild(createRecipeCard(recipe));
  });
}

function renderFavorites() {
  const container = document.getElementById("favoris");
  if (!container) return;

  let list = container.querySelector(".favorite-list");

  if (!list) {
    list = document.createElement("div");
    list.className = "favorite-list";
    container.appendChild(list);
  }

  list.innerHTML = "";

  if (favorites.length === 0) {
    list.textContent = "Tu n'as pas encore de recettes favorites ❤️";
    return;
  }

  favorites.forEach(name => {
    const recipe = recipes.find(item => item.name === name);
    if (!recipe) return;

    list.appendChild(createRecipeCard(recipe));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderIngredients();
  renderFavorites();
  updateCount();

  const search = document.getElementById("ingredient-search");

  if (search) {
    search.addEventListener("input", event => {
      renderIngredients(event.target.value);
    });
  }

  const findButton = document.getElementById("find-recipes");

  if (findButton) {
    findButton.addEventListener("click", findRecipes);
  }

  const targets = [
    "accueil", "mon-frigo", "recettes", "courses", "favoris"
  ];

  document.querySelectorAll(".bottom-nav button").forEach((button, index) => {
    button.addEventListener("click", () => {
      if (targets[index] === "accueil") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        navigateTo(targets[index]);
      }
    });
  });
});
