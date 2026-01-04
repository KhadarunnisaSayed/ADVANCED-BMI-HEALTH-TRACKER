function calculateBMI() {
  const height = parseFloat(document.getElementById("height").value) / 100;
  const weight = parseFloat(document.getElementById("weight").value);
  const gender = document.getElementById("gender").value;
  const result = document.getElementById("result");
  const tip = document.getElementById("health-tip");
  const ai = document.getElementById("ai-suggestion");

  if (!height || !weight) {
    result.innerText = translate("error-input");
    return;
  }

  const today = new Date().toLocaleDateString();
  let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];

  const bmi = (weight / (height * height)).toFixed(2);
  let category = "";
  let healthTip = "";
  let aiSuggestion = "";

  if (bmi < 18.5) {
    category = translate("underweight");
    healthTip = gender === "male" ? "Eat more protein and lift weights." : "Add healthy snacks between meals.";
  } else if (bmi < 24.9) {
    category = translate("normal");
    healthTip = "Keep up the good work with a balanced lifestyle.";
  } else if (bmi < 29.9) {
    category = translate("overweight");
    healthTip = gender === "male" ? "Reduce sugar and try cardio exercises." : "Control portion sizes and walk daily.";
  } else {
    category = translate("obese");
    healthTip = "Consult a doctor for a safe weight loss plan.";
  }

  aiSuggestion = "AI Suggestion: Drink water before meals, avoid sugary drinks, and eat more fiber.";

  result.innerText = translate("bmi-label") + ` ${bmi} (${category})`;
  tip.innerText = healthTip;
  ai.innerText = aiSuggestion;

  history.push({ bmi: parseFloat(bmi), date: today });
  localStorage.setItem("bmiHistory", JSON.stringify(history));
  displayHistory();
  drawChart();
}

function displayHistory() {
  const history = JSON.parse(localStorage.getItem("bmiHistory")) || [];
  const historyList = document.getElementById("history");
  historyList.innerHTML = "";
  history.slice(-7).reverse().forEach((entry) => {
    const li = document.createElement("li");
    li.innerText = `${entry.date}: BMI ${entry.bmi}`;
    historyList.appendChild(li);
  });
}

function drawChart() {
  const history = JSON.parse(localStorage.getItem("bmiHistory")) || [];
  const dates = history.map(entry => entry.date);
  const values = history.map(entry => entry.bmi);

  const ctx = document.getElementById('bmiChart').getContext('2d');
  if (window.bmiChartInstance) window.bmiChartInstance.destroy();

  window.bmiChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: dates,
      datasets: [{
        label: 'BMI Over Time',
        data: values,
        borderWidth: 2,
        borderColor: 'blue',
        backgroundColor: 'lightblue',
        fill: false,
        tension: 0.2
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: false } }
    }
  });
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

function setLanguage(lang) {
  localStorage.setItem("lang", lang);
  updateLanguage();
}

function translate(key) {
  const translations = {
    en: {
      "title": "BMI & Health Tracker",
      "calculate": "Calculate BMI",
      "history": "BMI History",
      "bmi-label": "Your BMI is",
      "underweight": "Underweight",
      "normal": "Normal weight",
      "overweight": "Overweight",
      "obese": "Obese",
      "error-input": "Please enter valid height and weight.",
      "toggle-theme": "Dark Mode",
      "choose-language": "🌐 Choose your language:"
    },
    hi: {
      "title": "बीएमआई और स्वास्थ्य ट्रैकर",
      "calculate": "बीएमआई कैलकुलेट करें",
      "history": "बीएमआई इतिहास",
      "bmi-label": "आपका बीएमआई है",
      "underweight": "कम वजन",
      "normal": "सामान्य वजन",
      "overweight": "अधिक वजन",
      "obese": "मोटापा",
      "error-input": "कृपया मान्य ऊंचाई और वजन दर्ज करें।",
      "toggle-theme": "डार्क मोड",
      "choose-language": "🌐 अपनी भाषा चुनें:"
    }
  };

  const lang = localStorage.getItem("lang") || "en";
  return translations[lang][key] || key;
}

function updateLanguage() {
  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    el.textContent = translate(key);
  });
}

window.onload = () => {
  document.body.classList.add("light");
  updateLanguage();
  displayHistory();
  drawChart();
};
