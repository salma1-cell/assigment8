// ===== DATA =====
const recipes = [
    {
        title: "Greek Moussaka",
        subtitle: "Traditional layered eggplant casserole with lamb",
        image: "../images/Screenshot 2026-07-03 172239.png",         
        rating: 4.8,
        reviews: 234,
        difficulty: "Intermediate",
        cuisine: "Mediterranean",
        prepTime: "30 min",
        cookTime: "60 min",
        servings: "6 people",
        extendedPrep: true,
        ingredients: [
            "3 large eggplants, sliced",
            "500g ground lamb",
            "400g canned tomatoes",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "500ml béchamel sauce",
            "100g parmesan cheese"
        ],
        instructions: [
            { step: 1, text: "Salt eggplant slices and let sit 20 minutes to remove bitterness." },
            { step: 2, text: "Brown lamb with onion and garlic until cooked through." },
            { step: 3, text: "Stir in canned tomatoes and simmer 15 minutes." },
            { step: 4, text: "Layer eggplant and meat sauce in a baking dish." },
            { step: 5, text: "Top with béchamel sauce and parmesan." },
            { step: 6, text: "Bake at 180°C for 45 minutes until golden." }
        ],
        nutrition: { calories: "420 kcal", protein: "22g", carbs: "24g", fat: "26g", fiber: "8g", sodium: "540mg" },
        tips: [
            "Salting eggplant removes excess moisture and bitterness",
            "Let the dish rest 10 minutes before slicing",
            "Use lamb for authentic flavor, beef as a substitute",
            "Make béchamel just before assembling to avoid clumps"
        ]
    },
    {
        title: "BBQ Pulled Pork",
        subtitle: "Slow-cooked tender pork in smoky barbecue sauce",
        image: "../images/Screenshot 2026-07-03 172300.png",         
        rating: 4.7,
        reviews: 412,
        difficulty: "Easy",
        cuisine: "American",
        prepTime: "15 min",
        cookTime: "240 min",
        servings: "4 people",
        extendedPrep: true,
        ingredients: [
            "1kg pork shoulder",
            "1 cup BBQ sauce",
            "1/2 cup apple cider vinegar",
            "2 tablespoons brown sugar",
            "1 tablespoon paprika",
            "1 tablespoon garlic powder",
            "Burger buns",
            "Coleslaw for serving"
        ],
        instructions: [
            { step: 1, text: "Rub pork shoulder with paprika, garlic powder, and brown sugar." },
            { step: 2, text: "Slow cook on low for 8 hours or until fork-tender." },
            { step: 3, text: "Shred pork with two forks, discarding excess fat." },
            { step: 4, text: "Mix in BBQ sauce and apple cider vinegar." },
            { step: 5, text: "Pile onto buns and top with coleslaw." }
        ],
        nutrition: { calories: "520 kcal", protein: "34g", carbs: "38g", fat: "24g", fiber: "3g", sodium: "780mg" },
        tips: [
            "Low and slow gives the most tender result",
            "Reserve some cooking liquid to moisten shredded pork",
            "Toast the buns for extra texture",
            "Leftovers freeze well for up to 3 months"
        ]
    },
    {
        title: "Vegetable Curry",
        subtitle: "Hearty coconut curry with seasonal vegetables",
        image: "../images/Screenshot 2026-07-03 172325.png",         
        rating: 4.6,
        reviews: 189,
        difficulty: "Easy",
        cuisine: "Indian",
        prepTime: "15 min",
        cookTime: "35 min",
        servings: "4 people",
        extendedPrep: false,
        ingredients: [
            "2 tablespoons curry powder",
            "1 onion, diced",
            "2 potatoes, cubed",
            "2 carrots, sliced",
            "1 can coconut milk",
            "1 cauliflower head, florets",
            "1 can chickpeas, drained",
            "2 cups fresh spinach"
        ],
        instructions: [
            { step: 1, text: "Sauté onion with curry powder until fragrant." },
            { step: 2, text: "Add potatoes and carrots, cook for 5 minutes." },
            { step: 3, text: "Pour in coconut milk and 1 cup water. Bring to simmer." },
            { step: 4, text: "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender." },
            { step: 5, text: "Stir in fresh spinach and cook until wilted." },
            { step: 6, text: "Serve hot over basmati rice or with naan bread." }
        ],
        nutrition: { calories: "380 kcal", protein: "14g", carbs: "48g", fat: "16g", fiber: "12g", sodium: "480mg" },
        tips: [
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired"
        ]
    },
    {
        title: "Creamy Spaghetti Carbonara",
        subtitle: "Classic Roman pasta with egg, cheese, and crispy pancetta",
        image: "../images/Screenshot 2026-07-03 172313.png",         
        rating: 4.9,
        reviews: 356,
        difficulty: "Easy",
        cuisine: "Italian",
        prepTime: "10 min",
        cookTime: "20 min",
        servings: "4 people",
        extendedPrep: false,
        ingredients: [
            "400g spaghetti",
            "150g pancetta, diced",
            "4 large eggs",
            "100g pecorino romano, grated",
            "50g parmesan, grated",
            "2 cloves garlic, minced",
            "Freshly ground black pepper",
            "Salt to taste"
        ],
        instructions: [
            { step: 1, text: "Bring a large pot of salted water to boil and cook spaghetti until al dente." },
            { step: 2, text: "While pasta cooks, fry pancetta with garlic until crispy." },
            { step: 3, text: "Whisk eggs with pecorino, parmesan, and black pepper in a bowl." },
            { step: 4, text: "Drain pasta, reserving 1 cup of pasta water." },
            { step: 5, text: "Off the heat, toss hot pasta with pancetta, then quickly stir in egg mixture." },
            { step: 6, text: "Add reserved pasta water a little at a time until sauce is creamy. Serve immediately." }
        ],
        nutrition: { calories: "560 kcal", protein: "28g", carbs: "58g", fat: "24g", fiber: "3g", sodium: "620mg" },
        tips: [
            "Remove pan from heat before adding eggs to avoid scrambling them",
            "Use starchy pasta water to loosen and emulsify the sauce",
            "Freshly grated cheese melts more smoothly than pre-shredded",
            "Serve immediately, as the sauce thickens quickly as it cools"
        ]
    }
];

