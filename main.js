// AB’s Social Digital Menu Data & Interaction Logic

const menuData = [
  {
    id: "appetizers",
    name: "Appetizers",
    icon: "fa-solid fa-bowl-food",
    image: "/assets/drink-clay.png", // Fallback cover
    cover: "/assets/drink-clay.png",
    items: [
      {
        name: "ARANCINI VEG",
        desc: "Golden crispy risotto bites filled with a delicious veggie and cheese blend.",
        price: 179,
        image: "/assets/pizza-clay.png"
      },
      {
        name: "CHICKEN STRIPS (12 PCS)",
        desc: "Crispy, juicy chicken strips seasoned to perfection.",
        price: 279,
        image: "/assets/burger-clay.png"
      },
      {
        name: "CHICKEN CHEESE STRIPS (12 PCS)",
        desc: "Crispy chicken strips stuffed with rich, gooey cheese.",
        price: 299,
        image: "/assets/burger-clay.png"
      }
    ]
  },
  {
    id: "pastas",
    name: "Pastas",
    icon: "fa-solid fa-plate-wheat",
    image: "/assets/pizza-clay.png",
    cover: "/assets/pizza-clay.png",
    items: [
      {
        name: "PENNE ARRABBIATA",
        desc: "Penne tossed in a spicy, garlicky tomato sauce with a bold Italian kick.",
        price: 349,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Style",
          choices: [
            { name: "Vegetarian", price: 349 },
            { name: "With Chicken", price: 399 }
          ]
        }
      },
      {
        name: "PENNE ALFREDO",
        desc: "Creamy Alfredo sauce coating tender penne, rich, smooth, and comforting.",
        price: 279,
        image: "/assets/pizza-clay.png"
      },
      {
        name: "SPAGHETTI AGLIO OLIO",
        desc: "Spaghetti tossed with garlic, olive oil, chilli, and fresh herbs.",
        price: 299,
        image: "/assets/pizza-clay.png"
      }
    ]
  },
  {
    id: "fries",
    name: "Fries",
    icon: "fa-solid fa-border-all",
    image: "/assets/burger-clay.png",
    cover: "/assets/burger-clay.png",
    items: [
      {
        name: "CLASSIC FRIES",
        desc: "Golden, crispy fries seasoned to simple perfection.",
        price: 149,
        image: "/assets/burger-clay.png"
      },
      {
        name: "PERI PERI FRIES",
        desc: "Crispy fries tossed in a bold, spicy peri peri seasoning.",
        price: 169,
        image: "/assets/burger-clay.png"
      },
      {
        name: "CHICKEN CHEESE FRIES",
        desc: "Crispy fries topped with savoury chicken and melted cheese.",
        price: 279,
        image: "/assets/burger-clay.png"
      }
    ]
  },
  {
    id: "wraps",
    name: "Wraps",
    icon: "fa-solid fa-scroll",
    image: "/assets/burger-clay.png",
    cover: "/assets/burger-clay.png",
    items: [
      {
        name: "CRISPY VEG WRAP",
        desc: "Crispy vegetables, fresh greens, and creamy sauce wrapped in a soft tortilla.",
        price: 179,
        image: "/assets/burger-clay.png"
      },
      {
        name: "CLASSIC CHICKEN WRAP",
        desc: "Juicy chicken, fresh veggies, and creamy dressing wrapped to perfection.",
        price: 279,
        image: "/assets/burger-clay.png"
      },
      {
        name: "TANDOORI CHICKEN WRAP",
        desc: "Smoky tandoori chicken, fresh veggies, and creamy sauce in a soft wrap.",
        price: 299,
        image: "/assets/burger-clay.png"
      }
    ]
  },
  {
    id: "pizza",
    name: "Pizza",
    icon: "fa-solid fa-pizza-slice",
    image: "/assets/pizza-clay.png",
    cover: "/assets/pizza-clay.png",
    items: [
      {
        name: "QUEEN MARGHERITA",
        desc: "Classic tomato, mozzarella, basil and olive oil.",
        price: 319,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 319 },
            { name: "14 Inches", price: 579 }
          ]
        }
      },
      {
        name: "PUMPKIN HARVEST",
        desc: "Creamy pumpkin, mozzarella, herbs and seasonal goodness.",
        price: 329,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 329 },
            { name: "14 Inches", price: 589 }
          ]
        }
      },
      {
        name: "VODKA PICANTE",
        desc: "Spicy tomato vodka sauce, creamy cheese, and a fiery kick.",
        price: 349,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 349 },
            { name: "14 Inches", price: 629 }
          ]
        }
      },
      {
        name: "TRUFFLE BIANCA",
        desc: "Creamy white sauce, mozzarella, and aromatic truffle.",
        price: 359,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 359 },
            { name: "14 Inches", price: 659 }
          ]
        }
      },
      {
        name: "KORMA CHICKEN",
        desc: "Tender spiced chicken, creamy korma sauce, and melted cheese.",
        price: 359,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 359 },
            { name: "14 Inches", price: 659 }
          ]
        }
      },
      {
        name: "BUTTER CHICKEN",
        desc: "Rich, creamy butter chicken sauce with tender chicken and cheese.",
        price: 359,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 359 },
            { name: "14 Inches", price: 659 }
          ]
        }
      },
      {
        name: "MASERIA FARMHOUSE",
        desc: "A rustic garden-inspired pizza loaded with fresh vegetables, herbs, and cheese.",
        price: 359,
        image: "/assets/pizza-clay.png",
        options: {
          type: "Size",
          choices: [
            { name: "10 Inches", price: 359 },
            { name: "14 Inches", price: 659 }
          ]
        }
      }
    ]
  },
  {
    id: "sandwiches",
    name: "Sandwiches",
    icon: "fa-solid fa-bread-slice",
    image: "/assets/burger-clay.png",
    cover: "/assets/burger-clay.png",
    items: [
      {
        name: "EGG MAYO SANDWICH",
        desc: "Creamy egg mayo filling layered between soft, toasted bread.",
        price: 199,
        image: "/assets/burger-clay.png"
      },
      {
        name: "GRILLED CHICKEN SANDWICH",
        desc: "Juicy grilled chicken with fresh veggies and a deliciously toasted finish.",
        price: 259,
        image: "/assets/burger-clay.png"
      },
      {
        name: "CHEESE AND CORN SANDWICH",
        desc: "Sweet corn and melty cheese packed into a crisp, golden sandwich.",
        price: 159,
        image: "/assets/burger-clay.png"
      }
    ]
  },
  {
    id: "pancuzzo",
    name: "Pancuzzo",
    icon: "fa-solid fa-sandwich",
    icon: "fa-solid fa-cookie",
    image: "/assets/pizza-clay.png",
    cover: "/assets/pizza-clay.png",
    items: [
      {
        name: "PANCUZZO PUMPKIN HARVEST",
        desc: "Creamy pumpkin, mozzarella, herbs and seasonal goodness inside toasted freshly baked bread.",
        price: 299,
        image: "/assets/pizza-clay.png"
      },
      {
        name: "PANCUZZO TRUFFLE BIANCA",
        desc: "Creamy white sauce, mozzarella, and aromatic truffle in warm artisan bread.",
        price: 299,
        image: "/assets/pizza-clay.png"
      },
      {
        name: "PANCUZZO KORMA CHICKEN",
        desc: "Tender spiced chicken, creamy korma sauce, and melted cheese in a baked bread pocket.",
        price: 319,
        image: "/assets/pizza-clay.png"
      },
      {
        name: "PANCUZZO BUTTER CHICKEN",
        desc: "Rich, creamy butter chicken sauce with tender chicken and cheese in toasted artisan bread.",
        price: 319,
        image: "/assets/pizza-clay.png"
      }
    ]
  },
  {
    id: "wings",
    name: "Wings",
    icon: "fa-solid fa-drumstick-bite",
    image: "/assets/burger-clay.png",
    cover: "/assets/burger-clay.png",
    items: [
      {
        name: "HONEY GARLIC WINGS",
        desc: "Crispy chicken wings glazed in a sweet, sticky honey garlic sauce.",
        price: 259,
        image: "/assets/burger-clay.png",
        options: {
          type: "Portion",
          choices: [
            { name: "6 Pieces", price: 259 },
            { name: "10 Pieces", price: 389 },
            { name: "20 Pieces", price: 749 }
          ]
        }
      },
      {
        name: "BUFFALO WINGS",
        desc: "Crispy wings tossed in a tangy, spicy Buffalo sauce.",
        price: 259,
        image: "/assets/burger-clay.png",
        options: {
          type: "Portion",
          choices: [
            { name: "6 Pieces", price: 259 },
            { name: "10 Pieces", price: 389 },
            { name: "20 Pieces", price: 749 }
          ]
        }
      },
      {
        name: "BBQ WINGS",
        desc: "Juicy chicken wings coated in a smoky, sweet and savoury Barbeque glaze.",
        price: 259,
        image: "/assets/burger-clay.png",
        options: {
          type: "Portion",
          choices: [
            { name: "6 Pieces", price: 259 },
            { name: "10 Pieces", price: 389 },
            { name: "20 Pieces", price: 749 }
          ]
        }
      }
    ]
  },
  {
    id: "slider-burgers",
    name: "Slider Burgers",
    icon: "fa-solid fa-hamburger",
    image: "/assets/burger-clay.png",
    cover: "/assets/burger-clay.png",
    items: [
      {
        name: "VEG SLIDER BURGERS",
        desc: "Two crunchy veg sliders with a crispy golden patty, fresh toppings & creamy sauce, served with crispy fries.",
        price: 299,
        image: "/assets/burger-clay.png"
      },
      {
        name: "NON VEG SLIDER BURGERS",
        desc: "Crispy chicken sliders coated in tangy, spicy buffalo sauce, finished with a creamy touch and served with golden fries.",
        price: 349,
        image: "/assets/burger-clay.png"
      }
    ]
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: "fa-solid fa-ice-cream",
    image: "/assets/dessert-clay.png",
    cover: "/assets/dessert-clay.png",
    items: [
      {
        name: "TRES LECHES",
        desc: "Soft, milky cake soaked in sweet cream.",
        price: 199,
        image: "/assets/dessert-clay.png"
      },
      {
        name: "OREO CRUNCHY WAFFLE",
        desc: "Crispy waffle loaded with Oreo crunch.",
        price: 249,
        image: "/assets/dessert-clay.png"
      },
      {
        name: "RED VELVET WAFFLE",
        desc: "Velvety red waffle with creamy sweetness.",
        price: 249,
        image: "/assets/dessert-clay.png"
      }
    ]
  },
  {
    id: "hot-stuff",
    name: "Hot Stuff",
    icon: "fa-solid fa-mug-hot",
    image: "/assets/coffee-clay.png",
    cover: "/assets/coffee-clay.png",
    items: [
      {
        name: "CAFFÈ AMERICANO",
        desc: "Bold espresso diluted with hot water.",
        price: 109,
        image: "/assets/coffee-clay.png"
      },
      {
        name: "CAPPUCCINO",
        desc: "Espresso, steamed milk, topped with foam.",
        price: 129,
        image: "/assets/coffee-clay.png"
      },
      {
        name: "CAFÉ MOCHA",
        desc: "Espresso, chocolate & creamy steamed milk.",
        price: 149,
        image: "/assets/coffee-clay.png"
      },
      {
        name: "AFFOGATO",
        desc: "Vanilla ice cream topped with espresso.",
        price: 129,
        image: "/assets/coffee-clay.png"
      },
      {
        name: "HOT CHOCOLATE",
        desc: "Rich chocolate blended with warm milk.",
        price: 99,
        image: "/assets/coffee-clay.png"
      }
    ]
  },
  {
    id: "coolers",
    name: "Coolers",
    icon: "fa-solid fa-glass-water",
    image: "/assets/drink-clay.png",
    cover: "/assets/drink-clay.png",
    items: [
      {
        name: "CRANBERRY LEMONADE",
        desc: "Lemonade with refreshing cranberry notes.",
        price: 229,
        image: "/assets/drink-clay.png"
      },
      {
        name: "MARGARITA",
        desc: "Zesty lime with a refreshing citrus kick.",
        price: 229,
        image: "/assets/drink-clay.png"
      },
      {
        name: "SEX ON THE BEACH",
        desc: "Fruity blend of orange, cranberry and peach.",
        price: 229,
        image: "/assets/drink-clay.png"
      },
      {
        name: "PINA COLADA",
        desc: "Coconut blended with sweet pineapple.",
        price: 229,
        image: "/assets/drink-clay.png"
      },
      {
        name: "CHILLY GUAVA",
        desc: "Sweet guava with a spicy chilli kick.",
        price: 199,
        image: "/assets/drink-clay.png"
      },
      {
        name: "MOJITO",
        desc: "Refreshing mint, lime and fizzy soda.",
        price: 199,
        image: "/assets/drink-clay.png"
      },
      {
        name: "LEMON ICE TEA",
        desc: "Chilled iced tea with zesty lemon.",
        price: 199,
        image: "/assets/drink-clay.png"
      },
      {
        name: "FRESH LIME SODA",
        desc: "Fresh lime blended with fizzy soda.",
        price: 149,
        image: "/assets/drink-clay.png"
      }
    ]
  },
  {
    id: "frosted-favourites",
    name: "Shakes & Frosted Favourites",
    icon: "fa-solid fa-whiskey-glass",
    image: "/assets/drink-clay.png",
    cover: "/assets/drink-clay.png",
    items: [
      {
        name: "COLD COFFEE",
        desc: "Our signature smooth chilled coffee brew with premium flavor selections.",
        price: 199,
        image: "/assets/drink-clay.png",
        options: {
          type: "Flavor Add-on",
          choices: [
            { name: "Classic", price: 199 },
            { name: "Caramel (+₹10)", price: 209 },
            { name: "Chocolate (+₹20)", price: 219 },
            { name: "Hazelnut (+₹30)", price: 229 }
          ]
        }
      },
      {
        name: "CHOCOLATE SHAKE",
        desc: "Chocolate doing what chocolate does best.",
        price: 179,
        image: "/assets/drink-clay.png"
      },
      {
        name: "STRAWBERRY SHAKE",
        desc: "Strawberries showing off in creamy form.",
        price: 249,
        image: "/assets/drink-clay.png"
      },
      {
        name: "BUTTERSCOTCH SHAKE",
        desc: "Sweet, buttery, and slightly too tempting.",
        price: 199,
        image: "/assets/drink-clay.png"
      },
      {
        name: "OREO SHAKE",
        desc: "Oreos jumped into a creamy milkshake.",
        price: 249,
        image: "/assets/drink-clay.png"
      }
    ]
  }
];

