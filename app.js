const WORKOUTS = {
    upper: [
        {
            id: "chest_press",
            name: "Chest Press (Makine)",
            target: "3 set × 10-12 tekrar",
            muscle: "Göğüs & Arka Kol",
            howTo: "Sırtını sehpaya yasla, tutamaçları göğüs hizana ayarla. Nefes vererek öne it, yavaşça geri bırak."
        },
        {
            id: "lat_pulldown",
            name: "Lat Pulldown",
            target: "3 set × 10-12 tekrar",
            muscle: "Sırt",
            howTo: "Barı omuz genişliğinden biraz fazla tut. Bacaklarını mindere sabitle, dik durarak üst göğsüne çek."
        },
        {
            id: "shoulder_press",
            name: "Shoulder Press (Makine)",
            target: "3 set × 10-12 tekrar",
            muscle: "Omuz",
            howTo: "Sırtını tam yasla. Nefes vererek kolları yukarı it (dirsekleri tam kilitleme), kontrollü indir."
        },
        {
            id: "bicep_curl",
            name: "Bicep Curl (Dambıl / Makine)",
            target: "3 set × 12 tekrar",
            muscle: "Ön Kol",
            howTo: "Dirseklerini vücuduna yapışık tut. Sadece ön kolunu bükerek kaldır, gövdeni sallama."
        },
        {
            id: "tricep_pushdown",
            name: "Tricep Pushdown (Kablo)",
            target: "3 set × 12 tekrar",
            muscle: "Arka Kol",
            howTo: "Dik dur, dirseklerini yanlarına sabitle. Halatı veya barı aşağı itip arka kolunu sık."
        }
    ],
    lower: [
        {
            id: "leg_press",
            name: "Leg Press",
            target: "3 set × 10-12 tekrar",
            muscle: "Tüm Bacak",
            howTo: "Ayaklarını omuz genişliğinde yerleştir. İterken dizlerini tam kilitleme, belini minderde tut."
        },
        {
            id: "leg_curl",
            name: "Leg Curl",
            target: "3 set × 12 tekrar",
            muscle: "Arka Bacak",
            howTo: "Yastığı topuklarının hemen üstüne ayarla. Kontrollü şekilde bük ve yavaşça bırak."
        },
        {
            id: "leg_extension",
            name: "Leg Extension",
            target: "3 set × 12 tekrar",
            muscle: "Ön Bacak",
            howTo: "Diz kapağın makine ekseniyle hizalı olsun. Bacaklarını yukarı düzleştirip 1 saniye bekle."
        },
        {
            id: "calf_raise",
            name: "Calf Raise",
            target: "3 set × 15 tekrar",
            muscle: "Baldır",
            howTo: "Parmak uçlarında yükselip en üstte baldırını sık, topuklarını yavaşça aşağı indir."
        },
        {
            id: "plank",
            name: "Plank",
            target: "3 set × 30 sn",
            muscle: "Karın / Core",
            howTo: "Ön kolların yerde, vücudun baştan topuğa düz olsun. Karnını ve kalçanı sıkı tut."
        }
    ]
};

const TODAY = new Date().toISOString().split("T")[0];
let currentWorkoutType = "upper";
let restInterval = null;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("current-date").textContent = new Date().toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "short"
    });
    loadState();
    selectWorkout("upper", document.querySelector(".day-btn"));
    renderGuide();
    renderWeightLogs();
});

function loadState() {
    const water = parseInt(localStorage.getItem(`water_${TODAY}`) || "0", 10);
    updateWaterUI(water);

    const streak = parseInt(localStorage.getItem("no_junk_streak") || "0", 10);
    const doneToday = localStorage.getItem(`no_junk_${TODAY}`) === "true";
    document.getElementById("streak-count").textContent = streak;
    document.getElementById("streak-badge").textContent = streak >= 7 ? "🔥 Harika Seri" : streak >= 1 ? "🔥 Devam Et" : "🔥 Başlangıç";

    const btn = document.getElementById("btn-no-junk");
    if (doneToday) {
        btn.textContent = "Bugün Temiz Tamamlandı ✓";
        btn.classList.add("done");
    }

    ["breakfast", "lunch", "dinner"].forEach((meal) => {
        document.getElementById(`meal-${meal}`).checked =
            localStorage.getItem(`meal_${meal}_${TODAY}`) === "true";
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
        btn.textContent = "Bugün Temiz Tamamlandı ✓";
        btn.classList.add("done");
    }
    document.getElementById("streak-count").textContent = streak;
    document.getElementById("streak-badge").textContent = streak >= 7 ? "🔥 Harika Seri" : "🔥 Devam Et";
}

function saveMeals() {
    ["breakfast", "lunch", "dinner"].forEach((meal) => {
        localStorage.setItem(`meal_${meal}_${TODAY}`, document.getElementById(`meal-${meal}`).checked);
    });
}

function saveWeightLog() {
    const input = document.getElementById("weight-input");
    const val = parseFloat(input.value);
    if (!val || val <= 0) return;

    const logs = JSON.parse(localStorage.getItem("weight_logs") || "[]");
    logs.unshift({
        date: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "short" }),
        weight: val.toFixed(1)
    });
    localStorage.setItem("weight_logs", JSON.stringify(logs.slice(0, 8)));
    input.value = "";
    renderWeightLogs();
}

