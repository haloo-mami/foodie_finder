const headerBtn = document.getElementById('headerBtn');
const modal = document.getElementById('authModal');
const closeBtn = document.querySelector('.close');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginPage = document.getElementById('loginPage');
const cuisinesPage = document.getElementById('cuisinesPage');
const ingredientsPage = document.getElementById('ingredientsPage');
const cuisineCards = document.querySelectorAll('.cuisine-card');
const backBtn = document.getElementById('backBtn');
const cuisineTitle = document.getElementById('cuisineTitle');
const findRecipesBtn = document.getElementById('findRecipesBtn');
const ingredientsInput = document.getElementById('ingredientsInput');
const recipesResults = document.getElementById('recipesResults');
const welcomeMessage = document.getElementById('welcomeMessage');
const logoutBtn = document.getElementById('logoutBtn');
const loginError = document.getElementById('loginError');
const signupError = document.getElementById('signupError');

let selectedCuisine = '';
let currentUser = null;

// Recipe database
const recipes = {
    Italian: [
        { name: 'Spaghetti Aglio e Olio', ingredients: ['pasta', 'garlic', 'olive oil', 'chili'], description: 'A simple yet delicious pasta dish with garlic and olive oil.' },
        { name: 'Margherita Pizza', ingredients: ['dough', 'tomatoes', 'cheese', 'basil'], description: 'Classic Italian pizza with fresh mozzarella and basil.' },
        { name: 'Caprese Salad', ingredients: ['tomatoes', 'cheese', 'basil', 'olive oil'], description: 'Fresh salad with tomatoes, mozzarella, and basil.' }
    ],
    Chinese: [
        { name: 'Fried Rice', ingredients: ['rice', 'egg', 'soy sauce', 'vegetables'], description: 'Classic Chinese fried rice with vegetables and egg.' },
        { name: 'Dumplings', ingredients: ['dough', 'meat', 'vegetables', 'soy sauce'], description: 'Steamed or fried dumplings with savory filling.' },
        { name: 'Stir Fry Noodles', ingredients: ['noodles', 'vegetables', 'soy sauce', 'garlic'], description: 'Quick and tasty stir-fried noodles.' }
    ],
    Mexican: [
        { name: 'Tacos', ingredients: ['tortilla', 'meat', 'cheese', 'lettuce', 'tomatoes'], description: 'Delicious Mexican tacos with your choice of filling.' },
        { name: 'Guacamole', ingredients: ['avocado', 'tomatoes', 'onion', 'lime'], description: 'Fresh and creamy avocado dip.' },
        { name: 'Quesadilla', ingredients: ['tortilla', 'cheese', 'chicken', 'peppers'], description: 'Grilled tortilla with melted cheese.' }
    ],
    Indian: [
        { name: 'Chicken Curry', ingredients: ['chicken', 'curry powder', 'tomatoes', 'onion', 'garlic'], description: 'Rich and flavorful chicken curry.' },
        { name: 'Dal Tadka', ingredients: ['lentils', 'garlic', 'onion', 'tomatoes', 'spices'], description: 'Spiced lentil dish with tempering.' },
        { name: 'Biryani', ingredients: ['rice', 'chicken', 'spices', 'onion', 'yogurt'], description: 'Aromatic rice dish with meat and spices.' }
    ],
    Japanese: [
        { name: 'Ramen', ingredients: ['noodles', 'broth', 'egg', 'meat', 'vegetables'], description: 'Comforting noodle soup with rich broth.' },
        { name: 'Teriyaki Chicken', ingredients: ['chicken', 'soy sauce', 'sugar', 'garlic'], description: 'Sweet and savory glazed chicken.' },
        { name: 'Miso Soup', ingredients: ['miso paste', 'tofu', 'seaweed', 'broth'], description: 'Traditional Japanese soup.' }
    ],
    American: [
        { name: 'Burger', ingredients: ['bun', 'beef', 'cheese', 'lettuce', 'tomatoes'], description: 'Classic American burger.' },
        { name: 'Mac and Cheese', ingredients: ['pasta', 'cheese', 'milk', 'butter'], description: 'Creamy cheesy pasta.' },
        { name: 'BBQ Ribs', ingredients: ['ribs', 'bbq sauce', 'spices'], description: 'Tender ribs with smoky BBQ sauce.' }
    ],
    Thai: [
        { name: 'Pad Thai', ingredients: ['noodles', 'shrimp', 'egg', 'peanuts', 'lime'], description: 'Famous Thai stir-fried noodles.' },
        { name: 'Green Curry', ingredients: ['curry paste', 'coconut milk', 'chicken', 'vegetables'], description: 'Spicy and creamy Thai curry.' },
        { name: 'Tom Yum Soup', ingredients: ['shrimp', 'lemongrass', 'chili', 'lime', 'mushrooms'], description: 'Hot and sour Thai soup.' }
    ],
    French: [
        { name: 'Croissant', ingredients: ['flour', 'butter', 'yeast', 'sugar'], description: 'Buttery and flaky pastry.' },
        { name: 'Ratatouille', ingredients: ['eggplant', 'zucchini', 'tomatoes', 'peppers', 'onion'], description: 'Provençal vegetable stew.' },
        { name: 'Quiche', ingredients: ['eggs', 'cream', 'cheese', 'bacon', 'pastry'], description: 'Savory French tart.' }
    ]
};

