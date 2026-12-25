const WORKOUTS = {
    upper: [
        {
            id: "chest_press",
            name: "Chest Press (Makine)",
            target: "3 set × 10-12 tekrar",
            muscle: "Göğüs & Arka Kol",
            howTo: "Sırtını sehpaya yasla, koltuk yüksekliğini tutamaçlar göğüs hizanda olacak şekilde ayarla. Nefes vererek öne doğru it, yavaşça geri bırak."
        },
        {
            id: "lat_pulldown",
            name: "Lat Pulldown",
            target: "3 set × 10-12 tekrar",
            muscle: "Sırt",
            howTo: "Geniş barı omuz genişliğinden biraz fazla tut. Bacaklarını mindere sabitle, sırtını dik tutarak barı çenenin altına/üst göğsüne doğru çek."
        },
        {
            id: "shoulder_press",
            name: "Shoulder Press (Makine)",
            target: "3 set × 10-12 tekrar",
            muscle: "Omuz",
            howTo: "Sırtını tam yasla, dirseklerin hafif önde olsun. Nefes vererek kolları yukarı it (dirsekleri tamamen kilitleme), kontrollü indir."
        },
        {
            id: "bicep_curl",
            name: "Bicep Curl (Dambıl / Makine)",
            target: "3 set × 12 tekrar",
            muscle: "Ön Kol",
            howTo: "Dirseklerini vücuduna yapışık tut. Sadece ön kolunu bükerek ağırlığı omuzuna doğru kaldır, sallanma."
        },
        {
            id: "tricep_pushdown",
            name: "Tricep Pushdown (Kablo)",
            target: "3 set × 12 tekrar",
            muscle: "Arka Kol",
            howTo: "Kablo makinesinin önünde dik dur, dirseklerini yanlarına kilitle. Halatı veya barı aşağı doğru itip arka kolunu sık."
        }
    ],
    lower: [
        {
            id: "leg_press",
            name: "Leg Press",
            target: "3 set × 10-12 tekrar",
            muscle: "Tüm Bacak",
            howTo: "Ayaklarını platforma omuz genişliğinde koy. Platformu iterken dizlerini tam kilitleme, indirirken dizlerin göğsüne yaklaşsın ama belin kalkmasın."
        },
        {
            id: "leg_curl",
            name: "Leg Curl",
            target: "3 set × 12 tekrar",
            muscle: "Arka Bacak",
            howTo: "Yastığı topuklarının hemen üstüne ayarla. Bacaklarını kontrollü şekilde aşağı/geriye bük ve yavaşça bırak."
        },
        {
            id: "leg_extension",
            name: "Leg Extension",
            target: "3 set × 12 tekrar",
            muscle: "Ön Bacak",
            howTo: "Diz kapağın makinenin dönüş ekseniyle hizalı olsun. Bacaklarını yukarı düzleştir, üstte 1 saniye bekle ve indir."
        },
        {
            id: "calf_raise",
            name: "Calf Raise",
            target: "3 set × 15 tekrar",
            muscle: "Baldır",
            howTo: "Parmak uçlarında yükselip en üstte baldırını sık, ardından topuklarını yavaşça aşağı indir."
        },
        {
            id: "plank",
            name: "Plank",
            target: "3 set × 30 sn",
            muscle: "Karın / Core",
            howTo: "Ön kolların yerde, vücudun baştan topuğa dümdüz olsun. Kalçanı düşürme veya havaya kaldırma, karnını sıkı tut."
        }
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
            value="${savedWeight}" onchange="saveWeight('${ex.id}', this.value)" />
        </div>
      </div>`;
        })
        .join("");
}

function saveWeight(id, val) {
    localStorage.setItem(`weight_${id}`, val);
}

function toggleExerciseDone(id, checkbox) {
    localStorage.setItem(`done_${id}_${TODAY}`, checkbox.checked);
    checkbox.closest(".exercise-card").classList.toggle("done", checkbox.checked);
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