function renderWeightLogs() {
    const logs = JSON.parse(localStorage.getItem("weight_logs") || "[]");
    const container = document.getElementById("weight-history");
    if (!logs.length) {
        container.innerHTML = `<div class="muted-small">Henüz kilo kaydı yok.</div>`;
        return;
    }
    container.innerHTML = logs
        .map((l) => `<div class="weight-log-item"><span>${l.date}</span><strong>${l.weight} kg</strong></div>`)
        .join("");
}

function switchTab(tabName, el) {
    document.querySelectorAll(".tab-content").forEach((s) => s.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.getElementById(`tab-${tabName}`).classList.add("active");
    el.classList.add("active");
}

function selectWorkout(type, el) {
    currentWorkoutType = type;
    document.querySelectorAll(".day-btn").forEach((b) => b.classList.remove("active"));
    el.classList.add("active");
    const list = document.getElementById("workout-list");

    list.innerHTML = WORKOUTS[type]
        .map((ex) => {
            const savedWeight = localStorage.getItem(`weight_${ex.id}`) || "";
            const done = localStorage.getItem(`done_${ex.id}_${TODAY}`) === "true";
            return `
      <div class="exercise-card ${done ? "done" : ""}">
        <div class="exercise-top">
          <div>
            <div class="exercise-title">${ex.name}</div>
            <div class="exercise-sub">${ex.muscle} • ${ex.target}</div>
          </div>
          <input type="checkbox" class="ex-check" ${done ? "checked" : ""}
            onchange="toggleExerciseDone('${ex.id}', this)" />
        </div>
        <div class="exercise-inputs">
          <label>Son Ağırlık (kg):</label>
          <input type="number" inputmode="decimal" placeholder="ör. 25"
            value="${savedWeight}" onchange="saveExerciseWeight('${ex.id}', this.value)" />
        </div>
      </div>`;
        })
        .join("");
    updateWorkoutProgress();
}

function saveExerciseWeight(id, val) {
    localStorage.setItem(`weight_${id}`, val);
}

function toggleExerciseDone(id, checkbox) {
    localStorage.setItem(`done_${id}_${TODAY}`, checkbox.checked);
    checkbox.closest(".exercise-card").classList.toggle("done", checkbox.checked);
    updateWorkoutProgress();
}

function updateWorkoutProgress() {
    const list = WORKOUTS[currentWorkoutType];
    const doneCount = list.filter((ex) => localStorage.getItem(`done_${ex.id}_${TODAY}`) === "true").length;
    document.getElementById("workout-progress-text").textContent = `${doneCount} / ${list.length}`;
}

function startRest(seconds) {
    stopRest();
    let remaining = seconds;
    updateRestUI(remaining);
    restInterval = setInterval(() => {
        remaining -= 1;
        updateRestUI(remaining);
        if (remaining <= 0) {
            stopRest();
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        }
    }, 1000);
}

function stopRest() {
    if (restInterval) clearInterval(restInterval);
    restInterval = null;
    document.getElementById("rest-timer").textContent = "00:00";
}

function updateRestUI(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    document.getElementById("rest-timer").textContent = `${m}:${s}`;
}

function renderGuide() {
    const all = [...WORKOUTS.upper, ...WORKOUTS.lower];
    document.getElementById("guide-list").innerHTML = all
        .map(
            (ex) => `
      <div class="guide-card">
        <div class="exercise-title">${ex.name}</div>
        <div class="guide-badge">${ex.muscle}</div>
        <p class="guide-text">${ex.howTo}</p>
      </div>`
        )
        .join("");
}