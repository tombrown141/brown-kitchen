import React, { useState, useMemo, useEffect } from "react";
import { Shuffle, ExternalLink, RefreshCw, Lock, Unlock } from "lucide-react";

// ----------------------------------------------------------------------------
// DATA — extracted from 61 weeks of family meal plans
// ----------------------------------------------------------------------------

const familyDinners = [
  // PASTA & NOODLES
  { name: "Pasta ala Vodka", category: "Pasta", frequency: 7 },
  { name: "Penne ala Vodka", category: "Pasta", frequency: 4 },
  { name: "Spaghetti with Meatsauce", category: "Pasta", frequency: 6 },
  { name: "Spaghetti and Meatballs", category: "Pasta", frequency: 2 },
  { name: "Butternut Squash Ravioli", category: "Pasta", frequency: 2 },
  { name: "Tortellini with Salad", category: "Pasta", frequency: 3 },
  { name: "Stuffed Pasta Shells", category: "Pasta", frequency: 2 },
  { name: "Pasta e Ceci (Pasta & Chickpea Stew)", category: "Pasta", frequency: 3 },
  { name: "Pasta Fagiole with Broccoli", category: "Pasta", frequency: 2 },
  { name: "Cheesy Baked Pasta with Sausage and Ricotta", category: "Pasta", frequency: 1 },
  { name: "Cheesy Baked Orzo with Marinara", category: "Pasta", frequency: 1 },
  { name: "Pasta with Brown Butter Parmesan", category: "Pasta", frequency: 2 },
  { name: "Mushroom Miso Pasta", category: "Pasta", frequency: 1 },
  { name: "Mushroom Orecchiette Pasta", category: "Pasta", frequency: 1 },
  { name: "Mushroom Ragu Pasta", category: "Pasta", frequency: 1 },
  { name: "Bucatini with Spring Onions", category: "Pasta", frequency: 1 },
  { name: "Sausage Orzo", category: "Pasta", frequency: 1 },
  { name: "Pasta with Pork, Beans, Spinach", category: "Pasta", frequency: 3 },
  { name: "Shrimp Scampi with Orzo", category: "Pasta", frequency: 2 },
  { name: "Greek Meatballs with Orzo Salad", category: "Pasta", frequency: 1 },
  { name: "Gnocchi with Mushrooms and Broccoli", category: "Pasta", frequency: 3 },
  { name: "Gnocchi with Pesto and Mushrooms", category: "Pasta", frequency: 2 },
  { name: "Gnocchi with Sausage and Mushrooms", category: "Pasta", frequency: 2 },
  { name: "Gnocchi with Broccoli and Pesto", category: "Pasta", frequency: 2 },
  { name: "Gnocchi with Sausage and Broccoli", category: "Pasta", frequency: 2 },
  { name: "Cheesy Gnocchi with Corn and Pesto", category: "Pasta", frequency: 1 },
  { name: "Ravioli or Tortellini", category: "Pasta", frequency: 1 },

  // PIZZA
  { name: "Homemade Pizzas and Salad", category: "Pizza", frequency: 8 },
  { name: "Detroit-Style Pizza and Salad", category: "Pizza", frequency: 2 },
  { name: "Pepperoni Lover's French Bread Pizza", category: "Pizza", frequency: 1 },
  { name: "Pizza Pockets", category: "Pizza", frequency: 1 },

  // MEXICAN
  { name: "Taco Night", category: "Mexican", frequency: 9 },
  { name: "Beef Tacos", category: "Mexican", frequency: 2 },
  { name: "Fish Tacos", category: "Mexican", frequency: 4 },
  { name: "Barbacoa Tacos", category: "Mexican", frequency: 1 },
  { name: "Pulled Pork Tacos", category: "Mexican", frequency: 1 },
  { name: "Chicken & Cheese Enchiladas", category: "Mexican", frequency: 2 },
  { name: "Best Black Bean Soup with Quesadillas", category: "Mexican", frequency: 1 },
  { name: "Bean & Cheese Burritos", category: "Mexican", frequency: 1 },
  { name: "Huevos Rancheros for Dinner", category: "Mexican", frequency: 2 },
  { name: "Beef Picadillo with Beans and Rice", category: "Mexican", frequency: 1 },
  { name: "Carne Asada (Grilled)", category: "Mexican", frequency: 1 },
  { name: "Pulled Chicken Quesadillas", category: "Mexican", frequency: 1 },

  // BEEF
  { name: "Burgers and Fries", category: "Beef", frequency: 5 },
  { name: "Smashburgers with Potatoes", category: "Beef", frequency: 3 },
  { name: "Burgers and Sausages", category: "Beef", frequency: 1 },
  { name: "Grilled Steak and Rice", category: "Beef", frequency: 2 },
  { name: "Steak and Potatoes", category: "Beef", frequency: 2 },
  { name: "Skirt Steak with Salsa Verde", category: "Beef", frequency: 1 },
  { name: "Flank Steak and Potatoes", category: "Beef", frequency: 1 },
  { name: "NY Strip Steak with Chimichurri and Baked Potatoes", category: "Beef", frequency: 1 },
  { name: "Marinated Beef and Fries", category: "Beef", frequency: 1 },
  { name: "Old Fashioned Beef Stew", category: "Beef", frequency: 2 },
  { name: "Beef Chili", category: "Beef", frequency: 1 },
  { name: "Chili", category: "Beef", frequency: 4 },
  { name: "Brisket and Mashed Potatoes", category: "Beef", frequency: 2 },
  { name: "Meatloaf with Mashed Potatoes and Broccoli", category: "Beef", frequency: 2 },
  { name: "Pot Roast with Mashed Potatoes", category: "Beef", frequency: 1 },
  { name: "Lentils and Pot Roast", category: "Beef", frequency: 1 },
  { name: "Meatball Sandwiches", category: "Beef", frequency: 1 },

  // CHICKEN
  { name: "Chicken Parm + Eggplant Parm", category: "Chicken", frequency: 1 },
  { name: "Chicken Parm", category: "Chicken", frequency: 1 },
  { name: "Bobby Flay's Pan-Roasted Chicken with Mint Sauce", category: "Chicken", frequency: 2 },
  { name: "Chicken Cutlets and Frites", category: "Chicken", frequency: 2 },
  { name: "Buttermilk Fried Chicken", category: "Chicken", frequency: 1 },
  { name: "Hot Mustard and Honey Glazed Chicken", category: "Chicken", frequency: 1 },
  { name: "Butternut Squash and Chicken", category: "Chicken", frequency: 1 },
  { name: "Chicken Katsu", category: "Chicken", frequency: 1 },
  { name: "Pulled Chicken Sandwiches", category: "Chicken", frequency: 1 },

  // PORK
  { name: "Pulled Pork", category: "Pork", frequency: 1 },
  { name: "Sheet Pan Cumin Pork Chops with Brussels Sprouts", category: "Pork", frequency: 1 },
  { name: "Sheet Pan Sausage with Broccolini", category: "Pork", frequency: 1 },
  { name: "Sheet Pan Sausage with Veggies", category: "Pork", frequency: 1 },
  { name: "Sheet Pan Sausage with Potatoes and Carrots", category: "Pork", frequency: 1 },
  { name: "Pork Tenderloin and Sweet Potatoes", category: "Pork", frequency: 1 },
  { name: "Spiral Ham with Pasta Dish", category: "Pork", frequency: 1 },
  { name: "Pork, Kale, Beans and Pasta", category: "Pork", frequency: 3 },

  // SEAFOOD
  { name: "Blackened Fish with Quick Grits", category: "Seafood", frequency: 1 },
  { name: "Blackened Cod with Miso and Rice", category: "Seafood", frequency: 1 },
  { name: "Cod with Miso and Rice", category: "Seafood", frequency: 1 },
  { name: "Brown Butter Salmon", category: "Seafood", frequency: 1 },
  { name: "Fish, Rice and Broccoli", category: "Seafood", frequency: 1 },
  { name: "Fish and Roasted Potatoes with Onion Rings", category: "Seafood", frequency: 1 },
  { name: "Lobster Tails with Roasted Potatoes and Corn", category: "Seafood", frequency: 1 },
  { name: "Crab Cakes and Fries", category: "Seafood", frequency: 1 },
  { name: "Sheet Pan Shrimp", category: "Seafood", frequency: 1 },
  { name: "Coconut Shrimp with Rice and Salad", category: "Seafood", frequency: 1 },
  { name: "Ginger Garlic Shrimp with Coconut Milk", category: "Seafood", frequency: 1 },
  { name: "Poached Cod", category: "Seafood", frequency: 1 },

  // ASIAN
  { name: "Pork Ramen", category: "Asian", frequency: 4 },
  { name: "Pork Udon", category: "Asian", frequency: 3 },
  { name: "Tofu Udon", category: "Asian", frequency: 1 },
  { name: "Udon with Tofu and Mushrooms", category: "Asian", frequency: 2 },
  { name: "Udon with Mushrooms", category: "Asian", frequency: 1 },
  { name: "Filipino Greens, Mushrooms and Curry Rice", category: "Asian", frequency: 3 },
  { name: "Teriyaki Beef Bowls", category: "Asian", frequency: 1 },
  { name: "Korean BBQ-Style Meatballs with Rice", category: "Asian", frequency: 1 },

  // MEDITERRANEAN
  { name: "Falafel Sandwiches with Salad", category: "Mediterranean", frequency: 4 },
  { name: "Falafel with Tzatziki", category: "Mediterranean", frequency: 1 },
  { name: "Falafel and Couscous", category: "Mediterranean", frequency: 1 },
  { name: "Falafel + Rice and Roasted Veggies", category: "Mediterranean", frequency: 1 },
  { name: "Falafel Sammys with Couscous", category: "Mediterranean", frequency: 1 },
  { name: "Falafel Pitas", category: "Mediterranean", frequency: 1 },
  { name: "Falafel Burgers and Salad", category: "Mediterranean", frequency: 2 },
  { name: "Greek Lamb Chops and Fries", category: "Mediterranean", frequency: 1 },
  { name: "Greek Bean Stew with Sausages", category: "Mediterranean", frequency: 2 },
  { name: "Sheet Pan Feta with Chickpeas and Tomatoes", category: "Mediterranean", frequency: 1 },
  { name: "Spanakopita with Grilled Cheese", category: "Mediterranean", frequency: 1 },
  { name: "Greek Bean Stew (Gigantes)", category: "Mediterranean", frequency: 1 },
  { name: "Pasticcio", category: "Mediterranean", frequency: 1 },
  { name: "Greek Meatballs with Roasted Potatoes", category: "Mediterranean", frequency: 1 },

  // VEGETARIAN
  { name: "Lentils", category: "Vegetarian", frequency: 12 },
  { name: "Pea Stew, Lentils and Indian Takeout", category: "Vegetarian", frequency: 1 },
  { name: "White Beans, Asparagus and Charred Lemon", category: "Vegetarian", frequency: 1 },
  { name: "Mushroom Soup", category: "Vegetarian", frequency: 1 },
  { name: "Slow Cooker Mushroom and Wild Rice Soup", category: "Vegetarian", frequency: 1 },
  { name: "Bean Soup", category: "Vegetarian", frequency: 1 },
  { name: "Slow Cooker Bean Soup", category: "Vegetarian", frequency: 1 },
  { name: "Spring Frittata with Peas and Mint", category: "Vegetarian", frequency: 1 },
  { name: "Mushroom and Spinach Quiche", category: "Vegetarian", frequency: 1 },
  { name: "French Onion Soup with Pasta Shells", category: "Vegetarian", frequency: 1 },
  { name: "Tomato Sandwiches with Spinach Pie", category: "Vegetarian", frequency: 1 },
  { name: "Mac and Cheese", category: "Vegetarian", frequency: 1 },
  { name: "Shepherd's Pie", category: "Vegetarian", frequency: 2 },
  { name: "Chickpea Curry", category: "Vegetarian", frequency: 1 },
];