// Database functions using localStorage
function getUsers() {
    const users = localStorage.getItem('foodieFinderUsers');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('foodieFinderUsers', JSON.stringify(users));
}

function getCurrentUser() {
    const user = localStorage.getItem('foodieFinderCurrentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('foodieFinderCurrentUser', JSON.stringify(user));
    currentUser = user;
}

function clearCurrentUser() {
    localStorage.removeItem('foodieFinderCurrentUser');
    currentUser = null;
}

// Check if user is already logged in
function checkLoginStatus() {
    const user = getCurrentUser();
    if (user) {
        currentUser = user;
        showCuisinesPage();
    }
}

// Initialize
checkLoginStatus();

// Open modal when header is clicked
headerBtn.addEventListener('click', function() {
    modal.style.display = 'flex';
});

// Close modal
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
    loginError.textContent = '';
    signupError.textContent = '';
});

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        loginError.textContent = '';
        signupError.textContent = '';
    }
});

// Switch forms
showSignup.addEventListener('click', function() {
    loginForm.style.display = 'none';
    signupForm.style.display = 'block';
    loginError.textContent = '';
    signupError.textContent = '';
});

showLogin.addEventListener('click', function() {
    signupForm.style.display = 'none';
    loginForm.style.display = 'block';
    loginError.textContent = '';
    signupError.textContent = '';
});

// Signup button
signupBtn.addEventListener('click', function() {
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;

    signupError.textContent = '';

    if (!username || !email || !password) {
        signupError.textContent = 'Please fill in all fields';
        return;
    }

    const users = getUsers();
    
    // Check if user already exists
    const userExists = users.find(u => u.email === email || u.username === username);
    if (userExists) {
        signupError.textContent = 'Username or email already exists';
        return;
    }

    // Create new user
    const newUser = {
        username: username,
        email: email,
        password: password
    };

    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);

    modal.style.display = 'none';
    showCuisinesPage();
});

// Login button
loginBtn.addEventListener('click', function() {
    const usernameOrEmail = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    loginError.textContent = '';

    if (!usernameOrEmail || !password) {
        loginError.textContent = 'Please fill in all fields';
        return;
    }

    const users = getUsers();
    const user = users.find(u => 
        (u.username === usernameOrEmail || u.email === usernameOrEmail) && 
        u.password === password
    );

    if (!user) {
        loginError.textContent = 'Invalid username/email or password';
        return;
    }

    setCurrentUser(user);
    modal.style.display = 'none';
    showCuisinesPage();
});

// Show cuisines page with welcome message
function showCuisinesPage() {
    loginPage.style.display = 'none';
    cuisinesPage.style.display = 'block';
    welcomeMessage.textContent = `Hi ${currentUser.username}! Choose Your Cuisine`;
}

// Logout button
logoutBtn.addEventListener('click', function() {
    clearCurrentUser();
    cuisinesPage.style.display = 'none';
    ingredientsPage.style.display = 'none';
    loginPage.style.display = 'flex';
    welcomeMessage.textContent = 'Choose Your Cuisine';
});

// Cuisine card click
cuisineCards.forEach(card => {
    card.addEventListener('click', function() {
        selectedCuisine = this.getAttribute('data-cuisine');
        cuisineTitle.textContent = selectedCuisine + ' Cuisine';
        cuisinesPage.style.display = 'none';
        ingredientsPage.style.display = 'block';
        ingredientsInput.value = '';
        recipesResults.classList.add('hidden');
        recipesResults.innerHTML = '';
    });
});

// Back button
backBtn.addEventListener('click', function() {
    ingredientsPage.style.display = 'none';
    cuisinesPage.style.display = 'block';
});

// Find recipes
findRecipesBtn.addEventListener('click', function() {
    const ingredients = ingredientsInput.value.toLowerCase().split(',').map(i => i.trim());
    
    if (ingredients.length === 0 || ingredients[0] === '') {
        alert('Please enter some ingredients!');
        return;
    }

    const matchedRecipes = recipes[selectedCuisine].filter(recipe => {
        return recipe.ingredients.some(ing => 
            ingredients.some(userIng => ing.includes(userIng) || userIng.includes(ing))
        );
    });

    recipesResults.innerHTML = '';
    
    if (matchedRecipes.length > 0) {
        matchedRecipes.forEach(recipe => {
            const recipeDiv = document.createElement('div');
            recipeDiv.className = 'recipe-item';
            recipeDiv.innerHTML = `
                <h4>${recipe.name}</h4>
                <p><strong>Ingredients needed:</strong> ${recipe.ingredients.join(', ')}</p>
                <p>${recipe.description}</p>
            `;
            recipesResults.appendChild(recipeDiv);
        });
    } else {
        recipesResults.innerHTML = '<div class="recipe-item"><p>No recipes found with those ingredients. Try different ingredients!</p></div>';
    }

    recipesResults.classList.remove('hidden');
});