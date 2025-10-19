// --- Recipe Data ---
const recipes = [
    
    /* same recipe data from your original file */
 {
      id: 1,
      name: "Delicious Chocolate Cake",
      image: "chocolate.jpg",
      time: "1 hr 20 mins",
      servings: 8,
      ingredients: [
        "2 cups all-purpose flour",
        "2 cups sugar",
        "3/4 cup unsweetened cocoa powder",
        "2 teaspoons baking powder",
        "1 1/2 teaspoons baking soda",
        "1 teaspoon salt",
        "1 cup buttermilk",
        "1/2 cup vegetable oil",
        "2 large eggs",
        "2 teaspoons vanilla extract",
        "1 cup boiling water"
      ],
      steps: [
        "Preheat your oven to 350°F (175°C). Grease and flour two 9-inch round baking pans.",
        "In a large bowl, stir together flour, sugar, cocoa, baking powder, baking soda, and salt.",
        "Add buttermilk, vegetable oil, eggs, and vanilla to flour mixture and mix until well combined.",
        "Carefully stir in boiling water (batter will be thin).",
        "Pour batter into prepared pans and bake for 30-35 minutes or until a toothpick comes out clean.",
        "Remove from oven and allow to cool before frosting."
      ]
    },
    {
      id: 2,
      name: "Classic Caesar Salad",
      image: "caesar-salad.jpg",
      time: "15 mins",
      servings: 4,
      ingredients: [
        "2 romaine hearts, chopped",
        "1/2 cup croutons",
        "1/4 cup grated Parmesan cheese",
        "1/3 cup Caesar dressing",
        "Freshly ground black pepper"
      ],
      steps: [
        "In a large bowl, toss chopped romaine with Caesar dressing until evenly coated.",
        "Add croutons and grated Parmesan cheese, and toss gently.",
        "Season with black pepper to taste.",
        "Serve immediately."
      ]
    },
    {
      id: 3,
      name: "Spaghetti Aglio e Olio",
      image: "maggi.jpg",
      time: "20 mins",
      servings: 4,
      ingredients: [
        "12 oz spaghetti",
        "6 cloves garlic, thinly sliced",
        "1/2 cup extra virgin olive oil",
        "1 teaspoon red pepper flakes",
        "Salt to taste",
        "Fresh parsley, chopped",
        "Grated Parmesan cheese (optional)"
      ],
      steps: [
        "Cook spaghetti according to package instructions until al dente.",
        "While pasta cooks, heat olive oil in a large skillet over medium heat.",
        "Add sliced garlic and red pepper flakes, sauté until garlic is golden but not burnt.",
        "Drain pasta, reserving some pasta water.",
        "Add pasta to skillet and toss with garlic oil, adding pasta water if needed.",
        "Season with salt, garnish with parsley and Parmesan cheese."
      ]
    },
    {
      id: 4,
      name: "Avocado Toast with Egg",
      image: "toast.jpg",
      time: "10 mins",
      servings: 1,
      ingredients: [
        "1 slice whole grain bread",
        "1 ripe avocado",
        "1 egg",
        "Salt and pepper to taste",
        "Chili flakes (optional)",
        "Lemon juice"
      ],
      steps: [
        "Toast the bread slice to your liking.",
        "Mash the avocado with a squeeze of lemon juice, salt, and pepper.",
        "Spread the mashed avocado on the toast.",
        "Cook the egg (fried, poached, or scrambled) as desired and place on top.",
        "Sprinkle chili flakes for extra kick if desired."
      ]
    },
    {
      id: 5,
      name: "Vegetable Stir-Fry",
      image: "veg.jpg",
      time: "25 mins",
      servings: 4,
      ingredients: [
        "1 tbsp vegetable oil",
        "2 cups broccoli florets",
        "1 red bell pepper, sliced",
        "1 carrot, thinly sliced",
        "1 cup snap peas",
        "3 cloves garlic, minced",
        "1/4 cup soy sauce",
        "1 tbsp honey",
        "1 tsp grated ginger"
      ],
      steps: [
        "Heat oil in a wok or large skillet over high heat.",
        "Add garlic and ginger, stir-fry for 30 seconds until fragrant.",
        "Add broccoli, bell pepper, carrot, and snap peas; stir-fry 5-7 minutes until crisp-tender.",
        "Mix soy sauce and honey, pour over vegetables, and toss to coat.",
        "Serve immediately with rice or noodles."
      ]
    },
    {
      id: 6,
      name: "Classic Pancakes",
      image: "pan.jpg",
      time: "20 mins",
      servings: 4,
      ingredients: [
        "1 1/2 cups all-purpose flour",
        "3 1/2 teaspoons baking powder",
        "1 teaspoon salt",
        "1 tablespoon sugar",
        "1 1/4 cups milk",
        "1 egg",
        "3 tablespoons melted butter"
      ],
      steps: [
        "In a large bowl, sift together flour, baking powder, salt, and sugar.",
        "Make a well in the center and pour in milk, egg, and melted butter; mix until smooth.",
        "Heat a lightly oiled griddle or frying pan over medium-high heat.",
        "Pour or scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.",
        "Brown on both sides and serve hot."
      ]
    },
    {
      id: 7,
      name: "Tomato Basil Soup",
      image: "tomato.jpg",
      time: "40 mins",
      servings: 6,
      ingredients: [
        "2 tablespoons olive oil",
        "1 onion, chopped",
        "3 cloves garlic, minced",
        "4 cups canned crushed tomatoes",
        "3 cups vegetable broth",
        "1/4 cup fresh basil leaves, chopped",
        "Salt and pepper to taste",
        "1/2 cup heavy cream (optional)"
      ],
      steps: [
        "Heat olive oil in a large pot over medium heat.",
        "Add onion and garlic; sauté until translucent.",
        "Add crushed tomatoes and vegetable broth; bring to a boil.",
        "Reduce heat and simmer for 20 minutes.",
        "Add chopped basil, salt, and pepper.",
        "Blend soup until smooth using immersion blender or regular blender.",
        "Stir in cream if desired, heat through and serve."
      ]
    },
    {
      id: 8,
      name: "Grilled Chicken Breast",
      image: "grilled.jpg",
      time: "30 mins",
      servings: 2,
      ingredients: [
        "2 boneless, skinless chicken breasts",
        "2 tablespoons olive oil",
        "1 teaspoon paprika",
        "1 teaspoon garlic powder",
        "Salt and pepper to taste",
        "Fresh lemon juice"
      ],
      steps: [
        "Preheat grill or grill pan to medium-high heat.",
        "Rub chicken breasts with olive oil, paprika, garlic powder, salt, and pepper.",
        "Grill chicken for 6-7 minutes per side or until internal temperature reaches 165°F (74°C).",
        "Remove from grill and let rest for 5 minutes.",
        "Drizzle with fresh lemon juice before serving."
      ]
    },
    {
      id: 9,
      name: "Berry Smoothie Bowl",
      image: "bery.jpg",
      time: "10 mins",
      servings: 1,
      ingredients: [
        "1 cup frozen mixed berries",
        "1/2 banana",
        "1/2 cup Greek yogurt",
        "1/4 cup almond milk",
        "Toppings: granola, fresh berries, chia seeds"
      ],
      steps: [
        "Blend frozen berries, banana, Greek yogurt, and almond milk until smooth.",
        "Pour mixture into a bowl.",
        "Top with granola, fresh berries, and chia seeds.",
        "Serve immediately."
      ]
    },
    {
      id: 10,
      name: "Garlic Butter Shrimp",
      image: "shrimp.jpg",
      time: "15 mins",
      servings: 4,
      ingredients: [
        "1 lb large shrimp, peeled and deveined",
        "4 tablespoons butter",
        "4 cloves garlic, minced",
        "1 tablespoon lemon juice",
        "1/4 teaspoon red pepper flakes",
        "Salt and pepper to taste",
        "Chopped parsley for garnish"
      ],
      steps: [
        "Melt butter in a large skillet over medium heat.",
        "Add garlic and red pepper flakes; sauté for 1 minute.",
        "Add shrimp; cook until pink and opaque, about 2-3 minutes per side.",
        "Stir in lemon juice and season with salt and pepper.",
        "Garnish with chopped parsley and serve."
      ]
    }



];

