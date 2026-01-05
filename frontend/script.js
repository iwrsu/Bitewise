const API_URL = "https://bitewise-backend-i3p7.onrender.com/pipeline";

let lastPayload = null;

function setMode(mode) {
  ["compare", "single", "ingredient"].forEach(m => {
    document.getElementById(m + "Mode").classList.toggle("hidden", m !== mode);
    document.getElementById(m + "Btn").classList.toggle("active", m === mode);
  });

  hideAllOutputs();
}

function hideAllOutputs() {
  document.getElementById("result").classList.add("hidden");
  document.getElementById("followups").classList.add("hidden");
  document.getElementById("spinner").classList.add("hidden");
}

function parseIngredients(text) {
  return text.split(",").map(i => i.trim()).filter(Boolean);
}

async function callPipeline(payload) {
  lastPayload = payload;

  const result = document.getElementById("result");
  const spinner = document.getElementById("spinner");
  const followups = document.getElementById("followups");

  result.classList.add("hidden");
  followups.classList.add("hidden");
  spinner.classList.remove("hidden");

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    spinner.classList.add("hidden");
    result.classList.remove("hidden");
    result.innerText = data.explanation;
    followups.classList.remove("hidden");

  } catch (err) {
    spinner.classList.add("hidden");
    result.classList.remove("hidden");
    result.innerText = "Something went wrong. Please try again.";
  }
}

function runCompare() {
  callPipeline({
    intent: "COMPARE_PRODUCTS",
    data: {
      productA: {
        name: "Product A",
        ingredients: parseIngredients(document.getElementById("compareA").value)
      },
      productB: {
        name: "Product B",
        ingredients: parseIngredients(document.getElementById("compareB").value)
      }
    }
  });
}

function runSingle() {
  callPipeline({
    intent: "SINGLE_PRODUCT_RISK",
    data: {
      product: {
        name: "User Product",
        ingredients: parseIngredients(document.getElementById("singleProduct").value)
      }
    }
  });
}

function runIngredient() {
  callPipeline({
    intent: "INGREDIENT_EXPLAIN",
    data: {
      ingredient: document.getElementById("ingredientInput").value
    }
  });
}

function runFollowup(type) {
  callPipeline({
    intent: "FOLLOWUP_" + type,
    data: lastPayload?.data || {}
  });
}
