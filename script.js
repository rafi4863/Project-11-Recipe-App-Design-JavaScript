

const showRecipeResult = document.getElementById('showRecipeResult');

const searchRecipe = () => {
    const recipeInputElement = document.getElementById('recipeInput');
    const recipeInput = recipeInputElement.value.trim();

    if (recipeInput === "") {
        showRecipeResult.innerHTML = "<h3>Please enter a recipe name</h3>";
        setTimeout(() => showRecipeResult.innerHTML = "", 3000);
        return;
    }

    // Clear previous results at the very beginning
    showRecipeResult.innerHTML = "";

    // Meal name search
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeInput}`)
        .then(res => res.json())
        .then(data => {
            if (data.meals) {
                data.meals.forEach(recipe => {
                    const recipeDIV = document.createElement('div');
                    recipeDIV.innerHTML = `
                        <h1>${recipe.strMeal}</h1>
                        <img src="${recipe.strMealThumb}" width="100%">
                        <p>${recipe.strInstructions}</p>
                    `;
                    showRecipeResult.appendChild(recipeDIV);
                });

                
            } else {
                // Clear previous results again before ingredient search
                showRecipeResult.innerHTML = "";

                // Ingredient search if meal name not found
                fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${recipeInput}`)
                    .then(res => res.json())
                    .then(res2 => {
                        if (res2.meals) {
                            res2.meals.forEach(item => {
                                const div = document.createElement('div');
                                div.innerHTML = `
                                    <h2>${item.strMeal}</h2>
                                    <img src="${item.strMealThumb}" width="100%">
                                `;
                                showRecipeResult.appendChild(div);
                            });
                        } else {
                            showRecipeResult.innerHTML = "<h3>Recipe Not Found</h3>";
                            setTimeout(() => showRecipeResult.innerHTML = "", 3000);
                        }
                    });
            }
        })
        .finally(() => {
            recipeInputElement.value = "";
            recipeInputElement.focus();
        });
};
