import {
  categories,
  result,
  categoriesViewList,
  display,
  meals,
} from "./script.js";
import Meal from "./Meal.js";

export default class Category {
  constructor(category) {
    this.id = category.idCategory;
    this.name = category.strCategory;
    this.image = category.strCategoryThumb;
    this.desc = category.strCategoryDescription.slice(0, 100) + "...";
    this.meals = [];
  }
}
async function loadMeals(name) {
  try {
    // Build the API URL using your category name
    var url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`;
    var response = await fetch(url);
    var data = await response.json();

    // The API returns an object with `meals` array
    // meals = data.meals.slice(0, 20);
    var category = categoriesViewList.find((x) => x.name == name);
    data.meals.slice(0, 20).forEach((element, index) => {
      var meal = new Meal(element);
      category.meals.push(meal);
    });

    console.log(`Loaded ${category.meals.length} meals for category`, name);
  } catch (error) {
    console.error("Error loading meals for category", error);
  }
}
export function DisplayCategories() {
  result.innerHTML = ``;
  categoriesViewList.forEach((category) => {
    var cView = `<div class="col-md-3">
              <div class="category-card rounded-2 position-relative overflow-hidden" data-name="${category.name}">
                <img
                  src="${category.image}"
                  alt=""
                  class="w-100 object-fit-cover rounded-2"
                />
                <div class="overlay d-flex align-items-center ps-2 text-center d-flex flex-column ">
                  <h2>${category.name}</h2>
                  <p>${category.desc}</p>
                </div>
              </div>
            </div>`;

    result.insertAdjacentHTML("beforeend", cView);
  });

  document.querySelectorAll(".category-card").forEach((element) => {
    element.addEventListener("click", async (args) => {
      const card = args.target.closest(".category-card");

      if (card) {
        console.log("nameee", card.dataset.name);
        await loadMeals(card.dataset.name);
        var categoryMeals = categoriesViewList.find(
          (x) => x.name == card.dataset.name
        ).meals;
        display(categoryMeals);
        console.log("category Name:", card.dataset.name);
      }
    });
  });
}
