import { baseUrl } from "./allRecipesAPI.js";

export const productSearchInput = document.querySelector(
  "#product-search-input",
);

const barcodeInput = document.querySelector("#barcode-input");

const emptyProducts = `<div id="products-empty" class="py-12">
  <div class="text-center">
    <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <i class="text-3xl text-gray-400" data-fa-i2svg="">
        <svg
          class="svg-inline--fa fa-box-open"
          data-prefix="fas"
          data-icon="box-open"
          role="img"
          viewBox="0 0 640 512"
          aria-hidden="true"
          data-fa-i2svg=""
        >
          <path
            fill="currentColor"
            d="M560.3 237.2c10.4 11.8 28.3 14.4 41.8 5.5 14.7-9.8 18.7-29.7 8.9-44.4l-48-72c-2.8-4.2-6.6-7.7-11.1-10.2L351.4 4.7c-19.3-10.7-42.8-10.7-62.2 0L88.8 116c-5.4 3-9.7 7.4-12.6 12.8L27.7 218.7c-12.6 23.4-3.8 52.5 19.6 65.1l33 17.7 0 53.3c0 23 12.4 44.3 32.4 55.7l176 99.7c19.6 11.1 43.5 11.1 63.1 0l176-99.7c20.1-11.4 32.4-32.6 32.4-55.7l0-117.5zm-240-9.8L170.2 144 320.3 60.6 470.4 144 320.3 227.4zm-41.5 50.2l-21.3 46.2-165.8-88.8 25.4-47.2 161.7 89.8z"
          ></path>
        </svg>
      </i>
    </div>
    <p class="text-gray-500 text-lg mb-2">No products to display</p>
    <p class="text-gray-400 text-sm">
      Search for a product or browse by category
    </p>
  </div>
</div>`;

const productsGrid = document.querySelector("#products-grid");
productsGrid.removeAttribute("class");
productsGrid.innerHTML = emptyProducts;

async function getProductByName(name) {
  const response = await fetch(`${baseUrl}/products/search?q=${name}`);
  const data = await response.json();
  return data.results;
}

const gradeColors = {
  a: "bg-emerald-500",
  b: "bg-lime-500",
  c: "bg-amber-500",
  d: "bg-orange-500",
  e: "bg-red-500",
  unknown: "bg-gray-400",
};

function displayAllProducts(arr) {
  return arr
    .map(
      (product) =>
        `<div
                class="product-card  bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844">
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image ?? "./src/images/33519396-7e56363c-d79d-11e7-969b-09782f5ccbab.png"}"
                    alt="${product.name}"
                    loading="lazy" />

                  <div
                    class="absolute top-2 left-2 ${gradeColors[product.nutritionGrade?.toLowerCase()] || gradeColors.unknown} text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${product.nutritionGrade}
                  </div>

                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2">
                    ${product.novaGroup ?? 0}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                    ${product.brand}
                  </p>
                  <h3
                    class="font-bold line-clamp-1 text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${product.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span><i
                        class="fa-solid fa-weight-scale mr-1"></i>250g</span>
                    <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories.toFixed(2)}
                      kcal/100g</span>
                  </div>

                  <div class="mt-auto grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat.toFixed(2)}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`,
    )
    .join("");
}

export const loadingforSearch = `
<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
`;

const productSearchBTN = document.querySelector("#search-product-btn");

let filterProductsByName = [];
productSearchBTN.addEventListener("click", async () => {
  productsGrid.removeAttribute("class");
  const name = productSearchInput.value;
  productsGrid.innerHTML = loadingforSearch;
  filterProductsByName = name === "" ? [] : await getProductByName(name);
  setTimeout(() => {
    if (filterProductsByName.length !== 0) {
      productsGrid.innerHTML = displayAllProducts(filterProductsByName);
    } else {
      productsGrid.innerHTML = emptyProducts;
      return;
    }
    productsGrid.setAttribute(
      "class",
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
    );
  }, 1000);
});

async function getProductByBarcode(barcode) {
  const response = await fetch(`${baseUrl}/products/barcode/${barcode}`);
  const data = await response.json();
  return data.result;
}

const barcodeBtn = document.querySelector("#lookup-barcode-btn");

let productByBarcode = {};

barcodeBtn.addEventListener("click", async () => {
  productsGrid.removeAttribute("class");
  const barcode = barcodeInput.value;

  productsGrid.innerHTML = loadingforSearch;
  productByBarcode =
    barcode === "" ? null : await getProductByBarcode(Number(barcode));
  console.log(productByBarcode);

  setTimeout(() => {
    if (productByBarcode) {
      productsGrid.innerHTML = diplayProductBycode(productByBarcode);
    } else {
      productsGrid.innerHTML = emptyProducts;
      return;
    }
    productsGrid.setAttribute(
      "class",
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
    );
  }, 1000);
});

function diplayProductBycode(product) {
  return `<div
                class="product-card  bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844">
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image ?? "./src/images/33519396-7e56363c-d79d-11e7-969b-09782f5ccbab.png"}"
                    alt="${product.name}"
                    loading="lazy" />

                  <div
                    class="absolute top-2 left-2 ${gradeColors[product.nutritionGrade?.toLowerCase()] || gradeColors.unknown} text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${product.nutritionGrade}
                  </div>

                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2">
                    ${product.novaGroup ?? 0}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                    ${product.brand}
                  </p>
                  <h3
                    class="font-bold line-clamp-1 text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${product.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span><i
                        class="fa-solid fa-weight-scale mr-1"></i>250g</span>
                    <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories.toFixed(2)}
                      kcal/100g</span>
                  </div>

                  <div class="mt-auto grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat.toFixed(2)}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar.toFixed(2)}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
}

const filterBtnsScores = document.querySelectorAll(".filterBtnsScores button");

filterBtnsScores.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtnsScores.forEach((btn) => {
      btn.classList.remove("border-2");
    });
    btn.classList.add("border-2");
    const score = btn.dataset.grade;
    if (score === "All") {
      productsGrid.innerHTML = displayAllProducts(filterProductsByName);
    } else {
      productsGrid.innerHTML =
        filterProductsByName.filter(
          (product) => product.nutritionGrade === score,
        ).length !== 0
          ? displayAllProducts(
              filterProductsByName.filter(
                (product) => product.nutritionGrade === score,
              ),
            )
          : emptyProducts;
    }
  });
});

const productCategoriesBtns = document.querySelectorAll(
  "#product-categories button",
);

async function getProductByCategory(category) {
  const response = await fetch(`${baseUrl}/products/category/${category}`);
  const data = await response.json();
  return data.results;
}

productCategoriesBtns.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const category = btn.textContent.trim().toLowerCase();
    const results = await getProductByCategory(category);
    results.length !== 0
      ? (productsGrid.setAttribute(
          "class",
          "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5",
        ),
        (productsGrid.innerHTML = displayAllProducts(results)))
      : (productsGrid.removeAttribute("class"),productsGrid.innerHTML = emptyProducts);
  });
});
