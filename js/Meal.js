import { meals, result, mealsViewList, display } from "./script.js";

export default class Meal {
  constructor(meal) {
    this.id = meal.idMeal;
    this.name = meal.strMeal;
    this.image = meal.strMealThumb;
    this.instructions = meal.strInstructions;
    this.area = meal.strArea;
    this.category = meal.strCategory;

    this.ingredients = [];
    // const mealData = meals[index];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`]; // dynamic property access
      if (ingredient && ingredient.trim() !== "") {
        this.ingredients.push(ingredient.trim());
      }
    }
    const tagsStr = meal.strTags;
    this.tags = tagsStr ? tagsStr.split(",") : [];
    this.source = meal.strSource;
    this.youtube = meal.strYoutube;
  }
}
export async function DisplayMealDetails(name) {
  console.log("fef  ", name);
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`;
  const response = await fetch(url);
  const data = await response.json();
  const meal = new Meal(data.meals[0]);

  var mealDetailsView = `    <div class="col-md-4 text-white">
          <img
            src="${meal.image}"
            alt=""
            class="rounded-2 w-100"
          />
          <h2 class="fs-1">${meal.name}</h2>
        </div>
        <div class="col-md-8 text-white">
          <h2 class="fs-1">Instructions</h2>
          <p>
            ${meal.instructions}
          </p>
          <h3><span class="fw-bolder">Area : </span>${meal.area}</h3>
          <h3><span class="fw-bolder">Category : </span>${meal.category}</h3>
          <h3>Recipes :</h3>
          <ul class="list-unstyled d-flex g-3 flex-wrap">
          ${meal.ingredients
            .map((ele) => `<li class="alert alert-info m-2 p-1">${ele}</li>`)
            .join("")}
          </ul>
          <h3>Tags :</h3>
          <ul class="list-unstyled d-flex g-3 flex-wrap">
          ${meal.tags
            .map((ele) => `<li class="alert alert-danger m-2 p-1">${ele}</li>`)
            .join("")}
       
                </ul>
          <a
            target="_blank"
            href="${meal.source}"
            class="btn btn-success"
            >Source</a
          >
          <a
            target="_blank"
            href="${meal.youtube}"
            class="btn btn-danger"
            >Youtube</a
          >
        </div>`;
  result.innerHTML = mealDetailsView;
}
