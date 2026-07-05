import {
  baseUrl,
  displayRecipes,
  recipesGrid,
  allRecipesCounter,
} from "./allRecipesAPI.js";

export const burgerMenu = document.querySelector("#header-menu-btn");
const sidebarOverlay = document.querySelector("#sidebar-overlay");
const sidebar = document.querySelector("#sidebar");
const closeBtn = document.querySelector("#sidebar-close-btn");

burgerMenu.addEventListener("click", () => {
  sidebarOverlay.classList.remove("hidden");
  sidebarOverlay.classList.add("block");

  sidebar.classList.remove("-translate-x-full");
  sidebar.classList.add("translate-x-0");
});

closeBtn.addEventListener("click", () => {
  sidebarOverlay.classList.remove("block");
  sidebarOverlay.classList.add("hidden");

  sidebar.classList.remove("translate-x-0");
  sidebar.classList.add("-translate-x-full");
});

const productSection = document.querySelector("#products-section");
productSection.style.display = "none";

const foodlogSection = document.querySelector("#foodlog-section");
foodlogSection.style.display = "none";

export const searchFilter = document.querySelector("#search-filters-section");
export const mealsCategories = document.querySelector("#meal-categories-section");
export const allRecipesSection = document.querySelector("#all-recipes-section");

const mealDetails = document.querySelector("#meal-details");

export function hideAll() {
  productSection.style.display = "none";
  foodlogSection.style.display = "none";
  searchFilter.style.display = "none";
  mealsCategories.style.display = "none";
  allRecipesSection.style.display = "none";
  mealDetails.style.display="none"
  navLinks.forEach((link) => {
    link.classList.remove(
      "text-gray-600",
      "hover:bg-gray-50",
      "bg-emerald-50",
      "text-emerald-700",
    );
  });
}

export const navLinks = document.querySelectorAll(".nav-link");
navLinks[0].classList.remove("text-gray-600", "hover:bg-gray-50");
navLinks[0].classList.add("bg-emerald-50", "text-emerald-700");
navLinks.forEach((link, index) => {
  link.addEventListener("click", () => {
    if (index === 0) {
      hideAll();
      searchFilter.style.display = "block";
      mealsCategories.style.display = "block";
      allRecipesSection.style.display = "block";

      link.classList.add("bg-emerald-50", "text-emerald-700");
    } else if (index === 1) {
      hideAll();
      productSection.style.display = "block";
      link.classList.add("bg-emerald-50", "text-emerald-700");
    } else {
      hideAll();
      foodlogSection.style.display = "block";
      link.classList.add("bg-emerald-50", "text-emerald-700");
    }
  });
});
