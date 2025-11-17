// Meal data
let meals = {
    breakfast: [
        { id: 1, name: 'Oatmeal with Berries', calories: 250, protein: 8, carbs: 45, fats: 4 },
        { id: 2, name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 12, fats: 5 },
        { id: 3, name: 'Scrambled Eggs', calories: 180, protein: 13, carbs: 2, fats: 14 }
    ],
    lunch: [
        { id: 4, name: 'Grilled Chicken Salad', calories: 350, protein: 35, carbs: 20, fats: 12 },
        { id: 5, name: 'Brown Rice', calories: 220, protein: 5, carbs: 45, fats: 2 },
        { id: 6, name: 'Steamed Vegetables', calories: 80, protein: 3, carbs: 15, fats: 1 }
    ],
    dinner: [
        { id: 7, name: 'Baked Salmon', calories: 380, protein: 40, carbs: 0, fats: 22 },
        { id: 8, name: 'Sweet Potato', calories: 180, protein: 4, carbs: 41, fats: 1 },
        { id: 9, name: 'Green Beans', calories: 60, protein: 2, carbs: 12, fats: 0 }
    ],
    snacks: [
        { id: 10, name: 'Apple', calories: 95, protein: 0, carbs: 25, fats: 0 },
        { id: 11, name: 'Almonds (1oz)', calories: 160, protein: 6, carbs: 6, fats: 14 }
    ]
};

let currentMealType = '';

// Initialize
function initMealPlanner() {
    loadMealsFromStorage();
    renderAllMeals();
    updateNutritionSummary();
}

// Load meals from localStorage
function loadMealsFromStorage() {
    const stored = localStorage.getItem('fittrack_meals');
    if (stored) {
        meals = JSON.parse(stored);
    }
}

// Save meals to localStorage
function saveMealsToStorage() {
    localStorage.setItem('fittrack_meals', JSON.stringify(meals));
}

// Render all meals
function renderAllMeals() {
    renderMealSection('breakfast');
    renderMealSection('lunch');
    renderMealSection('dinner');
    renderMealSection('snacks');
    updateTotalCalories();
}

// Render meal section
function renderMealSection(mealType) {
    const container = document.getElementById(`${mealType}Items`);
    const mealList = meals[mealType];

    if (mealList.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 1rem;">
                <p style="color: var(--text-secondary); font-size: 0.875rem;">No meals added yet</p>
            </div>
        `;
    } else {
        container.innerHTML = mealList.map(meal => `
            <div class="meal-item">
                <div class="meal-item-info">
                    <div class="meal-item-name">${meal.name}</div>
                    <div class="meal-item-calories">${meal.calories} cal | P: ${meal.protein}g | C: ${meal.carbs}g | F: ${meal.fats}g</div>
                </div>
                <button class="meal-item-remove" onclick="removeMeal('${mealType}', ${meal.id})">×</button>
            </div>
        `).join('');
    }

    // Update meal total
    const total = mealList.reduce((sum, meal) => sum + meal.calories, 0);
    document.getElementById(`${mealType}Total`).textContent = total;
}

// Update total calories
function updateTotalCalories() {
    const total = Object.values(meals).flat().reduce((sum, meal) => sum + meal.calories, 0);
    document.getElementById('totalCalories').textContent = total + ' cal';
}

// Update nutrition summary
function updateNutritionSummary() {
    const allMeals = Object.values(meals).flat();
    
    const totalProtein = allMeals.reduce((sum, meal) => sum + meal.protein, 0);
    const totalCarbs = allMeals.reduce((sum, meal) => sum + meal.carbs, 0);
    const totalFats = allMeals.reduce((sum, meal) => sum + meal.fats, 0);

    // Daily goals (example values)
    const proteinGoal = 150; // grams
    const carbsGoal = 250; // grams
    const fatsGoal = 70; // grams

    // Update values
    document.getElementById('proteinValue').textContent = Math.round(totalProtein);
    document.getElementById('carbsValue').textContent = Math.round(totalCarbs);
    document.getElementById('fatsValue').textContent = Math.round(totalFats);

    // Update bars
    const proteinPercent = Math.min((totalProtein / proteinGoal) * 100, 100);
    const carbsPercent = Math.min((totalCarbs / carbsGoal) * 100, 100);
    const fatsPercent = Math.min((totalFats / fatsGoal) * 100, 100);

    document.getElementById('proteinBar').style.width = proteinPercent + '%';
    document.getElementById('carbsBar').style.width = carbsPercent + '%';
    document.getElementById('fatsBar').style.width = fatsPercent + '%';
}

// Show add meal modal
function showAddMealModal(mealType) {
    currentMealType = mealType;
    document.getElementById('addMealModal').classList.add('active');
    document.getElementById('mealForm').reset();
}

// Close add meal modal
function closeAddMealModal() {
    document.getElementById('addMealModal').classList.remove('active');
    currentMealType = '';
}

// Handle meal form submission
document.addEventListener('DOMContentLoaded', () => {
    initMealPlanner();

    document.getElementById('mealForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const newMeal = {
            id: Date.now(),
            name: document.getElementById('mealName').value.trim(),
            calories: parseInt(document.getElementById('mealCalories').value),
            protein: parseInt(document.getElementById('mealProtein').value) || 0,
            carbs: parseInt(document.getElementById('mealCarbs').value) || 0,
            fats: parseInt(document.getElementById('mealFats').value) || 0
        };

        // Validate
        if (!newMeal.name || newMeal.calories < 1) {
            alert('Please enter a valid meal name and calories');
            return;
        }

        // Add meal to current meal type
        meals[currentMealType].push(newMeal);
        saveMealsToStorage();
        renderMealSection(currentMealType);
        updateTotalCalories();
        updateNutritionSummary();
        closeAddMealModal();
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.id === 'addMealModal') {
            closeAddMealModal();
        }
    });
});

// Remove meal
function removeMeal(mealType, mealId) {
    if (confirm('Are you sure you want to remove this meal?')) {
        meals[mealType] = meals[mealType].filter(meal => meal.id !== mealId);
        saveMealsToStorage();
        renderMealSection(mealType);
        updateTotalCalories();
        updateNutritionSummary();
    }
}