// --- Elements ---
const searchInput = document.getElementById('searchInput');
const recentRecipesEl = document.getElementById('recentRecipes');
const modalOverlay = document.getElementById('modalOverlay');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalRecipeTitle = document.getElementById('modalRecipeTitle');
const modalRecipeImage = document.getElementById('modalRecipeImage');
const modalRecipeTime = document.getElementById('modalRecipeTime');
const modalRecipeServings = document.getElementById('modalRecipeServings');
const tabIngredients = document.getElementById('tabIngredients');
const tabSteps = document.getElementById('tabSteps');
const modalIngredients = document.getElementById('modalIngredients');
const modalSteps = document.getElementById('modalSteps');
const ingredientsList = document.getElementById('ingredientsList');
const stepsList = document.getElementById('stepsList');
const startCookingBtn = document.getElementById('startCookingBtn');
const stepByStep = document.getElementById('stepByStep');
const currentStepText = document.getElementById('currentStepText');
const progressBar = document.getElementById('progressBar');
const prevStepBtn = document.getElementById('prevStepBtn');
const nextStepBtn = document.getElementById('nextStepBtn');

let filteredRecipes = [...recipes];
let currentRecipe = null;
let stepIndex = 0;

// --- Recipe Search Functionality ---
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");

  function filterAndRenderRecipes() {
    const query = searchInput.value.toLowerCase();
    filteredRecipes = recipes.filter(recipe =>
      recipe.name.toLowerCase().includes(query)
    );
    renderRecentRecipes(); // no highlighting needed
  }

  // Initial render
  renderRecentRecipes();

  // Update recipes on keyup
  searchInput.addEventListener("keyup", filterAndRenderRecipes);
});

