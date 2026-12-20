javascript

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
    difficulty: "Facile",
    description: "Une délicieuse omelette rapide.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600"
  },
  {
    name: "Pâtes à la tomate",
    ingredients: ["Pâtes", "Tomates", "Fromage"],
    time: 20,
    difficulty: "Facile",
    description: "Un grand classique de la cuisine.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
  },
  {
    name: "Poulet au riz",
    ingredients: ["Poulet", "Riz", "Oignons"],
    time: 30,
    difficulty: "Facile",
    description: "Un plat complet et savoureux.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600"
  },
  {
    name: "Gratin de pommes de terre",
    ingredients: ["Pommes de terre", "Fromage", "Crème fraîche"],
    time: 40,
    difficulty: "Moyen",
    description: "Un gratin gourmand et réconfortant.",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600"
  },
  {
    name: "Salade de tomates",
    ingredients: ["Tomates", "Fromage"],
    time: 10,
    difficulty: "Facile",
    description: "Une salade fraîche et légère.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
  }
];

let selectedIngredients = [];

function renderIngredients(filter = "") {
  const container = document.getElementById("ingredient-list");
  if (!container) return;

  container.innerHTML = "";

  ingredients
    .filter(item => item.toLowerCase().includes(filter.toLowerCase()))
    .forEach(item => {
      const button = document.createElement("button");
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
  if (count) {
    count.textContent = selectedIngredients.length;
  }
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
    container.textContent = "Aucune recette trouvée pour le moment.";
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
    info.textContent =
      `⏱ ${recipe.time} min · ${recipe.difficulty}`;

    const ingredientsInfo = document.createElement("p");
    ingredientsInfo.textContent =
      `${recipe.matches} ingrédient(s) disponible(s) · ` +
      `${recipe.missing} manquant(s)`;

    card.append(image, title, description, info, ingredientsInfo);
    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderIngredients();

  document.getElementById("ingredient-search")
    ?.addEventListener("input", event => {
      renderIngredients(event.target.value);
    });

  document.getElementById("find-recipes")
    ?.addEventListener("click", findRecipes);

  updateCount();
});
