import {
  addToFoodLog
} from "./foodLog.js";
import {
  allRecipesSection,
  hideAll,
  mealsCategories,
  navLinks,
  searchFilter,
} from "./Navigations.js";
import {
  loadingforSearch
} from "./productsApi.js";

export const baseUrl = "https://nutriplan-api.vercel.app/api";

const loading = document.querySelector("#app-loading-overlay");

setTimeout(() => {
  loading.style.display = "none";
}, 1500);

async function getAreas() {
  const response = await fetch(`${baseUrl}/meals/areas`);
  const data = await response.json();
  return data.results;
}

async function getAllCategories() {
  const response = await fetch(`${baseUrl}/meals/categories`);
  const data = await response.json();
  return data.results;
}

async function getAllRecipes() {
  const response = await fetch(`${baseUrl}/meals/search?q=chicken`);
  const data = await response.json();
  return data.results;
}

async function getMealById(id) {
  const response = await fetch(`${baseUrl}/meals/${id}`);
  const data = await response.json();
  return data.result;
}

const areas = (await getAreas()).slice(0, 10);

const areasBtnsContainer = document.querySelector("#areasBtnsContainer");

function displayCategoryBtns() {
  return areas
    .map(
      (btn) =>
      `<button data-area="${btn.name}" class="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap transition-all">
      ${btn.name}
    </button>`,
    )
    .join("");
}

const categories = await getAllCategories();

const categoryStyle = [{
    bgCard: "bg-lime-50",
    bgIcon: "bg-lime-500",
    border: "border-lime-400",
  },
  {
    bgCard: "bg-red-50",
    bgIcon: "bg-red-500",
    border: "border-red-400",
  },
  {
    bgCard: "bg-orange-50",
    bgIcon: "bg-orange-500",
    border: "border-orange-400",
  },
  {
    bgCard: "bg-teal-50",
    bgIcon: "bg-teal-500",
    border: "border-teal-400",
  },
  {
    bgCard: "bg-amber-50",
    bgIcon: "bg-amber-500",
    border: "border-amber-400",
  },
  {
    bgCard: "bg-sky-50",
    bgIcon: "bg-sky-500",
    border: "border-sky-400",
  },
  {
    bgCard: "bg-red-50",
    bgIcon: "bg-red-500",
    border: "border-red-400",
  },
  {
    bgCard: "bg-orange-50",
    bgIcon: "bg-orange-500",
    border: "border-orange-400",
  },
  {
    bgCard: "bg-lime-50",
    bgIcon: "bg-lime-500",
    border: "border-lime-400",
  },
  {
    bgCard: "bg-red-50",
    bgIcon: "bg-red-500",
    border: "border-red-400",
  },

  {
    bgCard: "bg-teal-50",
    bgIcon: "bg-teal-500",
    border: "border-teal-400",
  },
  {
    bgCard: "bg-amber-50",
    bgIcon: "bg-amber-500",
    border: "border-amber-400",
  },
  {
    bgCard: "bg-sky-50",
    bgIcon: "bg-sky-500",
    border: "border-sky-400",
  },
];

const categoryGrid = document.querySelector("#categories-grid");

function displayCategories() {
  return categories
    .map((category, index) => {
      if (category.id === "13" || category.id === "14") return "";
      else {
        return `<div
      class="category-card ${categoryStyle[index].bgCard} rounded-xl p-3 border ${categoryStyle[index].border} hover:${categoryStyle[index].bgCard} hover:shadow-md cursor-pointer transition-all group"
      data-category=${category.name}
    >
      <div class="flex items-center gap-2.5">
        <div class="text-white w-9 h-9 ${categoryStyle[index].bgIcon} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
          <i class="fa-solid fa-drumstick-bite"></i>
        </div>
        <div>
          <h3 class="text-sm font-bold text-gray-900">${category.name}</h3>
        </div>
      </div>
    </div>`;
      }
    })
    .join("");
}

const recipes = await getAllRecipes();

export const recipesGrid = document.querySelector("#recipes-grid");

export const mealDetails = document.querySelector("#meal-details");

let recipeId = null;
recipesGrid.addEventListener("click", async (e) => {
  const link = e.target;
  if (!link) return;
  e.preventDefault();

  const recipeId = link.dataset.id;
  // console.log(recipeId);
  hideAll();
  mealDetails.style.display = "block";
  navLinks[0].classList.add("bg-emerald-50", "text-emerald-700");
  const meal = await getMealById(recipeId);
  mealDetails.innerHTML = displayMealDetails(meal);
});

mealDetails.addEventListener("click", (e) => {
  const back = e.target.closest("#back-to-meals-btn");
  if (!back) return;
  hideAll();
  searchFilter.style.display = "block";
  mealsCategories.style.display = "block";
  allRecipesSection.style.display = "block";
  navLinks[0].classList.add("bg-emerald-50", "text-emerald-700");
});