// --- Render Recipes ---
function renderRecentRecipes() {
  recentRecipesEl.innerHTML = '';
  const recent = filteredRecipes.slice(0, 5);
  if (recent.length === 0) {
    recentRecipesEl.innerHTML = `<p>No recipes found.</p>`;
    return;
  }
  recent.forEach(recipe => {
    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-label', `View details of ${recipe.name}`);
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name} image" loading="lazy" />
      <h3>${recipe.name}</h3>
    `;
    card.addEventListener('click', () => openModal(recipe.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(recipe.id);
      }
    });
    recentRecipesEl.appendChild(card);
  });
}





// --- Modal ---
function openModal(id) {
  currentRecipe = recipes.find(r => r.id === id);
  if (!currentRecipe) return;

  modalRecipeTitle.textContent = currentRecipe.name;
  modalRecipeImage.src = currentRecipe.image;
  modalRecipeImage.alt = currentRecipe.name + " image";
  modalRecipeTime.textContent = `Time: ${currentRecipe.time}`;
  modalRecipeServings.textContent = `Servings: ${currentRecipe.servings}`;
  ingredientsList.innerHTML = currentRecipe.ingredients.map(i => `<li>${i}</li>`).join('');
  stepsList.innerHTML = currentRecipe.steps.map((s, i) => `<li>Step ${i + 1}: ${s}</li>`).join('');
  showTab('ingredients');
  stepByStep.hidden = true;
  startCookingBtn.hidden = false;
  stepIndex = 0;
  modalOverlay.classList.add('active');
  modalOverlay.focus();
}

modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
window.addEventListener('keydown', e => {
  if (e.key === "Escape" && modalOverlay.classList.contains('active')) closeModal();
});

function closeModal() {
  modalOverlay.classList.remove('active');
  currentRecipe = null;
  stepByStep.hidden = true;
  tabIngredients.removeAttribute('disabled');
  tabSteps.removeAttribute('disabled');
}

// --- Tabs ---
tabIngredients.addEventListener('click', () => showTab('ingredients'));
tabSteps.addEventListener('click', () => showTab('steps'));

function showTab(tab) {
  if (tab === 'ingredients') {
    tabIngredients.classList.add('active');
    tabSteps.classList.remove('active');
    modalIngredients.hidden = false;
    modalSteps.hidden = true;
  } else {
    tabSteps.classList.add('active');
    tabIngredients.classList.remove('active');
    modalSteps.hidden = false;
    modalIngredients.hidden = true;
  }
  startCookingBtn.hidden = false;
  stepByStep.hidden = true;
}

// --- Step-by-step ---
startCookingBtn.addEventListener('click', () => {
  if (!currentRecipe) return;
  stepIndex = 0;
  startCookingBtn.hidden = true;
  stepByStep.hidden = false;
  tabIngredients.disabled = true;
  tabSteps.disabled = true;
  showStep();
});

function showStep() {
  currentStepText.textContent = currentRecipe.steps[stepIndex];
  progressBar.style.width = ((stepIndex + 1) / currentRecipe.steps.length) * 100 + '%';
  prevStepBtn.disabled = stepIndex === 0;
  nextStepBtn.disabled = stepIndex === currentRecipe.steps.length - 1;
}

prevStepBtn.addEventListener('click', () => {
  if (stepIndex > 0) {
    stepIndex--;
    showStep();
  }
});
nextStepBtn.addEventListener('click', () => {
  if (stepIndex < currentRecipe.steps.length - 1) {
    stepIndex++;
    showStep();
  }
});

// --- Initial Render ---
renderRecentRecipes();