const difficultyClass = {
    "Easy": "tag-easy",
    "Intermediate": "tag-intermediate",
    "Hard": "tag-hard"
};

const nutritionMeta = {
    calories: { icon: "bi-fire", bg: "#fdead2", color: "#e8590c", label: "Calories" },
    protein:  { icon: "bi-lightning-charge-fill", bg: "#dbe9fe", color: "#2563eb", label: "Protein" },
    carbs:    { icon: "bi-flower1", bg: "#fdf3d9", color: "#b7791f", label: "Carbohydrates" },
    fat:      { icon: "bi-droplet-fill", bg: "#fde2e1", color: "#c53030", label: "Fat" },
    fiber:    { icon: "bi-leaf-fill", bg: "#d9f2e3", color: "#1f8a4c", label: "Fiber" },
    sodium:   { icon: "bi-grid-fill", bg: "#fbe0ec", color: "#c2417b", label: "Sodium" }
};

// ===== RENDER FUNCTIONS =====
function renderIngredients(recipe) {
    const list = document.getElementById("ingredientsList");
    list.innerHTML = "";
    recipe.ingredients.forEach((ing, i) => {
        const li = document.createElement("li");
        li.className = "d-flex align-items-center gap-3 mb-3";
        li.innerHTML = `<span class="step-number">${i + 1}</span> ${ing}`;
        list.appendChild(li);
    });
}

function renderInstructions(recipe) {
    const list = document.getElementById("instructionsList");
    list.innerHTML = "";
    recipe.instructions.forEach(item => {
        const li = document.createElement("li");
        li.className = "d-flex align-items-center gap-3 mb-3";
        li.innerHTML = `<span class="step-number">${item.step}</span> ${item.text}`;
        list.appendChild(li);
    });
}

function renderNutrition(recipe) {
    const grid = document.getElementById("nutritionGrid");
    grid.innerHTML = "";
    Object.keys(recipe.nutrition).forEach(key => {
        const meta = nutritionMeta[key];
        const col = document.createElement("div");
        col.className = "col-md-6";
        col.innerHTML = `
            <div class="nutrition-item d-flex align-items-center justify-content-between p-3 rounded-3">
                <div class="d-flex align-items-center gap-3">
                    <span class="nutrition-icon" style="background:${meta.bg}; color:${meta.color}">
                        <i class="bi ${meta.icon}"></i>
                    </span>
                    <span>${meta.label}</span>
                </div>
                <span class="fw-bold">${recipe.nutrition[key]}</span>
            </div>`;
        grid.appendChild(col);
    });
}

function renderTips(recipe) {
    const list = document.getElementById("tipsList");
    list.innerHTML = "";
    recipe.tips.forEach(tip => {
        const li = document.createElement("li");
        li.className = "tip-item d-flex align-items-center gap-3 mb-3 p-3 rounded-3";
        li.innerHTML = `<i class="bi bi-check-circle-fill"></i> ${tip}`;
        list.appendChild(li);
    });
}

function renderRecipe(recipe) {
    document.getElementById("recipeImg").src = recipe.image;
    document.getElementById("recipeImg").alt = recipe.title;

    document.getElementById("rating").textContent = recipe.rating;
    document.getElementById("reviews").textContent = `(${recipe.reviews} reviews)`;

    document.getElementById("prepTime").textContent = recipe.prepTime;
    document.getElementById("cookTime").textContent = recipe.cookTime;
    document.getElementById("servings").textContent = recipe.servings;

    const difficultyTag = document.getElementById("difficultyTag");
    difficultyTag.textContent = recipe.difficulty;
    difficultyTag.className = `badge rounded-pill me-2 ${difficultyClass[recipe.difficulty] || "tag-easy"}`;

    document.getElementById("cuisineTag").textContent = recipe.cuisine;
    document.getElementById("title").textContent = recipe.title;
    document.getElementById("subtitle").textContent = recipe.subtitle;
    document.getElementById("alertBox").style.display = recipe.extendedPrep ? "flex" : "none";

    renderIngredients(recipe);
    renderInstructions(recipe);
    renderNutrition(recipe);
    renderTips(recipe);

    // reset to ingredients tab on new recipe
    document.querySelectorAll(".recipe-tabs .nav-link").forEach(t => t.classList.remove("active"));
    document.querySelector('[data-tab="ingredientsList"]').classList.add("active");
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("d-none"));
    document.getElementById("ingredientsList").classList.remove("d-none");
}

// ===== RANDOM BUTTON =====
let lastIndex = -1;
function showRandomRecipe() {
    let index;
    do {
        index = Math.floor(Math.random() * recipes.length);
    } while (index === lastIndex && recipes.length > 1);
    lastIndex = index;

    const card = document.querySelector(".recipe-card");
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";

    renderRecipe(recipes[index]);
}

document.getElementById("randomBtn").addEventListener("click", showRandomRecipe);

// ===== TAB SWITCHING =====
document.querySelectorAll(".recipe-tabs .nav-link").forEach(tab => {
    tab.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelectorAll(".recipe-tabs .nav-link").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("d-none"));
        document.getElementById(tab.dataset.tab).classList.remove("d-none");
    });
});

// ===== INIT =====
showRandomRecipe();