const webRecipes = [
  { name: "Cauliflower Steaks with Romesco", category: "Vegetarian", description: "Charred cauliflower with smoky almond-pepper sauce.", url: "https://cooking.nytimes.com/recipes/1019902-cauliflower-steaks-with-creamy-marinara", source: "NYT Cooking" },
  { name: "Saucy Mushroom Larb", category: "Asian", description: "Thai-style mushroom larb in lettuce cups — bright and herby.", url: "https://cooking.nytimes.com/recipes/1023095-mushroom-larb", source: "NYT Cooking" },
  { name: "Gigi Hadid's Spicy Vodka Pasta", category: "Pasta", description: "A fresh take on your most-loved dinner — adds spicy heat.", url: "https://www.bonappetit.com/recipe/spicy-vodka-pasta", source: "Bon Appétit" },
  { name: "Spicy Sausage and Greens Pasta", category: "Pasta", description: "Weeknight pasta with crumbled sausage and wilted greens.", url: "https://www.budgetbytes.com/sausage-kale-pasta/", source: "Budget Bytes" },
  { name: "Korean Beef Bowls", category: "Asian", description: "Sweet-savory ground beef over rice — 20 minutes flat.", url: "https://damndelicious.net/2014/01/26/korean-beef-bowl/", source: "Damn Delicious" },
  { name: "Sheet-Pan Gnocchi with Sausage and Peppers", category: "Pasta", description: "Crispy gnocchi roasted with Italian sausage and bell peppers.", url: "https://cooking.nytimes.com/recipes/1022817-sheet-pan-gnocchi-and-sausage-with-peppers-and-onions", source: "NYT Cooking" },
  { name: "Miso-Maple Salmon", category: "Seafood", description: "Sweet-savory miso glaze, broiled, served over rice.", url: "https://cooking.nytimes.com/recipes/1018068-miso-maple-salmon", source: "NYT Cooking" },
  { name: "Birria Tacos", category: "Mexican", description: "Slow-braised beef tacos with consommé for dipping.", url: "https://www.seriouseats.com/birria-tacos-recipe", source: "Serious Eats" },
  { name: "Crispy Gnocchi with Burst Tomatoes and Mozzarella", category: "Pasta", description: "Pan-crisped gnocchi tossed with blistered cherry tomatoes.", url: "https://www.halfbakedharvest.com/crispy-gnocchi-with-tomato-and-mozzarella/", source: "Half Baked Harvest" },
  { name: "Thai Basil Beef (Pad Krapow)", category: "Asian", description: "Spicy stir-fried beef with basil and a fried egg on top.", url: "https://hot-thai-kitchen.com/pad-kra-pao-new/", source: "Hot Thai Kitchen" },
  { name: "Crispy Chickpea Shawarma Bowls", category: "Mediterranean", description: "Roasted chickpeas with garlic-yogurt sauce and pita.", url: "https://minimalistbaker.com/crispy-shawarma-spiced-chickpea-bowls/", source: "Minimalist Baker" },
  { name: "Smoky Black Bean Tortilla Soup", category: "Mexican", description: "Hearty smoky soup with black beans and crispy tortilla strips.", url: "https://www.gimmesomeoven.com/black-bean-soup-recipe/", source: "Gimme Some Oven" },
  { name: "French Onion Pasta", category: "Pasta", description: "All the deep flavor of French onion soup — in pasta form.", url: "https://cooking.nytimes.com/recipes/1023651-french-onion-pasta", source: "NYT Cooking" },
  { name: "Sheet-Pan Bibimbap", category: "Asian", description: "Korean rice bowls with veggies, beef, and gochujang.", url: "https://cooking.nytimes.com/recipes/1019377-sheet-pan-bibimbap", source: "NYT Cooking" },
  { name: "White Bean and Fennel Soup", category: "Vegetarian", description: "Brothy, lemony white bean soup with fennel and dill.", url: "https://cooking.nytimes.com/recipes/1023459-creamy-white-bean-soup", source: "NYT Cooking" },
  { name: "Lamb Shawarma Pitas", category: "Mediterranean", description: "Marinated spiced lamb in pita with garlic-tahini sauce.", url: "https://www.themediterraneandish.com/lamb-shawarma-recipe/", source: "The Mediterranean Dish" },
  { name: "Crispy Salmon Rice Bowls", category: "Seafood", description: "TikTok-famous crispy salmon rice with kewpie and sriracha.", url: "https://www.thekitchn.com/emily-mariko-salmon-rice-bowl-23163907", source: "The Kitchn" },
  { name: "Cacio e Pepe", category: "Pasta", description: "Classic 3-ingredient Roman pasta — pure comfort.", url: "https://cooking.nytimes.com/recipes/1019685-cacio-e-pepe", source: "NYT Cooking" },
  { name: "Slow Cooker Carnitas", category: "Mexican", description: "Tender pulled pork — set it and forget it for taco night.", url: "https://www.recipetineats.com/pork-carnitas-mexican-pulled-pork/", source: "RecipeTin Eats" },
  { name: "Spinach and Ricotta Stuffed Shells", category: "Pasta", description: "Cheesy baked pasta — crowd-pleaser for the whole family.", url: "https://www.loveandlemons.com/stuffed-shells/", source: "Love & Lemons" },
  { name: "Honey Garlic Pork Chops", category: "Pork", description: "Pan-seared chops with sticky honey-garlic glaze.", url: "https://cafedelites.com/honey-garlic-pork-chops/", source: "Cafe Delites" },
  { name: "One-Pot Greek Lemon Shrimp and Orzo", category: "Seafood", description: "Bright, lemony orzo with garlic shrimp — done in 25 minutes.", url: "https://www.halfbakedharvest.com/one-pot-greek-lemon-shrimp-and-orzo/", source: "Half Baked Harvest" },
  { name: "Crispy Tofu Banh Mi Bowls", category: "Asian", description: "Vietnamese flavors with crispy tofu and pickled veg.", url: "https://minimalistbaker.com/crispy-baked-tofu-banh-mi-bowls/", source: "Minimalist Baker" },
  { name: "Sheet Pan Greek Lamb and Potatoes", category: "Mediterranean", description: "Lemon-oregano lamb with crispy potatoes — one pan.", url: "https://www.themediterraneandish.com/sheet-pan-lamb-chops/", source: "The Mediterranean Dish" },
  { name: "Beef Bulgogi Lettuce Wraps", category: "Asian", description: "Sweet-savory marinated beef in crisp lettuce cups.", url: "https://www.koreanbapsang.com/bulgogi-korean-bbq-beef/", source: "Korean Bapsang" },
];

