import { result, areasViewList, display } from "./script.js";
import Meal from "./Meal.js";

export default class Area {
  constructor(area) {
    this.name = area.strArea;
    this.meals = [];
  }
}
async function loadMeals(name) {
  try {
    // Build the API URL using your category name
    var url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${name}`;
    var response = await fetch(url);
    var data = await response.json();
    var area = areasViewList.find((x) => x.name == name);
    data.meals.slice(0, 20).forEach((element, index) => {
      var meal = new Meal(element);
      area.meals.push(meal);
    });
  } catch (error) {
    console.error("Error loading meals for area", error);
  }
}
export function DisplayAreas() {
  result.innerHTML = ``;
  areasViewList.forEach((area) => {
    var cView = `<div class="col-md-3">
              <div class="area-card rounded-2 position-relative  text-white d-flex flex-column justify-content-center text-center gap-2" data-name="${area.name}">
                <div><i class="fa-solid fa-house-laptop "></i></div>
                 <h3>${area.name}</h3>    
              </div>
            </div>`;

    result.insertAdjacentHTML("beforeend", cView);
  });

  document.querySelectorAll(".area-card").forEach((element) => {
    element.addEventListener("click", async (args) => {
      const card = args.target.closest(".area-card");

      if (card) {
        console.log("nameee", card.dataset.name);
        await loadMeals(card.dataset.name);
        var areaMeals = areasViewList.find(
          (x) => x.name == card.dataset.name
        ).meals;
        display(areaMeals);
      }
    });
  });
}