export function displayRecipes(arr) {
  return arr
    .map(
      (recipe) =>
      `<div
              class="recipe-card bg-white rounded-xl relative overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772">
              <div class="relative h-48 overflow-hidden" data-category=${recipe.name}>
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src=${recipe.thumbnail}
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy" />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                    ${recipe.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                    ${recipe.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
              
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                  ${recipe.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${recipe.instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${recipe.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${recipe.area}
                  </span>
                </div>
              </div>
              <a href="#" class="absolute inset-0" data-id="${recipe.id}"></a>
            </div>`,
    )
    .join("");
}

categoryGrid.innerHTML = displayCategories();

recipesGrid.innerHTML = displayRecipes(recipes);

areasBtnsContainer.innerHTML = displayCategoryBtns();

export const allRecipesCounter = document.querySelector("#recipes-count");
allRecipesCounter.innerHTML = `Showing ${recipes.length} recipes`;

async function getRecipeByCategory(category) {
  const response = await fetch(`${baseUrl}/meals/filter?category=${category}`);
  const data = await response.json();
  return data.results;
}

const categoryCard = document.querySelectorAll(".category-card");

let filterBycategory = [];
categoryCard.forEach((card) => {
  card.addEventListener("click", async () => {
    const category = card.dataset.category;

    filterBycategory = await getRecipeByCategory(category);
    recipesGrid.innerHTML = loadingforSearch;
    setTimeout(() => {
      recipesGrid.innerHTML = displayRecipes(filterBycategory);

      allRecipesCounter.innerHTML = `Showing ${filterBycategory.length} ${category}`;
    }, 1000);
  });
});

async function getRecipeByArea(area) {
  const response = await fetch(`${baseUrl}/meals/filter?area=${area}`);
  const data = await response.json();
  return data.results;
}

const allAreasBtns = document.querySelectorAll(".allAreasBtns button");

const notFound = `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`;

let filterByArea = [];

const allBtn = Array.from(allAreasBtns).find(
  (btn) => btn.dataset.area === "All",
);
allBtn.classList.remove("bg-gray-100", "text-gray-700");
allBtn.classList.add("bg-emerald-600", "text-white");

function removeBtnStyle() {
  allAreasBtns.forEach((btn) => {
    btn.classList.remove("bg-emerald-600", "text-white");
    btn.classList.add("bg-gray-100", "text-gray-700");
  });
}

allAreasBtns.forEach((btn) => {
  btn.addEventListener("click", async () => {
    removeBtnStyle();
    const area = btn.dataset.area;
    recipesGrid.innerHTML = loadingforSearch;
    setTimeout(async () => {
      if (area === "All") {
        recipesGrid.innerHTML = displayRecipes(recipes);

        allRecipesCounter.innerHTML = `Showing ${recipes.length} All recipes`;
      } else {
        filterByArea = await getRecipeByArea(area);
        allRecipesCounter.innerHTML = `Showing ${filterByArea.length} ${area}`;
        recipesGrid.innerHTML =
          filterByArea.length !== 0 ? displayRecipes(filterByArea) : notFound;
      }
    }, 1000);
    btn.classList.remove("bg-gray-100", "text-gray-700");
    btn.classList.add("bg-emerald-600", "text-white");
  });
});

async function getRecipeByName(name) {
  const response = await fetch(`${baseUrl}/meals/search?q=${name}`);
  const data = await response.json();
  return data.results;
}

const searchInput = document.querySelector("#search-input");

let filterByName = [];
searchInput.addEventListener("input", async function (e) {
  const searchedName = e.currentTarget.value;
  filterByName = await getRecipeByName(searchedName);
  allRecipesCounter.innerHTML = searchedName ?
    `Showing ${filterByName.length} recipes for "${searchedName}"` :
    `Showing ${filterByName.length} recipes`;
  recipesGrid.innerHTML = displayRecipes(filterByName);
  recipesGrid.innerHTML =
    filterByName.length !== 0 ? displayRecipes(filterByName) : notFound;
});

const listView = document.querySelector("#list-view-btn");
const gridView = document.querySelector("#grid-view-btn");