// ----------------------------------------------------------------------------
// PLAN GENERATION — produces a 7-day plan: 4 home, 1 eat-out, 2 web ideas
// ----------------------------------------------------------------------------

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Each day gets a color stripe matching the original physical planner
const DAY_COLORS = {
  Sunday:    { stripe: "#C9D654", soft: "#E8EFA8" }, // chartreuse
  Monday:    { stripe: "#A8C97F", soft: "#D5E5B8" }, // soft green
  Tuesday:   { stripe: "#F0C674", soft: "#F8DFB1" }, // golden
  Wednesday: { stripe: "#E89B5A", soft: "#F2C599" }, // orange
  Thursday:  { stripe: "#B8A1C9", soft: "#D8C9E4" }, // lavender
  Friday:    { stripe: "#D49A9A", soft: "#E8C3C3" }, // dusty rose
  Saturday:  { stripe: "#8FB8C9", soft: "#BFD6E0" }, // dusty blue
};

function pickWeighted(pool, count, randFn) {
  // Weighted sampling without replacement, biased toward higher-frequency picks
  const items = pool.map((m) => ({ ...m, weight: Math.sqrt(m.frequency || 1) }));
  const chosen = [];
  for (let i = 0; i < count && items.length > 0; i++) {
    const total = items.reduce((s, x) => s + x.weight, 0);
    let r = randFn() * total;
    let idx = 0;
    for (let j = 0; j < items.length; j++) {
      r -= items[j].weight;
      if (r <= 0) { idx = j; break; }
    }
    chosen.push(items[idx]);
    items.splice(idx, 1);
  }
  return chosen;
}

