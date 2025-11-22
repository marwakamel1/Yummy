import Meal, { DisplayMealDetails } from "./Meal.js";
import Category, { DisplayCategories } from "./Category.js";
import Area, { DisplayAreas } from "./Area.js";
import Ingredient, { DisplayIngredients } from "./Ingredient.js";
export var meals = [];
export var mealsViewList = [];
export var categoriesViewList = [];
export var categories = [];
export var areasViewList = [];
export var areas = [];
export var ingredientsViewList = [];
export var ingredients = [];
export var result = document.querySelector("#result");
export var SearchByNameInput = document.querySelector("#SearchByName");
export var searchInputs = document.querySelector("#searchInputs");
export var contactForm = document.querySelector("#myForm");
export var submitBtn = document.querySelector("#submitBtn");
export var SearchByFirstLetterInput = document.querySelector(
  "#SearchByFirstLetter"
);
var SidebarBtn = document.querySelector("#sidebar-btn");
/////
export var searchPageNav = document.querySelector("#searchNav");
export var categoriesNav = document.querySelector("#categoriesNav");
export var areasNav = document.querySelector("#areasNav");
export var ingredientsNav = document.querySelector("#ingredientsNav");
export var contactNav = document.querySelector("#contactNav");
SidebarBtn.addEventListener("click", (e) => {
  e.preventDefault();
  document.body.classList.toggle("sb-expanded");
  SidebarBtn.classList.toggle("fa-bars");
  SidebarBtn.classList.toggle("fa-x");
});
export var loader = document.querySelector(".loading-screen");

