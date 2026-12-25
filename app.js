const WORKOUTS = {
    upper: [
        { name: "Chest Press (Makine)", target: "3 set × 10-12 tekrar", muscle: "Göğüs" },
        { name: "Lat Pulldown", target: "3 set × 10-12 tekrar", muscle: "Sırt" },
        { name: "Shoulder Press (Makine)", target: "3 set × 10-12 tekrar", muscle: "Omuz" },
        { name: "Bicep Curl", target: "3 set × 12 tekrar", muscle: "Ön Kol" },
        { name: "Tricep Pushdown", target: "3 set × 12 tekrar", muscle: "Arka Kol" }
    ],
    lower: [
        { name: "Leg Press", target: "3 set × 10-12 tekrar", muscle: "Bacak" },
        { name: "Leg Curl", target: "3 set × 12 tekrar", muscle: "Arka Bacak" },
        { name: "Leg Extension", target: "3 set × 12 tekrar", muscle: "Ön Bacak" },
        { name: "Calf Raise", target: "3 set × 15 tekrar", muscle: "Baldır" },
        { name: "Plank", target: "3 set × 30 sn", muscle: "Karın / Core" }
    ]
};

const TODAY = new Date().toISOString().split("T")[0];

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("current-date").textContent = new Date().toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "short"
    });
    loadState();
    selectWorkout("upper", document.querySelector(".day-btn"));
    renderGuide();
});

function loadState() {
    const water = parseInt(localStorage.getItem(`water_${TODAY}`) || "0", 10);
    updateWaterUI(water);

    const streak = parseInt(localStorage.getItem("no_junk_streak") || "0", 10);
    const doneToday = localStorage.getItem(`no_junk_${TODAY}`) === "true";
    document.getElementById("streak-count").textContent = streak;
    const btn = document.getElementById("btn-no-junk");
    if (doneToday) {
        btn.textContent = "Bugün Başarıyla Tamamlandı";
        btn.classList.add("done");
    }

    ["breakfast", "lunch", "dinner"].forEach((meal) => {
        const checked = localStorage.getItem(`meal_${meal}_${TODAY}`) === "true";
        document.getElementById(`meal-${meal}`).checked = checked;
    });
}

function addWater(amount) {
    let water = parseInt(localStorage.getItem(`water_${TODAY}`) || "0", 10);
    water += amount;
    localStorage.setItem(`water_${TODAY}`, water);
    updateWaterUI(water);
}

function resetWater() {
    localStorage.setItem(`water_${TODAY}`, 0);
    updateWaterUI(0);
}

function updateWaterUI(amount) {
    document.getElementById("water-amount").textContent = amount;
    const pct = Math.min((amount / 3000) * 100, 100);
    document.getElementById("water-progress").style.width = `${pct}%`;
}

function toggleNoJunk() {
    const key = `no_junk_${TODAY}`;
    let streak = parseInt(localStorage.getItem("no_junk_streak") || "0", 10);
    const btn = document.getElementById("btn-no-junk");

    if (localStorage.getItem(key) !== "true") {
        localStorage.setItem(key, "true");
        streak += 1;
        localStorage.setItem("no_junk_streak", streak);
        btn.textContent = "Bugün Başarıyla Tamamlandı";
        btn.classList.add("done");
    }
    document.getElementById("streak-count").textContent = streak;
}

function saveMeals() {
    ["breakfast", "lunch", "dinner"].forEach((meal) => {
        const val = document.getElementById(`meal-${meal}`).checked;
        localStorage.setItem(`meal_${meal}_${TODAY}`, val);
    });
}

function switchTab(tabName, el) {
    document.querySelectorAll(".tab-content").forEach((s) => s.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.getElementById(`tab-${tabName}`).classList.add("active");
    el.classList.add("active");
}

function selectWorkout(type, el) {
    document.querySelectorAll(".day-btn").forEach((b) => b.classList.remove("active"));
    el.classList.add("active");
    const list = document.getElementById("workout-list");
    list.innerHTML = WORKOUTS[type]
        .map(
            (ex) => `
      <div class="exercise-item">
        <div>
          <div class="exercise-title">${ex.name}</div>
          <div class="exercise-sub">${ex.muscle} • ${ex.target}</div>
        </div>
      </div>`
        )
        .join("");
}

function renderGuide() {
    const all = [...WORKOUTS.upper, ...WORKOUTS.lower];
    document.getElementById("guide-list").innerHTML = all
        .map(
            (ex) => `
      <div class="exercise-item">
        <div>
          <div class="exercise-title">${ex.name}</div>
          <div class="exercise-sub">Hedef Bölge: ${ex.muscle}</div>
        </div>
      </div>`
        )
        .join("");
}