function pickRandom(pool, count, randFn) {
  const copy = [...pool];
  const chosen = [];
  for (let i = 0; i < count && copy.length > 0; i++) {
    const idx = Math.floor(randFn() * copy.length);
    chosen.push(copy[idx]);
    copy.splice(idx, 1);
  }
  return chosen;
}

// Group similar dishes so a week doesn't end up with two falafel nights, two
// gnocchi nights, two burger nights, etc. The first matching keyword wins.
const DISH_FAMILY_KEYWORDS = [
  "Falafel", "Gnocchi", "Burger", "Smashburger", "Taco", "Ramen", "Udon",
  "Steak", "Pizza", "Lentils", "Chili", "Pasta ala Vodka", "Penne ala Vodka",
];
function dishFamily(meal) {
  const name = meal.name || "";
  for (const kw of DISH_FAMILY_KEYWORDS) {
    if (name.toLowerCase().includes(kw.toLowerCase())) return kw.toLowerCase();
  }
  return name.toLowerCase(); // fall back to the meal's own name
}

// Try to maximize category variety AND prevent same-dish-family repeats
// (e.g. no two falafel nights, no two gnocchi nights in the same week).
function diversify(home, pool, randFn) {
  let best = home;
  let bestScore = scoreVariety(best);
  for (let attempt = 0; attempt < 12; attempt++) {
    const catCounts = {};
    const familyCounts = {};
    best.forEach((m) => {
      catCounts[m.category] = (catCounts[m.category] || 0) + 1;
      const fam = dishFamily(m);
      familyCounts[fam] = (familyCounts[fam] || 0) + 1;
    });
    // An "offender" is any meal that either (a) shares its category with 2+ others
    // or (b) shares its dish-family with another meal in the week.
    const offenders = best.filter((m) => {
      return catCounts[m.category] >= 3 || familyCounts[dishFamily(m)] >= 2;
    });
    if (offenders.length === 0) break;
    const remove = offenders[Math.floor(randFn() * offenders.length)];
    const removeFam = dishFamily(remove);
    const remaining = pool.filter((p) => {
      if (best.find((b) => b.name === p.name)) return false;
      if (p.category === remove.category) return false;
      if (dishFamily(p) === removeFam) return false;
      // also block any pool item that would collide with another meal already in the week
      if (best.some((b) => b.name !== remove.name && dishFamily(b) === dishFamily(p))) return false;
      return true;
    });
    if (remaining.length === 0) break;
    const replacement = pickWeighted(remaining, 1, randFn)[0];
    const candidate = best.map((m) => (m.name === remove.name ? replacement : m));
    const score = scoreVariety(candidate);
    if (score >= bestScore) { best = candidate; bestScore = score; }
  }
  return best;
}