// Active element cache
let currentItem = null;

// Initialize components when DOM loads
document.addEventListener("DOMContentLoaded", () => {
  renderCategoryNavigation();
  renderMenuSections();
  setupEventListeners();
  setupScrollSpy();
  setup3DTilt();
  initCategoriesPanel();
});

// 1. Render Category Navigation
function renderCategoryNavigation() {
  const scrollArea = document.getElementById("category-scroll-container");
  if (!scrollArea) return;
  
  const navHtml = menuData.map((cat, index) => `
    <button 
      class="category-tab ${index === 0 ? 'active' : ''}" 
      data-target="${cat.id}"
      aria-controls="${cat.id}"
      aria-selected="${index === 0 ? 'true' : 'false'}"
      role="tab"
    >
      <span class="tab-icon"><i class="${cat.icon}"></i></span>
      <span class="tab-text">${cat.name}</span>
    </button>
  `).join('');
  
  scrollArea.innerHTML = navHtml;
}

// 2. Render Menu Sections & Grid items
function renderMenuSections() {
  const container = document.getElementById("menu-sections-container");
  if (!container) return;
  
  const sectionsHtml = menuData.map(cat => `
    <section class="category-section" id="${cat.id}" aria-labelledby="title-${cat.id}">
      <div class="category-header">
        <div class="category-icon-bg">
          <i class="${cat.icon}"></i>
        </div>
        <h2 class="category-title-text" id="title-${cat.id}">${cat.name}</h2>
      </div>
      
      <div class="menu-grid">
        ${cat.items.map((item, idx) => {
          // Format basic price or price range
          let priceDisplay = `₹${item.price}`;
          if (item.options && item.options.choices) {
            const minP = Math.min(...item.options.choices.map(c => c.price));
            const maxP = Math.max(...item.options.choices.map(c => c.price));
            priceDisplay = `₹${minP} – ₹${maxP}`;
          }
          
          return `
            <article 
              class="menu-card" 
              data-cat-id="${cat.id}" 
              data-item-index="${idx}"
              tabindex="0"
              role="button"
              aria-label="View customization details for ${item.name}"
            >
              <div class="menu-card-visual">
                <img src="${item.image}" alt="${item.name} clay visual" class="menu-card-image" loading="lazy">
              </div>
              <h3 class="menu-card-title">${item.name}</h3>
              <p class="menu-card-desc">${item.desc}</p>
              <div class="menu-card-footer">
                <span class="price-tag">${priceDisplay}</span>
                <button class="btn-select" aria-label="Select variants for ${item.name}"><i class="fa-solid fa-plus"></i></button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `).join('');
  
  container.innerHTML = sectionsHtml;
}

// 3. Category scroll navigation & click handlers
function setupEventListeners() {
  // Category tabs click
  const scrollArea = document.getElementById("category-scroll-container");
  if (scrollArea) {
    scrollArea.addEventListener("click", (e) => {
      const tab = e.target.closest(".category-tab");
      if (!tab) return;
      
      const targetId = tab.dataset.target;
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        // Find height of sticky nav
        const offset = 100;
        const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: "smooth"
        });
        
        // Update active class immediately (optional, scroll spy will also trigger it)
        updateActiveTab(tab);
      }
    });
  }

  // Left/Right Nav Scroll Arrows
  const leftArrow = document.getElementById("nav-scroll-left");
  const rightArrow = document.getElementById("nav-scroll-right");
  if (leftArrow && rightArrow && scrollArea) {
    leftArrow.addEventListener("click", () => {
      scrollArea.scrollBy({ left: -200, behavior: "smooth" });
    });
    rightArrow.addEventListener("click", () => {
      scrollArea.scrollBy({ left: 200, behavior: "smooth" });
    });
  }

  // Menu cards click / keyboard enter
  const container = document.getElementById("menu-sections-container");
  if (container) {
    const handleCardTrigger = (card) => {
      const catId = card.dataset.catId;
      const itemIndex = parseInt(card.dataset.itemIndex);
      const cat = menuData.find(c => c.id === catId);
      const item = cat.items[itemIndex];
      openCustomizer(item);
    };

    container.addEventListener("click", (e) => {
      const card = e.target.closest(".menu-card");
      if (card) handleCardTrigger(card);
    });

    container.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".menu-card");
        if (card) {
          e.preventDefault();
          handleCardTrigger(card);
        }
      }
    });
  }

  // Modal / Drawer close triggers
  const closeBtn = document.getElementById("close-drawer");
  const overlay = document.getElementById("custom-drawer-overlay");
  const footerDoneBtn = document.getElementById("btn-close-customizer");

  const closeMenuDrawer = () => {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // restore scrolling
  };

  if (closeBtn) closeBtn.addEventListener("click", closeMenuDrawer);
  if (footerDoneBtn) footerDoneBtn.addEventListener("click", closeMenuDrawer);
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeMenuDrawer();
    });
  }
}

// 4. Update Category Active Class & Center tab on Scroll
function updateActiveTab(activeTab) {
  const tabs = document.querySelectorAll(".category-tab");
  tabs.forEach(tab => {
    tab.classList.remove("active");
    tab.setAttribute("aria-selected", "false");
  });
  
  activeTab.classList.add("active");
  activeTab.setAttribute("aria-selected", "true");
  
  // Center tab horizontally in category-nav bar
  const container = document.getElementById("category-scroll-container");
  if (container) {
    const containerWidth = container.offsetWidth;
    const tabOffsetLeft = activeTab.offsetLeft;
    const tabWidth = activeTab.offsetWidth;
    container.scrollTo({
      left: tabOffsetLeft - (containerWidth / 2) + (tabWidth / 2),
      behavior: "smooth"
    });
  }

  // Sync quick categories panel active item
  const targetId = activeTab.dataset.target;
  const panelItems = document.querySelectorAll(".categories-panel-item");
  panelItems.forEach(item => {
    if (item.dataset.target === targetId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

// 5. ScrollSpy using IntersectionObserver
function setupScrollSpy() {
  const sections = document.querySelectorAll(".category-section");
  const tabs = document.querySelectorAll(".category-tab");
  
  if (sections.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: "-120px 0px -60% 0px", // Trigger when top of category passes nav bar
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const matchingTab = document.querySelector(`.category-tab[data-target="${id}"]`);
        if (matchingTab) {
          updateActiveTab(matchingTab);
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// 6. Open / Configure Drawer Modal
function openCustomizer(item) {
  currentItem = item;
  
  const overlay = document.getElementById("custom-drawer-overlay");
  const drawerImg = document.getElementById("drawer-item-img");
  const drawerName = document.getElementById("drawer-item-name");
  const drawerDesc = document.getElementById("drawer-item-desc");
  const optionsArea = document.getElementById("customizer-options-area");
  const totalPriceVal = document.getElementById("drawer-total-price");

  if (!overlay || !drawerImg || !drawerName || !drawerDesc || !optionsArea) return;

  // Set header
  drawerImg.src = item.image;
  drawerImg.alt = `${item.name} detailed visual`;
  drawerName.innerText = item.name;
  drawerDesc.innerText = item.desc;

  // Render options area
  if (item.options) {
    const opt = item.options;
    optionsArea.innerHTML = `
      <h4 class="option-group-title">Select ${opt.type}</h4>
      <div class="options-flex" role="radiogroup" aria-label="${opt.type}">
        ${opt.choices.map((choice, index) => `
          <div class="option-row">
            <input 
              type="radio" 
              name="item-option" 
              value="${choice.price}" 
              id="opt-choice-${index}" 
              class="custom-choice-input" 
              ${index === 0 ? "checked" : ""}
            >
            <label for="opt-choice-${index}" class="custom-choice-label">
              <div class="choice-left">
                <span class="choice-radio-mock"></span>
                <span>${choice.name}</span>
              </div>
              <span class="choice-price">₹${choice.price}</span>
            </label>
          </div>
        `).join('')}
      </div>
    `;

    // Hook changes to update price
    const radios = optionsArea.querySelectorAll(".custom-choice-input");
    radios.forEach(radio => {
      radio.addEventListener("change", () => {
        totalPriceVal.innerText = `₹${radio.value}`;
      });
    });

    // Default select first item price
    totalPriceVal.innerText = `₹${radios[0].value}`;
  } else {
    // Single pricing layout
    optionsArea.innerHTML = `
      <div class="options-flex">
        <div class="custom-choice-label" style="cursor: default;">
          <div class="choice-left">
            <span class="choice-radio-mock" style="background-color: var(--secondary);">
              <span style="width: 8px; height: 8px; border-radius: 50%; background-color: white;"></span>
            </span>
            <span>Standard Serving</span>
          </div>
          <span class="choice-price">₹${item.price}</span>
        </div>
      </div>
    `;
    totalPriceVal.innerText = `₹${item.price}`;
  }

  // Open overlay
  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // lock background scrolling

  // Focus modal container for screen reader support
  const doneBtn = document.getElementById("btn-close-customizer");
  if (doneBtn) doneBtn.focus();
}

// 7. Desktop 3D Card Hover Tilt Interaction
function setup3DTilt() {
  // Check if user prefers reduced motion or is on a touch device
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isTouchDevice || prefersReducedMotion) {
    return; // Don't run fancy coordinates calculations for tilt on touch / low spec
  }

  document.body.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".menu-card");
    if (!card) return;

    const cardRect = card.getBoundingClientRect();
    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;

    // Pointer offset from card center
    const x = e.clientX - cardRect.left - (cardWidth / 2);
    const y = e.clientY - cardRect.top - (cardHeight / 2);

    // Normalize coordinates (values from -0.5 to 0.5)
    const normX = x / cardWidth;
    const normY = y / cardHeight;

    // Set Max rotation values (degrees)
    const maxRotX = 8;
    const maxRotY = 8;

    const rotX = -normY * maxRotX;
    const rotY = normX * maxRotY;

    // Apply translate and rotate transform to raise card perspective
    card.style.transform = `perspective(800px) rotate3d(1, 0, 0, ${rotX}deg) rotate3d(0, 1, 0, ${rotY}deg) translateY(-8px) scale(1.02)`;
    card.style.transition = "transform 0.1s ease, box-shadow 0.1s ease";
  });

  // Reset card rotation when mouse leaves
  document.body.addEventListener("mouseout", (e) => {
    const card = e.target.closest(".menu-card");
    if (!card) return;
    
    // Check if pointer actually left the card container boundary
    const relatedTarget = e.relatedTarget;
    if (relatedTarget && card.contains(relatedTarget)) return;

    card.style.transform = "";
    card.style.transition = "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.15), box-shadow 0.4s ease";
  });
}

// 8. Initialize Categories Quick Panel
function initCategoriesPanel() {
  const panelBtn = document.getElementById("floating-menu-btn");
  const panelOverlay = document.getElementById("categories-panel-overlay");
  const panelCloseBtn = document.getElementById("close-categories-panel");
  const panelList = document.getElementById("categories-panel-list");

  if (!panelBtn || !panelOverlay || !panelCloseBtn || !panelList) return;

  // Render quick navigation items
  panelList.innerHTML = menuData.map((cat, idx) => `
    <button 
      class="categories-panel-item ${idx === 0 ? 'active' : ''}" 
      data-target="${cat.id}"
      role="tab"
      aria-selected="${idx === 0 ? 'true' : 'false'}"
    >
      <i class="${cat.icon}"></i>
      <span>${cat.name}</span>
    </button>
  `).join('');

  // Toggle panel opening
  const openPanel = () => {
    panelOverlay.classList.add("active");
    panelOverlay.setAttribute("aria-hidden", "false");
    panelBtn.setAttribute("aria-expanded", "true");
  };

  const closePanel = () => {
    panelOverlay.classList.remove("active");
    panelOverlay.setAttribute("aria-hidden", "true");
    panelBtn.setAttribute("aria-expanded", "false");
  };

  panelBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (panelOverlay.classList.contains("active")) {
      closePanel();
    } else {
      openPanel();
    }
  });

  panelCloseBtn.addEventListener("click", closePanel);

  // Close when clicking outside of the panel box
  panelOverlay.addEventListener("click", (e) => {
    if (e.target === panelOverlay) {
      closePanel();
    }
  });

  // Clicking an item: scroll and close
  panelList.addEventListener("click", (e) => {
    const item = e.target.closest(".categories-panel-item");
    if (!item) return;

    const targetId = item.dataset.target;
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      const offset = 100;
      const targetPosition = targetSection.getBoundingClientRect().top + window.scrollY - offset;
      
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
      
      closePanel();
      
      // Update sticky nav tab too
      const matchingTab = document.querySelector(`.category-tab[data-target="${targetId}"]`);
      if (matchingTab) {
        updateActiveTab(matchingTab);
      }
    }
  });

  // Footer categories quick link listener
  const footerCategoriesLink = document.getElementById("footer-link-categories");
  if (footerCategoriesLink) {
    footerCategoriesLink.addEventListener("click", (e) => {
      e.preventDefault();
      openPanel();
      panelBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}
