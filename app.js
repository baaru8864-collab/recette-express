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
    description: "Une délicieuse omelette rapide.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600"
  },
  {
    name: "Pâtes à la tomate",
    ingredients: ["Pâtes", "Tomates", "Fromage"],
    time: 20,
    description: "Un grand classique de la cuisine.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
  },
  {
    name: "Poulet au riz",
    ingredients: ["Poulet", "Riz", "Oignons"],
    time: 30,
    description: "Un plat complet et savoureux.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
  },
  {
    name: "Gratin de pommes de terre",
    ingredients: ["Pommes de terre", "Fromage", "Crème fraîche"],
    time: 40,
    description: "Un gratin gourmand.",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600"
  },
  {
    name: "Salade de tomates",
    ingredients: ["Tomates", "Fromage"],
    time: 10,
    description: "Une salade fraîche et légère.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
  }
];

let selectedIngredients = [];

function navigateTo(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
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

function updateCount() {
  const count = document.getElementById("selected-count");
  if (count) count.textContent = selectedIngredients.length;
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
    .map(recipe => {
      const matches = recipe.ingredients.filter(item =>
        selectedIngredients.includes(item)
      );

      return {
        ...recipe,
        matches: matches.length,
        missing: recipe.ingredients.length - matches.length
      };
    })
    .filter(recipe => recipe.matches > 0)
    .sort((a, b) => b.matches - a.matches);

  if (matchingRecipes.length === 0) {
    container.textContent = "Aucune recette trouvée.";
    return;
  }

  matchingRecipes.forEach(recipe => {
    const card = document.createElement("article");
    card.className = "recipe-card";

    const image = document.createElement("img");
    image.src = recipe.image;
    image.alt = recipe.name;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = recipe.name;

    const description = document.createElement("p");
    description.textContent = recipe.description;

    const info = document.createElement("p");
    info.textContent = "⏱ " + recipe.time + " minutes";

    const ingredientsInfo = document.createElement("p");
    ingredientsInfo.textContent =
      recipe.matches + " ingrédients disponibles · " +
      recipe.missing + " manquants";

    card.append(image, title, description, info, ingredientsInfo);
    container.appendChild(card);
  });

  navigateTo("recettes");
}

document.addEventListener("DOMContentLoaded", () => {
  renderFavorites();
  renderIngredients();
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
// ===================================
// SYSTEME DE FAVORIS RECETTEEXPRESS
// ===================================

let favorites = JSON.parse(
  localStorage.getItem("recetteExpressFavorites") || "[]"
);

function saveFavorites() {
  localStorage.setItem(
    "recetteExpressFavorites",
    JSON.stringify(favorites)
  );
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

function renderFavorites() {
  const container = document.getElementById("favoris");

  if (!container) return;

  const oldContent = container.querySelector(".favorite-list");

  if (oldContent) oldContent.remove();

  const list = document.createElement("div");
  list.className = "favorite-list";

  if (favorites.length === 0) {
    list.textContent = "Tu n'as pas encore de recettes favorites ❤️";
  } else {
    favorites.forEach(name => {
      const recipe = recipes.find(item => item.name === name);

      if (!recipe) return;

      const card = document.createElement("div");
      card.className = "recipe-card";

      const title = document.createElement("h3");
      title.textContent = "❤️ " + recipe.name;

      const description = document.createElement("p");
      description.textContent = recipe.description;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "Retirer des favoris";

      removeButton.addEventListener("click", () => {
        toggleFavorite(name);
      });

    
      list.appendChild(card);
    });
  }
const favoriteButton = document.createElement("button");

favoriteButton.type = "button";
favoriteButton.textContent = favorites.includes(recipe.name)
  ? "❤️ Retirer des favoris"
  : "🤍 Ajouter aux favoris";

favoriteButton.addEventListener("click", () => {
  toggleFavorite(recipe.name);
});
  
card.append(
  image,
  title,
  description,
  info,
  ingredientsInfo,
  favoriteButton
);
  container.appendChild(list);
}