function scoreVariety(meals) {
  const cats = new Set(meals.map((m) => m.category));
  return cats.size;
}

function generatePlan() {
  const rand = Math.random;
  // 4 home-cooked dinners (weighted by frequency, then diversified)
  let home = pickWeighted(familyDinners, 4, rand);
  home = diversify(home, familyDinners, rand);
  // 2 web ideas
  const web = pickRandom(webRecipes, 2, rand);
  // 1 eat-out night
  const eatOut = { name: "Eat Out", category: "Eat Out", isEatOut: true };

  // Distribute across the week. Pattern matches their habits:
  // Friday is usually eat-out night; web "new ideas" go midweek.
  const slots = [
    { day: "Sunday",    meal: { ...home[0], source: "home" } },
    { day: "Monday",    meal: { ...home[1], source: "home" } },
    { day: "Tuesday",   meal: { ...web[0],  source: "web" } },
    { day: "Wednesday", meal: { ...home[2], source: "home" } },
    { day: "Thursday",  meal: { ...web[1],  source: "web" } },
    { day: "Friday",    meal: { ...eatOut,  source: "eat-out" } },
    { day: "Saturday",  meal: { ...home[3], source: "home" } },
  ];
  // Shuffle the assignments slightly so the same day doesn't always get the same slot
  // (keep Friday as eat-out — that matches the family's actual pattern)
  const shufflable = slots.filter((s) => s.day !== "Friday");
  const meals = shufflable.map((s) => s.meal);
  for (let i = meals.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [meals[i], meals[j]] = [meals[j], meals[i]];
  }
  shufflable.forEach((s, i) => { s.meal = meals[i]; });
  return slots;
}