function displayListView(arr) {
  return arr
    .map(
      (recipe) => `
<div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-row h-40" data-meal-id="53322">
            <div class="relative overflow-hidden w-48 h-full">
                <img class="w-full object-cover group-hover:scale-110 transition-transform duration-500 h-full" src="${recipe.thumbnail}" alt="Flan" loading="lazy">
                <div class="absolute bottom-3 left-3 flex gap-2 hidden">
                    
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg">
                            <i class="mr-1 text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-tag" data-prefix="fas" data-icon="tag" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M32.5 96l0 149.5c0 17 6.7 33.3 18.7 45.3l192 192c25 25 65.5 25 90.5 0L483.2 333.3c25-25 25-65.5 0-90.5l-192-192C279.2 38.7 263 32 246 32L96.5 32c-35.3 0-64 28.7-64 64zm112 16a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>Dessert
                        </span>
                    
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg">
                            <i class="mr-1 text-blue-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" data-prefix="fas" data-icon="globe" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M351.9 280l-190.9 0c2.9 64.5 17.2 123.9 37.5 167.4 11.4 24.5 23.7 41.8 35.1 52.4 11.2 10.5 18.9 12.2 22.9 12.2s11.7-1.7 22.9-12.2c11.4-10.6 23.7-28 35.1-52.4 20.3-43.5 34.6-102.9 37.5-167.4zM160.9 232l190.9 0C349 167.5 334.7 108.1 314.4 64.6 303 40.2 290.7 22.8 279.3 12.2 268.1 1.7 260.4 0 256.4 0s-11.7 1.7-22.9 12.2c-11.4 10.6-23.7 28-35.1 52.4-20.3 43.5-34.6 102.9-37.5 167.4zm-48 0C116.4 146.4 138.5 66.9 170.8 14.7 78.7 47.3 10.9 131.2 1.5 232l111.4 0zM1.5 280c9.4 100.8 77.2 184.7 169.3 217.3-32.3-52.2-54.4-131.7-57.9-217.3L1.5 280zm398.4 0c-3.5 85.6-25.6 165.1-57.9 217.3 92.1-32.7 159.9-116.5 169.3-217.3l-111.4 0zm111.4-48C501.9 131.2 434.1 47.3 342 14.7 374.3 66.9 396.4 146.4 399.9 232l111.4 0z"></path></svg></i>Uruguayan
                        </span>
                    
                </div>
            </div>
            <div class="p-4 w-full">
                <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                    ${recipe.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    ${recipe.instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-semibold text-gray-900">
                        <i class="mr-1 text-emerald-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-utensils" data-prefix="fas" data-icon="utensils" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M63.9 14.4C63.1 6.2 56.2 0 48 0s-15.1 6.2-16 14.3L17.9 149.7c-1.3 6-1.9 12.1-1.9 18.2 0 45.9 35.1 83.6 80 87.7L96 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7 0-6.1-.6-12.2-1.9-18.2L223.9 14.3C223.1 6.2 216.2 0 208 0s-15.1 6.2-15.9 14.4L178.5 149.9c-.6 5.7-5.4 10.1-11.1 10.1-5.8 0-10.6-4.4-11.2-10.2L143.9 14.6C143.2 6.3 136.3 0 128 0s-15.2 6.3-15.9 14.6L99.8 149.8c-.5 5.8-5.4 10.2-11.2 10.2-5.8 0-10.6-4.4-11.1-10.1L63.9 14.4zM448 0C432 0 320 32 320 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-448c0-17.7-14.3-32-32-32z"></path></svg></i>
                        ${recipe.category}
                    </span>
                    <span class="font-semibold text-gray-500">
                        <i class="mr-1 text-blue-500" data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" data-prefix="fas" data-icon="globe" role="img" viewBox="0 0 512 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M351.9 280l-190.9 0c2.9 64.5 17.2 123.9 37.5 167.4 11.4 24.5 23.7 41.8 35.1 52.4 11.2 10.5 18.9 12.2 22.9 12.2s11.7-1.7 22.9-12.2c11.4-10.6 23.7-28 35.1-52.4 20.3-43.5 34.6-102.9 37.5-167.4zM160.9 232l190.9 0C349 167.5 334.7 108.1 314.4 64.6 303 40.2 290.7 22.8 279.3 12.2 268.1 1.7 260.4 0 256.4 0s-11.7 1.7-22.9 12.2c-11.4 10.6-23.7 28-35.1 52.4-20.3 43.5-34.6 102.9-37.5 167.4zm-48 0C116.4 146.4 138.5 66.9 170.8 14.7 78.7 47.3 10.9 131.2 1.5 232l111.4 0zM1.5 280c9.4 100.8 77.2 184.7 169.3 217.3-32.3-52.2-54.4-131.7-57.9-217.3L1.5 280zm398.4 0c-3.5 85.6-25.6 165.1-57.9 217.3 92.1-32.7 159.9-116.5 169.3-217.3l-111.4 0zm111.4-48C501.9 131.2 434.1 47.3 342 14.7 374.3 66.9 396.4 146.4 399.9 232l111.4 0z"></path></svg></i>
                        ${recipe.area}
                    </span>
                </div>
            </div>
        </div>
      
`,
    )
    .join("");
}

listView.addEventListener("click", () => {
  recipesGrid.removeAttribute("class");
  recipesGrid.setAttribute("class", "grid grid-cols-1 md:grid-cols-2 gap-4");
  recipesGrid.innerHTML = displayListView(recipes);
  gridView.classList.remove("bg-white");
  listView.classList.add("bg-white");
});