async function search(searchValue) {
  try {
    const searchResponse = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchValue}`
    );

    if (!searchResponse.ok) throw new Error("Network response was not ok");

    var response = await searchResponse.json();
    meals = response.meals.slice(0, 20);
    meals.forEach((element, index) => {
      const meal = new Meal(element);
      mealsViewList.push(meal);
    });

    console.log(mealsViewList);
    display(mealsViewList);
    loader.classList.add("d-none");
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
searchPageNav.addEventListener("click", (e) => {
  e.preventDefault();
  closeSideNav();
  displaySearchPage();
});
categoriesNav.addEventListener("click", async (e) => {
  e.preventDefault();
  closeSideNav();
  loader.classList.remove("d-none");
  await getAllCategories();
  loader.classList.add("d-none");
});
areasNav.addEventListener("click", async (e) => {
  e.preventDefault();
  closeSideNav();
  loader.classList.remove("d-none");
  await getAllAreas();
  loader.classList.add("d-none");
});
ingredientsNav.addEventListener("click", async (e) => {
  e.preventDefault();
  closeSideNav();
  loader.classList.remove("d-none");
  await getAllIngredients();
  loader.classList.add("d-none");
});
contactNav.addEventListener("click", async (e) => {
  e.preventDefault();
  closeSideNav();
  loader.classList.remove("d-none");
  await displayContactUsPage();
  loader.classList.add("d-none");
});
await search("");
// await getAllCategories();
// await getAllAreas();
// await getAllIngredients();
// await displayContactUsPage();
export function display(viewlist) {
  result.innerHTML = ``;
  viewlist.forEach((meal) => {
    var mealView = `<div class="col-md-3">
          <div class="meal-card rounded-2 position-relative overflow-hidden" data-name="${meal.name}">
            <img
              src="${meal.image}"
              alt=""
              class="w-100 object-fit-cover rounded-2"
            />
            <div class="overlay d-flex align-items-center ps-2">
              <h2>${meal.name}</h2>
            </div>
          </div>
        </div>`;

    result.insertAdjacentHTML("beforeend", mealView);
  });

  document.querySelectorAll(".meal-card").forEach((element) => {
    element.addEventListener("click", async (args) => {
      const card = args.target.closest(".meal-card");

      if (card) {
        await DisplayMealDetails(card.dataset.name);
        console.log("Meal ID:", card.dataset.id);
      }
    });
  });
}

async function getAllCategories() {
  try {
    clear();
    const searchResponse = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );

    if (!searchResponse.ok) throw new Error("Network response was not ok");

    var response = await searchResponse.json();
    categories = response.categories;
    categories.forEach((element, index) => {
      const category = new Category(element);
      categoriesViewList.push(category);
    });

    console.log(categoriesViewList);
    DisplayCategories();
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

async function getAllAreas() {
  try {
    clear();
    const searchResponse = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );

    if (!searchResponse.ok) throw new Error("Network response was not ok");

    var response = await searchResponse.json();
    areas = response.meals;
    areas.forEach((element, index) => {
      const area = new Area(element);
      areasViewList.push(area);
    });

    console.log(areasViewList);
    DisplayAreas();
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

async function getAllIngredients() {
  try {
    clear();
    const searchResponse = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );

    if (!searchResponse.ok) throw new Error("Network response was not ok");

    var response = await searchResponse.json();
    ingredients = response.meals.slice(0, 20);
    ingredients.forEach((element, index) => {
      const ing = new Ingredient(element);
      ingredientsViewList.push(ing);
    });

    console.log(ingredientsViewList);
    DisplayIngredients();
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
async function displayContactUsPage() {
  contactForm.classList.remove("d-none");
  searchInputs.classList.add("d-none");
  result.innerHTML = "";
  submitBtn.addEventListener("click", function () {
    const fields = {
      name: {
        input: document.getElementById("nameInput"),
        error: document.getElementById("nameError"),
        regex: /^[A-Za-z ]{3,}$/,
        message: "Name must be at least 3 letters.",
      },
      email: {
        input: document.getElementById("emailInput"),
        error: document.getElementById("emailError"),
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Enter a valid email.",
      },
      phone: {
        input: document.getElementById("phoneInput"),
        error: document.getElementById("phoneError"),
        regex: /^01[0-2,5][0-9]{8}$/,
        message: "Enter a valid Egyptian phone number (11 digits).",
      },
      age: {
        input: document.getElementById("ageInput"),
        error: document.getElementById("ageError"),
        regex: /^(1[6-9]|[2-9][0-9])$/,
        message: "Age must be between 16 and 99.",
      },
      pass: {
        input: document.getElementById("passInput"),
        error: document.getElementById("passError"),
        regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
        message: "Password must be at least 8 characters (letters + numbers).",
      },
    };

    let valid = true;

    // Validate all except repassword
    Object.values(fields).forEach((field) => {
      if (!field.regex.test(field.input.value)) {
        field.input.classList.add("is-invalid");
        field.error.textContent = field.message;
        valid = false;
      } else {
        field.input.classList.remove("is-invalid");
        field.error.textContent = "";
      }
    });

    // Validate repassword
    const repass = document.getElementById("repassInput");
    const repassError = document.getElementById("repassError");
    const passValue = fields.pass.input.value;

    if (repass.value !== passValue || repass.value === "") {
      repass.classList.add("is-invalid");
      repassError.textContent = "Passwords do not match.";
      valid = false;
    } else {
      repass.classList.remove("is-invalid");
      repassError.textContent = "";
    }

    if (valid) {
      alert("Form is valid!");
    }
  });
}

export async function displaySearchPage() {
  searchInputs.classList.remove("d-none");
  contactForm.classList.add("d-none");
  result.innerHTML = "";
  SearchByNameInput.addEventListener("input", async (args) => {
    try {
      const searchResponse = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${args.target.value}`
      );

      if (!searchResponse.ok) throw new Error("Network response was not ok");

      var response = await searchResponse.json();
      var viewlist = [];
      response.meals?.slice(0, 20).forEach((element, index) => {
        viewlist.push(new Meal(element));
      });

      // console.log(categoriesViewList);
      display(viewlist);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  });
  SearchByFirstLetterInput.addEventListener("input", async (args) => {
    try {
      const searchResponse = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?f=${args.target.value}`
      );

      if (!searchResponse.ok) throw new Error("Network response was not ok");

      var response = await searchResponse.json();
      var viewlist = [];
      response.meals?.slice(0, 20).forEach((element, index) => {
        viewlist.push(new Meal(element));
      });

      // console.log(categoriesViewList);
      display(viewlist);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  });
}

export function closeSideNav() {
  document.body.classList.toggle("sb-expanded");
  SidebarBtn.classList.toggle("fa-bars");
  SidebarBtn.classList.toggle("fa-x");
}

function clear() {
  searchInputs.classList.add("d-none");
  contactForm.classList.add("d-none");
}