// ----------------------------------------------------------------------------
// CATEGORY ACCENTS
// ----------------------------------------------------------------------------

const CATEGORY_ACCENT = {
  Pasta: "#B8533B",
  Pizza: "#D67B3F",
  Mexican: "#C8842F",
  Beef: "#8B3A2E",
  Chicken: "#C29A48",
  Pork: "#A85A4F",
  Seafood: "#5A8FA8",
  Asian: "#6B8E5A",
  Mediterranean: "#7A8B5C",
  Vegetarian: "#94A86B",
  "Eat Out": "#7A6B5C",
};

// ----------------------------------------------------------------------------
// COMPONENT
// ----------------------------------------------------------------------------

export default function App() {
  // Load saved plan from browser storage on first render. Falls back to a
  // freshly generated plan if nothing is saved (or if storage is unavailable,
  // which can happen in private browsing modes).
  const [plan, setPlan] = useState(() => {
    try {
      const saved = localStorage.getItem("brown-kitchen-plan");
      if (saved) return JSON.parse(saved);
    } catch (e) { /* localStorage blocked — fall through */ }
    return generatePlan();
  });
  const [lockedDays, setLockedDays] = useState(() => {
    try {
      const saved = localStorage.getItem("brown-kitchen-locks");
      if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return {};
  });
  const [spinning, setSpinning] = useState(false);

  // Persist plan + locks whenever they change. The plan stays put across
  // browser refreshes and only changes when "Generate New Week" is clicked
  // or a single day is rerolled.
  useEffect(() => {
    try { localStorage.setItem("brown-kitchen-plan", JSON.stringify(plan)); } catch (e) {}
  }, [plan]);
  useEffect(() => {
    try { localStorage.setItem("brown-kitchen-locks", JSON.stringify(lockedDays)); } catch (e) {}
  }, [lockedDays]);

  const stats = useMemo(() => ({
    homeCount: familyDinners.length,
    webCount: webRecipes.length,
    weeksCaptured: 61,
  }), []);

  const handleShuffle = () => {
    setSpinning(true);
    setTimeout(() => {
      const fresh = generatePlan();
      // Preserve any locked days from current plan
      const merged = fresh.map((slot) => {
        if (lockedDays[slot.day]) {
          const current = plan.find((p) => p.day === slot.day);
          return current || slot;
        }
        return slot;
      });
      setPlan(merged);
      setSpinning(false);
    }, 380);
  };

  const handleRerollDay = (day) => {
    const slot = plan.find((p) => p.day === day);
    const otherMeals = plan.filter((p) => p.day !== day).map((p) => p.meal);
    const otherNames = otherMeals.map((m) => m.name);
    const otherFamilies = new Set(otherMeals.map((m) => dishFamily(m)));
    let newMeal;
    if (slot.meal.source === "home") {
      const pool = familyDinners.filter(
        (m) => !otherNames.includes(m.name) && !otherFamilies.has(dishFamily(m)) && m.name !== slot.meal.name
      );
      if (pool.length === 0) return;
      newMeal = { ...pickWeighted(pool, 1, Math.random)[0], source: "home" };
    } else if (slot.meal.source === "web") {
      const pool = webRecipes.filter(
        (m) => !otherNames.includes(m.name) && !otherFamilies.has(dishFamily(m)) && m.name !== slot.meal.name
      );
      if (pool.length === 0) return;
      newMeal = { ...pickRandom(pool, 1, Math.random)[0], source: "web" };
    } else {
      return; // eat-out is fixed
    }
    setPlan(plan.map((p) => (p.day === day ? { ...p, meal: newMeal } : p)));
  };

  const toggleLock = (day) => {
    setLockedDays((prev) => ({ ...prev, [day]: !prev[day] }));
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        background: "linear-gradient(135deg, #F5EFE2 0%, #EDE3CF 100%)",
        color: "#2A2418",
      }}
    >
      <FontStyles />

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <header className="max-w-6xl mx-auto px-10 pt-12 pb-8">
        <div className="flex items-end justify-between border-b-2 border-[#2A2418] pb-6">
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#7A6B5C",
              }}
            >
              The Brown Kitchen — Est. 2004
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 900,
                fontSize: "76px",
                lineHeight: "0.95",
                letterSpacing: "-0.02em",
                marginTop: "6px",
                fontStyle: "italic",
              }}
            >
              Hey, what's for <span style={{ color: "#B8533B" }}>dinner?</span>
            </h1>
            <p
              style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontSize: "17px",
                color: "#5C5142",
                marginTop: "10px",
                maxWidth: "640px",
                fontStyle: "italic",
              }}
            >
              A week of dinners drawn from a year of cooking at Kitchen 410 and a handful of fresh ideas from the wider kitchen world. Built to make weekly meal planning a shared family experience…and maybe a little more spicy! Inspired by the dinner planner extraordinaire, Maria (Mom) Brown.
            </p>
          </div>

          <div className="text-right">
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.2em",
                color: "#7A6B5C",
                textTransform: "uppercase",
              }}
            >
              Pantry
            </div>
            <div className="flex gap-6 mt-2">
              <Stat label="From the books" value={stats.homeCount} />
              <Stat label="Fresh ideas" value={stats.webCount} />
            </div>
          </div>
        </div>
      </header>

      {/* ── CONTROLS ───────────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-10 pb-6">
        <div className="flex items-center justify-between">
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: "italic",
              fontSize: "22px",
              color: "#5C5142",
            }}
          >
            This week's plan
          </div>
          <button
            onClick={handleShuffle}
            disabled={spinning}
            className="group flex items-center gap-3 px-7 py-3 transition-all"
            style={{
              backgroundColor: "#2A2418",
              color: "#F5EFE2",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              borderRadius: "2px",
              border: "1px solid #2A2418",
              cursor: spinning ? "wait" : "pointer",
              boxShadow: "3px 3px 0px #B8533B",
            }}
          >
            <Shuffle
              size={15}
              className={spinning ? "animate-spin" : "group-hover:rotate-180 transition-transform duration-500"}
            />
            <span>Generate New Week</span>
          </button>
        </div>
      </section>

      {/* ── WEEKLY PLAN ────────────────────────────────────────────────────── */}
      <main className="max-w-6xl mx-auto px-10 pb-16">
        <div
          style={{
            backgroundColor: "#FAF6EC",
            border: "1px solid #2A2418",
            boxShadow: "8px 8px 0px rgba(42, 36, 24, 0.08)",
            position: "relative",
          }}
        >
          {/* Decorative paper edge */}
          <div
            style={{
              position: "absolute",
              top: 0, bottom: 0, left: "32px",
              width: "1px",
              backgroundColor: "#D4C5A8",
              borderLeft: "1px dashed #C9B898",
            }}
          />

          {plan.map((slot, idx) => (
            <DayRow
              key={slot.day}
              slot={slot}
              isLocked={!!lockedDays[slot.day]}
              onLock={() => toggleLock(slot.day)}
              onReroll={() => handleRerollDay(slot.day)}
              isLast={idx === plan.length - 1}
            />
          ))}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-8 mt-8" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#7A6B5C" }}>
          <LegendDot color="#2A2418" label="From the family books" />
          <LegendDot color="#B8533B" label="New idea (with recipe)" />
          <LegendDot color="#7A6B5C" label="Eat out" />
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-10 pb-12 text-center" style={{ fontFamily: "'Crimson Pro', Georgia, serif", fontSize: "14px", color: "#7A6B5C", fontStyle: "italic" }}>
        Pull the lever, or click any day to swap that one meal. Lock the dinners you love.
      </footer>
    </div>
  );
}

