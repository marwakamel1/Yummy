import { result, ingredientsViewList, display } from "./script.js";
import Meal from "./Meal.js";

export default class Ingredient {
  constructor(ing) {
    this.name = ing.strIngredient;
    this.desc = ing.strDescription?.slice(0, 100) + "...";
    this.meals = [];
  }
}
async function loadMeals(name) {
  try {
    // Build the API URL using your category name
    var url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${name}`;
    var response = await fetch(url);
    var data = await response.json();
    var ingredient = ingredientsViewList.find((x) => x.name == name);
    data.meals?.slice(0, 20).forEach((element, index) => {
      var meal = new Meal(element);
      ingredient.meals.push(meal);
    });
  } catch (error) {
    console.error("Error loading meals for ing", error);
  }
}
export function DisplayIngredients() {
  result.innerHTML = ``;
  ingredientsViewList.forEach((ing) => {
    var cView = `<div class="col-md-3">
              <div class="ingredient-card rounded-2 position-relative  text-white d-flex flex-column justify-content-center text-center gap-2" data-name="${ing.name}">
                <div><i class="fa-solid fa-drumstick-bite"></i></div>
                 <h3>${ing.name}</h3> 
                 <p>${ing.desc}</p>   
              </div>
            </div>`;

    result.insertAdjacentHTML("beforeend", cView);
  });

  document.querySelectorAll(".ingredient-card").forEach((element) => {
    element.addEventListener("click", async (args) => {
      const card = args.target.closest(".ingredient-card");

      if (card) {
        console.log("nameee", card.dataset.name);
        await loadMeals(card.dataset.name);
        var ingMeals = ingredientsViewList.find(
          (x) => x.name == card.dataset.name
        ).meals;
        display(ingMeals);
      }
    });
  });
}
