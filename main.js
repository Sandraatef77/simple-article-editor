let font = document.querySelector('#font');
font.addEventListener('change', function (e) {
    document.body.style.fontFamily = e.target.value;
});
let bold = document.querySelector('.bold');
bold.addEventListener('click', function () {
    document.body.classList.toggle('active');
});
let minus = document.querySelector('.minus');
let plus = document.querySelector('.plus');
let number = document.querySelector('.number');
let size = 16;
number.textContent = size;
plus.addEventListener('click', function () {
    if (size >= 16 && size < 24) {
        size += 1;
        number.textContent = size;
        document.body.style.fontSize = size + 'px';
    }
});
minus.addEventListener('click', function () {
    if (size > 16 && size <= 24) {
        size -= 1;
        number.textContent = size;
        document.body.style.fontSize = size + 'px';
    }
});
let invert = document.querySelector('.invert');
invert.addEventListener('click', function () {
    if (document.documentElement.dataset.theme === 'dark') {
        document.documentElement.dataset.theme = 'light';
    } else {
        document.documentElement.dataset.theme = 'dark';
    }
});
let meals = [
    {
        mealDish: 'pizza',
        type: 'lunch',
        price: 30,
        isvegetarian: true,
    },
    {
        mealDish: 'salad',
        type: 'breakfast',
        price: 10,
        isvegetarian: true,
    },
    {
        mealDish: 'sandwich chicken',
        type: 'dinner',
        price: 25,
        isvegetarian: false,
    },
    {
        mealDish: 'chicken bowl',
        type: 'dinner',
        price: 30,
        isvegetarian: false,
    },
    {
        mealDish: 'potato bowl',
        type: 'breakfast',
        price: 5,
        isvegetarian: true,
    },
];

let mealsDishes = document.querySelector('.meals-dishes');
function renderMeals(meals) {
    mealsDishes.replaceChildren();

    if (meals.length === 0) {
        let message = document.createElement('p');
        message.textContent = 'no dishes matches';
        mealsDishes.appendChild(message);
        return;
    }

    meals.forEach((meal) => {
        let mealWrapper = document.createElement('div');
        mealWrapper.className = 'meal-wrapper flex-column';
        let mealName = document.createElement('h3');
        mealName.className = 'meal-name';
        mealName.textContent = `${meal.mealDish}`;
        let type = document.createElement('p');
        type.className = 'type small';
        type.textContent = `${meal.type}`;
        let price = document.createElement('p');
        price.className = 'price';
        price.textContent = `${meal.price} $`;
        mealsDishes.appendChild(mealWrapper);
        mealWrapper.appendChild(mealName);
        mealWrapper.appendChild(type);
        mealWrapper.appendChild(price);
    });
}
let category = document.querySelector('#category');

// renderMeals(meals);
let vegetarian = document.querySelector('#vegetarian');

let priceRange = document.querySelector('#price-range');
function applyFilter() {
    let selectedType = category.value;
    let isveg = vegetarian.checked;
    let maxPrice = Number(priceRange.value);
    let totalFilter = meals.filter(function (meal) {
        let matchType = selectedType === 'all' || meal.type === selectedType;
        let matchVeg = !isveg || meal.isvegetarian;
        let matchPrice = meal.price <= maxPrice;
        return matchType && matchVeg && matchPrice;
    });
    renderMeals(totalFilter);
}
category.addEventListener('change', applyFilter);
vegetarian.addEventListener('change', applyFilter);
priceRange.addEventListener('input', applyFilter);
applyFilter();