// ----------------------------------------------------------------------------
// SUB-COMPONENTS
// ----------------------------------------------------------------------------

function Stat({ label, value }) {
  return (
    <div className="text-right">
      <div
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "32px",
          fontWeight: 700,
          lineHeight: 1,
          color: "#2A2418",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "9px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#7A6B5C",
          marginTop: "2px",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function DayRow({ slot, isLocked, onLock, onReroll, isLast }) {
  const colors = DAY_COLORS[slot.day];
  const accent = CATEGORY_ACCENT[slot.meal.category] || "#5C5142";
  const isWeb = slot.meal.source === "web";
  const isEatOut = slot.meal.source === "eat-out";

  return (
    <div
      className="group relative flex items-stretch transition-colors"
      style={{
        borderBottom: isLast ? "none" : "1px solid #E8DDC4",
        minHeight: "110px",
      }}
    >
      {/* Day color stripe — the rainbow signature from the original planner */}
      <div
        style={{
          width: "8px",
          backgroundColor: colors.stripe,
          flexShrink: 0,
        }}
      />

      {/* Day name */}
      <div
        className="flex flex-col justify-center px-6 py-5"
        style={{
          width: "180px",
          flexShrink: 0,
          backgroundColor: colors.soft,
          borderRight: "1px dashed #C9B898",
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            letterSpacing: "0.22em",
            color: "#5C5142",
            textTransform: "uppercase",
          }}
        >
          {slot.day.slice(0, 3)}
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "26px",
            fontWeight: 700,
            fontStyle: "italic",
            lineHeight: 1.1,
            marginTop: "2px",
            color: "#2A2418",
          }}
        >
          {slot.day}
        </div>
      </div>

      {/* Meal content */}
      <div className="flex-1 flex items-center px-8 py-5 relative">
        <div className="flex-1">
          {/* Tag row */}
          <div className="flex items-center gap-3 mb-2">
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: accent,
                fontWeight: 600,
              }}
            >
              {slot.meal.category}
            </span>
            {isWeb && (
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#B8533B",
                  fontWeight: 600,
                  borderLeft: "1px solid #D4C5A8",
                  paddingLeft: "12px",
                }}
              >
                ◆ Try Something New
              </span>
            )}
            {!isWeb && !isEatOut && slot.meal.frequency >= 4 && (
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#7A6B5C",
                  borderLeft: "1px solid #D4C5A8",
                  paddingLeft: "12px",
                }}
              >
                Family Favorite
              </span>
            )}
          </div>

          {/* Meal name */}
          <h3
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "28px",
              fontWeight: 600,
              lineHeight: 1.15,
              color: "#2A2418",
              letterSpacing: "-0.01em",
            }}
          >
            {slot.meal.name}
          </h3>

          {/* Web-recipe description + link */}
          {isWeb && (
            <div className="mt-2 flex items-center gap-4">
              <p
                style={{
                  fontFamily: "'Crimson Pro', Georgia, serif",
                  fontSize: "15px",
                  fontStyle: "italic",
                  color: "#5C5142",
                  lineHeight: 1.4,
                  flex: 1,
                }}
              >
                {slot.meal.description}
              </p>
            </div>
          )}
          {isWeb && (
            <a
              href={slot.meal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 hover:gap-3 transition-all"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#B8533B",
                borderBottom: "1px solid #B8533B",
                paddingBottom: "1px",
                width: "fit-content",
              }}
            >
              <span>{slot.meal.source}</span>
              <ExternalLink size={11} />
            </a>
          )}
          {isEatOut && (
            <p
              style={{
                fontFamily: "'Crimson Pro', Georgia, serif",
                fontSize: "15px",
                fontStyle: "italic",
                color: "#5C5142",
                marginTop: "4px",
              }}
            >
              Take the night off — your call where.
            </p>
          )}
        </div>

        {/* Day controls */}
        <div className="flex flex-col gap-2 ml-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onLock}
            title={isLocked ? "Unlock day" : "Lock day"}
            style={{
              padding: "8px",
              border: "1px solid #C9B898",
              backgroundColor: isLocked ? "#2A2418" : "#FAF6EC",
              color: isLocked ? "#F5EFE2" : "#5C5142",
              cursor: "pointer",
              borderRadius: "2px",
              transition: "all 0.15s",
            }}
          >
            {isLocked ? <Lock size={12} /> : <Unlock size={12} />}
          </button>
          {!isEatOut && (
            <button
              onClick={onReroll}
              title="Swap this meal"
              style={{
                padding: "8px",
                border: "1px solid #C9B898",
                backgroundColor: "#FAF6EC",
                color: "#5C5142",
                cursor: "pointer",
                borderRadius: "2px",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#F0E6D0")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FAF6EC")}
            >
              <RefreshCw size={12} />
            </button>
          )}
        </div>

        {/* Persistent lock indicator (visible even without hover) */}
        {isLocked && (
          <div
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              letterSpacing: "0.18em",
              color: "#2A2418",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Lock size={10} /> Locked
          </div>
        )}
      </div>
    </div>
  );
}

function LegendDot({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <div style={{ width: "8px", height: "8px", backgroundColor: color, borderRadius: "50%" }} />
      <span>{label}</span>
    </div>
  );
}

function FontStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600;1,700;1,900&family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400;1,500&family=JetBrains+Mono:wght@400;500;600&display=swap');
    `}</style>
  );
}