gridView.addEventListener("click", () => {
  recipesGrid.removeAttribute("class");
  recipesGrid.setAttribute(
    "class",
    "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5",
  );
  recipesGrid.innerHTML = displayRecipes(recipes);
  listView.classList.remove("bg-white");
  gridView.classList.add("bg-white");
});

function displayMealDetails(meal) {
  return `
  <div class="max-w-7xl mx-auto">
          <button
            id="back-to-meals-btn"
            class="cursor-pointer flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="${meal.name}"
                class="w-full h-full object-cover" />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${meal.category}</span>
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${meal.area ?? "County"}</span>
                  
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${meal.id}">
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto">9
                    items</span>
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${meal.ingredients
                    .map(
                      (ingredient) => `
                    <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${ingredient.measure}</span> soy
                      ${ingredient.ingredient}
                    </span>
                  </div>`,
                    )
                    .join("")}
              </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                 ${meal.instructions
                   .map(
                     (instruction, i) =>
                       `<div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                      ${i + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${instruction}
                    </p>
                  </div>`,
                   )
                   .join("")}
              </div>
              </div>

              <!-- Video Section -->
              ${
                meal.youtube
                  ? `<div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                  <iframe
                    src="${meal.youtube.replace("watch?v=", "embed/")}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                  </iframe>
                </div>
              </div>`
                  : ""
              }
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">485</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">42g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">52g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">8g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">4g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">12g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
}

let logMealId = null;
mealDetails.addEventListener("click", async (e) => {
  if (e.target.closest("#log-meal-btn")) {
    e.preventDefault();
    const logBtn = e.target.closest("#log-meal-btn");
    logMealId = logBtn.getAttribute("data-meal-id");
    const meal = await getMealById(logMealId);
    document.querySelector("#modal-container").classList.remove("hidden");
    document.querySelector("#modal-container").innerHTML = displayLogMeal(meal);
  }
});

function displayLogMeal(meal) {
  return `<div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                <div class="flex items-center gap-4 mb-6">
                    <img src="${meal.thumbnail}" alt="Chicken Mandi" class="w-16 h-16 rounded-xl object-cover">
                    <div>
                        <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                        <p class="text-gray-500 text-sm">${meal.name}</p>
                    </div>
                </div>
                
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
                    <div class="flex items-center gap-3">
                        <button id="decrease-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-minus" data-prefix="fas" data-icon="minus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"></path></svg></i>
                        </button>
                        <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5" class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2">
                        <button id="increase-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="text-gray-600" data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                        </button>
                    </div>
                </div>
                
                
                <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                    <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
                    <div class="grid grid-cols-4 gap-2 text-center">
                        <div>
                            <p class="text-lg font-bold text-emerald-600" id="modal-calories">1274</p>
                            <p class="text-xs text-gray-500">Calories</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-blue-600" id="modal-protein">32g</p>
                            <p class="text-xs text-gray-500">Protein</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-amber-600" id="modal-carbs">240g</p>
                            <p class="text-xs text-gray-500">Carbs</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-purple-600" id="modal-fat">45g</p>
                            <p class="text-xs text-gray-500">Fat</p>
                        </div>
                    </div>
                </div>
                
                
                <div class="flex gap-3">
                    <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                        Cancel
                    </button>
                    <button id="confirm-log-meal" data-meal-id="${meal.id}" class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                        <i class="mr-2" data-fa-i2svg=""><svg class="svg-inline--fa fa-clipboard-list" data-prefix="fas" data-icon="clipboard-list" role="img" viewBox="0 0 384 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M311.4 32l8.6 0c35.3 0 64 28.7 64 64l0 352c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l8.6 0C83.6 12.9 104.3 0 128 0L256 0c23.7 0 44.4 12.9 55.4 32zM248 112c13.3 0 24-10.7 24-24s-10.7-24-24-24L136 64c-13.3 0-24 10.7-24 24s10.7 24 24 24l112 0zM128 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm32 0c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zm0 128c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-112 0c-13.3 0-24 10.7-24 24zM96 416a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
                        Log Meal
                    </button>
                </div>
            </div>`;
}

export let foodLogID = null;

document.querySelector("#modal-container").addEventListener("click", async (e) => {
  if (e.target.closest("#cancel-log-meal")) {
    e.currentTarget.classList.add("hidden");
  }
  if (e.target.closest("#confirm-log-meal")) {
    e.currentTarget.classList.add("hidden");
    foodLogID = e.target.closest("#confirm-log-meal").getAttribute("data-meal-id");
    const meal = await getMealById(foodLogID);
    addToFoodLog(meal);
    Swal.fire({
      title: "Meal Logged",
      icon: "success",
      draggable: true,
    });
  }
});