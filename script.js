// 1. NAVIGATION & GLOBAL SETTINGS (Runs on ALL pages)
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const icon = darkModeToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-sun');
                icon.classList.toggle('fa-moon');
            }
        });
    }
});

// 2. AUTHENTICATION (Only runs on auth.html)
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');

    // Only run if we are on the Auth page
    if (loginForm && signupForm) {
        const handleAuthSubmit = (e) => {
            e.preventDefault();
            alert("Welcome to the Grand Hotel Kitchen!");
            window.location.href = "index.html";
        };

        loginForm.addEventListener('submit', handleAuthSubmit);
        signupForm.addEventListener('submit', handleAuthSubmit);

        signupBtn.addEventListener('click', () => {
            loginForm.classList.add('hidden');
            signupForm.classList.remove('hidden');
            signupBtn.classList.add('active');
            loginBtn.classList.remove('active');
        });

        loginBtn.addEventListener('click', () => {
            signupForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
            loginBtn.classList.add('active');
            signupBtn.classList.remove('active');
        });
    }
});

// 3. CONTACT PAGE (Only runs on contact.html)
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('hotel-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            alert(`Thank you, ${formData.get('name') || "Guest"}. Your request has been logged.`);
            contactForm.reset();
        });
    }
});

// 4. RECIPE DETAILS (Only runs on recipe-detail.html)
document.addEventListener("DOMContentLoaded", async () => {
    const recipeTitle = document.getElementById('recipe-title');
    const recipeImg = document.getElementById('recipe-image'); // Get this once

    // Exit if we aren't on the details page
    if (!recipeTitle || !recipeImg) return;

    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('id');

    if (!recipeId) {
        recipeTitle.textContent = "Recipe Not Found";
        return;
    }

    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error("Data file not found");

        const recipes = await response.json();
        const recipe = recipes[recipeId];

        if (recipe) {
            const imgElement = document.getElementById('recipe-image');
            
            // This tells the browser to start loading the new image immediately
            imgElement.src = recipe.image; 

            // This handles the error if the link ever dies in the future
            imgElement.onerror = function() {
                this.src = "https://via.placeholder.com/800x400?text=Image+Unavailable";
            };

            document.getElementById('recipe-title').textContent = recipe.title;
        }

        if (recipe) {
            // Fill Main Content
            recipeTitle.textContent = recipe.title;
            document.getElementById('recipe-time').textContent = recipe.time;
            document.getElementById('recipe-serves').textContent = recipe.serves;

            // Set Image and Error Handling together
            recipeImg.src = recipe.image;
            recipeImg.onerror = function() {
                // Tries your local asset first, then a placeholder if that's missing too
                this.src = 'assets/default-recipe.jpg'; 
                this.onerror = () => this.src = 'https://via.placeholder.com/800x400?text=Grand+Hotel+Kitchen';
                this.alt = "Image not available";
            };
            
            // Fill Ingredients
            const ingList = document.getElementById('ingredients-list');
            ingList.innerHTML = recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');

            // Fill Steps
            const stepList = document.getElementById('instructions-list');
            stepList.innerHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');
            
            console.log(`Success: Loaded ${recipeId}`);
        } else {
            recipeTitle.textContent = "Recipe Not in Database";
        }
    } catch (error) {
        console.error("Fetch Error:", error);
        recipeTitle.textContent = "Error Loading Recipe";
    }
});

// 5. Search Functionality: Scroll to specific dish on the same page
function redirectToDish() {
    const input = document.getElementById('recipeSearch');
    const searchValue = input.value.toLowerCase().trim();
    
    if (!searchValue) return;

    // 1. Try to find by exact ID (e.g., "vanilla-shake")
    const dishId = searchValue.replace(/\s+/g, '-');
    let target = document.getElementById(dishId);

    // 2. Fallback: If no ID matches, search through the H3 titles
    if (!target) {
        const titles = document.querySelectorAll('.card h3');
        for (let title of titles) {
            if (title.innerText.toLowerCase().includes(searchValue)) {
                target = title.closest('.card');
                break;
            }
        }
    }

    // 3. Action: Scroll and Highlight
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Adding a temporary highlight effect
        target.style.outline = "4px solid #ff6b6b";
        target.style.transition = "outline 0.3s";
        setTimeout(() => {
            target.style.outline = "none";
        }, 3000);
    } else {
        alert("Dish not found in our signature collection!");
    }
}

// 6. Save Favorites
function toggleFavorite(button) {
    button.classList.toggle('active');
    
    if (button.classList.contains('active')) {
        console.log("Saved to favorites!");
        // In a real app, you would save the recipe ID to localStorage here
    }
}

// 7. Review and Rating
// Function for Star Rating
function rateRecipe(stars) {
    const status = document.getElementById('ratingStatus');
    status.innerText = `You rated this ${stars} stars. Thank you!`;
    status.style.color = "#d4af37";
}

// Function to Add Comment
function addComment(event) {
    event.preventDefault();

    const name = document.getElementById('userName').value;
    const commentText = document.getElementById('userComment').value;
    const commentList = document.getElementById('commentList');

    // Removes the "No comments yet" message if it exists
    if (commentList.querySelector('.no-comments')) {
        commentList.innerHTML = '';
    }

    // Create a new comment element
    const newComment = document.createElement('div');
    newComment.className = 'comment-item';
    newComment.innerHTML = `
        <strong>${name}</strong>
        <p>${commentText}</p>
    `;

    // Add to the list and reset form
    commentList.prepend(newComment);
    document.getElementById('commentForm').reset();
}