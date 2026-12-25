const ICONS = {
    chest_press: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="12" width="10" height="34" rx="3"/><line x1="24" y1="34" x2="42" y2="34"/><line x1="18" y1="46" x2="18" y2="54"/><line x1="38" y1="34" x2="38" y2="54"/><path d="M24 22h18l8-4M42 22v10M50 18v12"/></svg>`,
    lat_pulldown: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="32" y1="8" x2="32" y2="18"/><path d="M12 20c8-4 32-4 40 0"/><line x1="12" y1="20" x2="10" y2="25"/><line x1="52" y1="20" x2="54" y2="25"/><rect x="22" y="42" width="20" height="6" rx="2"/><line x1="32" y1="48" x2="32" y2="56"/><line x1="20" y1="34" x2="44" y2="34"/></svg>`,
    shoulder_press: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="26" y="18" width="12" height="26" rx="3"/><line x1="20" y1="44" x2="44" y2="44"/><line x1="32" y1="44" x2="32" y2="54"/><path d="M26 24H14V12M38 24h12V12"/></svg>`,
    bicep_curl: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="14" y1="32" x2="50" y2="32"/><rect x="10" y="20" width="8" height="24" rx="2"/><rect x="46" y="20" width="8" height="24" rx="2"/><rect x="6" y="24" width="4" height="16" rx="1"/><rect x="54" y="24" width="4" height="16" rx="1"/></svg>`,
    tricep_pushdown: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="32" y1="8" x2="32" y2="28"/><path d="M32 28L18 46M32 28l14 18"/><circle cx="18" cy="48" r="3"/><circle cx="46" cy="48" r="3"/><line x1="18" y1="8" x2="46" y2="8"/></svg>`,
    leg_press: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 46l18-16M10 38l8-10"/><line x1="10" y1="50" x2="54" y2="50"/><line x1="48" y1="14" x2="40" y2="36"/><line x1="30" y1="30" x2="44" y2="26"/></svg>`,
    leg_curl: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="28" width="30" height="8" rx="3"/><line x1="18" y1="36" x2="18" y2="52"/><line x1="36" y1="36" x2="36" y2="52"/><path d="M42 32h8l4 14"/><circle cx="54" cy="46" r="4"/></svg>`,
    leg_extension: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="14" width="8" height="26" rx="2"/><line x1="22" y1="36" x2="42" y2="36"/><line x1="20" y1="40" x2="20" y2="54"/><path d="M42 36l6 14"/><circle cx="50" cy="48" r="4"/></svg>`,
    calf_raise: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="46" width="36" height="8" rx="2"/><path d="M24 46v-8l4-8h8l4 8v8"/><line x1="32" y1="12" x2="32" y2="24"/><path d="M27 17l5-5 5 5"/></svg>`,
    plank: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="46" x2="56" y2="46"/><circle cx="16" cy="28" r="4"/><path d="M20 30l28 6 4 10M20 30l-4 16h8"/></svg>`
};

const WORKOUTS = {
    upper: [
        { id: "chest_press", name: "Chest Press", muscle: "Göğüs & Arka Kol", startWeight: "20–30 kg", target: "3 set × 10–12 tekrar", kcal: 65, look: "Oturulan, önünde iki dikey tutamaç olan itiş makinesi.", howTo: "Sırtını yasla, tutamaçları göğüs hizana getir. Nefes vererek öne it, yavaşça bırak." },
        { id: "lat_pulldown", name: "Lat Pulldown", muscle: "Sırt", startWeight: "25–35 kg", target: "3 set × 10–12 tekrar", kcal: 65, look: "Üstte geniş kavisli demir bar sarkan oturulan çekiş istasyonu.", howTo: "Barı geniş tut, dizlerini mindere sabitle, dik durarak üst göğsüne çek." },
        { id: "shoulder_press", name: "Shoulder Press", muscle: "Omuz", startWeight: "15–20 kg", target: "3 set × 10–12 tekrar", kcal: 55, look: "Oturulan, omuz hizasında iki tutamacı yukarı ittiğin makine.", howTo: "Sırtını tam yasla. Kolları yukarı it (dirsekleri tam kilitleme), kontrollü indir." },
        { id: "bicep_curl", name: "Bicep Curl", muscle: "Ön Kol", startWeight: "5–7.5 kg (tek)", target: "3 set × 12 tekrar", kcal: 40, look: "Dambıl sehpasında veya kabloda yapılan ön kol bükme.", howTo: "Dirseklerini gövdene yapışık tut. Sadece ön kolunu bükerek kaldır, sallanma." },
        { id: "tricep_pushdown", name: "Tricep Pushdown", muscle: "Arka Kol", startWeight: "15–20 kg", target: "3 set × 12 tekrar", kcal: 40, look: "Yüksek kablo makinesine takılı halat veya kısa düz bar.", howTo: "Dik dur, dirseklerini yanlarına kilitle. Halatı aşağı itip arka kolunu sık." }
    ],
    lower: [
        { id: "leg_press", name: "Leg Press", muscle: "Tüm Bacak", startWeight: "40–60 kg", target: "3 set × 10–12 tekrar", kcal: 90, look: "Eğimli oturulan, ayaklarınla geniş bir plakayı ittiğin büyük makine.", howTo: "Ayaklarını omuz genişliğinde koy. Dizlerini tam kilitleme, belini minderde tut." },
        { id: "leg_curl", name: "Leg Curl", muscle: "Arka Bacak", startWeight: "20–30 kg", target: "3 set × 12 tekrar", kcal: 55, look: "Oturarak veya yüzüstü topuklarla yastığı çektiğin makine.", howTo: "Yastığı topuklarının hemen üstüne ayarla. Kontrollü bük ve yavaşça bırak." },
        { id: "leg_extension", name: "Leg Extension", muscle: "Ön Bacak", startWeight: "20–30 kg", target: "3 set × 12 tekrar", kcal: 55, look: "Oturarak kaval kemiklerinle silindir yastığı yukarı kaldırdığın makine.", howTo: "Diz kapağın makine ekseniyle hizalı olsun. Yukarı kaldır, 1 sn bekle ve indir." },
        { id: "calf_raise", name: "Calf Raise", muscle: "Baldır", startWeight: "Vücut / 20 kg", target: "3 set × 15 tekrar", kcal: 35, look: "Parmak ucunda yükseldiğin makine veya serbest basamak.", howTo: "Parmak uçlarında yüksel, üstte baldırını sık, topuklarını yavaşça indir." },
        { id: "plank", name: "Plank", muscle: "Karın / Core", startWeight: "Vücut ağırlığı", target: "3 set × 30 sn", kcal: 30, look: "Alet yok; sadece spor matı (minder).", howTo: "Ön kollar yerde, vücut baştan topuğa düz. Kalçanı düşürme, karnını sık." }
    ]
};

const SCHEDULE = [
    { date: "2026-12-26", label: "26 Ara Cmt", type: "upper", title: "Üst Vücut", focus: "Makinelere alışma, hafif kilo" },
    { date: "2026-12-27", label: "27 Ara Paz", type: "rest", title: "Dinlenme", focus: "Toparlanma günü" },
    { date: "2026-12-28", label: "28 Ara Pzt", type: "lower", title: "Alt Vücut", focus: "Bacak makinelerini tanıma" },
    { date: "2026-12-29", label: "29 Ara Sal", type: "active", title: "Aktif Dinlenme", focus: "30 dk yürüyüş" },
    { date: "2026-12-30", label: "30 Ara Çar", type: "upper", title: "Üst Vücut", focus: "Formu bozmadan 12 tekrar" },
    { date: "2026-12-31", label: "31 Ara Per", type: "rest", title: "Dinlenme", focus: "Toparlanma günü" },
    { date: "2027-01-01", label: "1 Oca Cum", type: "lower", title: "Alt Vücut", focus: "Leg Press'te kontrol" },
    { date: "2027-01-02", label: "2 Oca Cmt", type: "active", title: "Aktif Dinlenme", focus: "35 dk yürüyüş" },
    { date: "2027-01-03", label: "3 Oca Paz", type: "rest", title: "Dinlenme", focus: "İlk hafta tartı kontrolü" },
    { date: "2027-01-04", label: "4 Oca Pzt", type: "upper", title: "Üst Vücut", focus: "Rahat alette +2.5/5 kg" },
    { date: "2027-01-05", label: "5 Oca Sal", type: "lower", title: "Alt Vücut", focus: "Plank 35 sn hedefi" },
    { date: "2027-01-06", label: "6 Oca Çar", type: "active", title: "Aktif Dinlenme", focus: "35 dk yürüyüş" },
    { date: "2027-01-07", label: "7 Oca Per", type: "upper", title: "Üst Vücut", focus: "Set arası 60–90 sn dinlenme" },
    { date: "2027-01-08", label: "8 Oca Cum", type: "lower", title: "Alt Vücut", focus: "Eğimli yürüyüş 20 dk" },
    { date: "2027-01-09", label: "9 Oca Cmt", type: "active", title: "Aktif Dinlenme", focus: "Esneme + yürüyüş" },
    { date: "2027-01-10", label: "10 Oca Paz", type: "rest", title: "Dinlenme", focus: "2. hafta tartı kontrolü" },
    { date: "2027-01-11", label: "11 Oca Pzt", type: "upper", title: "Üst Vücut", focus: "Kontrollü yavaş iniş" },
    { date: "2027-01-12", label: "12 Oca Sal", type: "lower", title: "Alt Vücut", focus: "Leg Press'te +5/10 kg" },
    { date: "2027-01-13", label: "13 Oca Çar", type: "active", title: "Aktif Dinlenme", focus: "40 dk yürüyüş" },
    { date: "2027-01-14", label: "14 Oca Per", type: "upper", title: "Üst Vücut", focus: "Tüm hareketlerde 12 tekrar" },
    { date: "2027-01-15", label: "15 Oca Cum", type: "lower", title: "Alt Vücut", focus: "Plank 40 sn hedefi" },
    { date: "2027-01-16", label: "16 Oca Cmt", type: "active", title: "Aktif Dinlenme", focus: "Esneme + yürüyüş" },
    { date: "2027-01-17", label: "17 Oca Paz", type: "rest", title: "Dinlenme", focus: "3. hafta tartı kontrolü" },
    { date: "2027-01-18", label: "18 Oca Pzt", type: "upper", title: "Üst Vücut", focus: "Güç artışı kontrolü" },
    { date: "2027-01-19", label: "19 Oca Sal", type: "lower", title: "Alt Vücut", focus: "Eğimli yürüyüş 20 dk (%8)" },
    { date: "2027-01-20", label: "20 Oca Çar", type: "active", title: "Aktif Dinlenme", focus: "40 dk yürüyüş" },
    { date: "2027-01-21", label: "21 Oca Per", type: "upper", title: "Üst Vücut", focus: "Temiz form, yüksek odak" },
    { date: "2027-01-22", label: "22 Oca Cum", type: "lower", title: "Alt Vücut", focus: "Bacaklarda kuvvet testi" },
    { date: "2027-01-23", label: "23 Oca Cmt", type: "active", title: "Aktif Dinlenme", focus: "40 dk yürüyüş" },
    { date: "2027-01-24", label: "24 Oca Paz", type: "rest", title: "Dinlenme", focus: "Son tartı öncesi dinlenme" },
    { date: "2027-01-25", label: "25 Oca Pzt", type: "upper", title: "Üst Vücut", focus: "Kapanış üst vücut seansı" },
    { date: "2027-01-26", label: "26 Oca Sal", type: "lower", title: "Alt Vücut", focus: "1. Ay sonu değerlendirme" }
];

const TODAY = new Date().toISOString().split("T")[0];
const DAILY_KCAL_GOAL = 500;
const CARDIO_KCAL_PER_MIN = 9.5;
let currentWorkoutType = "upper";
let restInterval = null;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("current-date").textContent = new Date().toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "short"
    });

    const todayPlan = SCHEDULE.find((d) => d.date === TODAY);
    if (todayPlan) {
        document.getElementById("today-plan-badge").textContent = todayPlan.title;
        document.getElementById("home-day-type").textContent = todayPlan.title;
        document.getElementById("home-day-focus").textContent = todayPlan.focus;
        if (todayPlan.type === "lower") currentWorkoutType = "lower";
    } else {
        document.getElementById("today-plan-badge").textContent = "26 Ara – 26 Oca";
        document.getElementById("home-day-type").textContent = "Hazırlık";
        document.getElementById("home-day-focus").textContent = "Program 26 Aralık'ta Üst Vücut ile başlıyor.";
    }

    selectWorkout(currentWorkoutType);
    renderSchedule();
    renderGuide();
    renderWeightLogs();
    updateCalorieUI();
});

function updateCalorieUI() {
    const all = [...WORKOUTS.upper, ...WORKOUTS.lower];
    const strengthKcal = all.reduce((sum, ex) => {
        return sum + (localStorage.getItem(`done_${ex.id}_${TODAY}`) === "true" ? ex.kcal : 0);
    }, 0);

    const cardioMins = parseInt(localStorage.getItem(`cardio_${TODAY}`) || "0", 10);
    const cardioKcal = Math.round(cardioMins * CARDIO_KCAL_PER_MIN);
    const total = strengthKcal + cardioKcal;

    document.getElementById("total-kcal").textContent = total;
    document.getElementById("home-strength-kcal").textContent = `${strengthKcal} kcal`;
    document.getElementById("home-cardio-kcal").textContent = `${cardioKcal} kcal`;
    document.getElementById("cardio-mins").textContent = cardioMins;

    const pct = Math.min(total / DAILY_KCAL_GOAL, 1);
    const circumference = 314.16;
    document.getElementById("kcal-ring").style.strokeDashoffset = circumference * (1 - pct);
}

function addCardio(mins) {
    const current = parseInt(localStorage.getItem(`cardio_${TODAY}`) || "0", 10);
    localStorage.setItem(`cardio_${TODAY}`, current + mins);
    updateCalorieUI();
}

function resetCardio() {
    localStorage.setItem(`cardio_${TODAY}`, 0);
    updateCalorieUI();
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
    localStorage.setItem("weight_logs", JSON.stringify(logs.slice(0, 10)));
    input.value = "";
    renderWeightLogs();
}

function renderWeightLogs() {
    const logs = JSON.parse(localStorage.getItem("weight_logs") || "[]");
    const el = document.getElementById("weight-history");
    el.innerHTML = logs.length
        ? logs.map((l) => `<div class="weight-log-item"><span>${l.date}</span><strong>${l.weight} kg</strong></div>`).join("")
        : `<div class="muted-small">Henüz kilo kaydı yok.</div>`;
}

function switchTab(tabName) {
    document.querySelectorAll(".tab-content").forEach((s) => s.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.getElementById(`tab-${tabName}`).classList.add("active");
    document.getElementById(`nav-${tabName}`).classList.add("active");
}

function goToWorkout() {
    switchTab("workout");
}

function selectWorkout(type) {
    currentWorkoutType = type;
    document.getElementById("btn-upper").classList.toggle("active", type === "upper");
    document.getElementById("btn-lower").classList.toggle("active", type === "lower");

    const list = document.getElementById("workout-list");
    list.innerHTML = WORKOUTS[type]
        .map((ex) => {
            const savedWeight = localStorage.getItem(`weight_${ex.id}`) || "";
            const done = localStorage.getItem(`done_${ex.id}_${TODAY}`) === "true";
            return `
      <div class="exercise-card ${done ? "done" : ""}">
        <div class="ex-main">
          <div class="machine-thumb">${ICONS[ex.id]}</div>
          <div class="ex-info">
            <div class="exercise-title">${ex.name}</div>
            <div class="exercise-sub">${ex.target} • ${ex.startWeight}</div>
            <div class="ex-kcal">~${ex.kcal} kcal</div>
          </div>
          <input type="checkbox" class="ex-check" ${done ? "checked" : ""}
            onchange="toggleExerciseDone('${ex.id}', this)" />
        </div>
        <div class="exercise-inputs">
          <label>Kullandığın Kilo (kg):</label>
          <input type="number" inputmode="decimal" placeholder="${ex.startWeight.split(' ')[0]}"
            value="${savedWeight}" onchange="localStorage.setItem('weight_${ex.id}', this.value)" />
        </div>
      </div>`;
        })
        .join("");
    updateWorkoutProgress();
}

function toggleExerciseDone(id, checkbox) {
    localStorage.setItem(`done_${id}_${TODAY}`, checkbox.checked);
    checkbox.closest(".exercise-card").classList.toggle("done", checkbox.checked);
    updateWorkoutProgress();
    updateCalorieUI();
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

function renderSchedule() {
    document.getElementById("schedule-list").innerHTML = SCHEDULE.map(
        (d) => `
    <div class="schedule-row ${d.date === TODAY ? "today" : ""}">
      <div class="sch-date">${d.label}</div>
      <div class="sch-info">
        <div class="sch-type">${d.title}</div>
        <div class="sch-focus">${d.focus}</div>
      </div>
      ${d.date === TODAY ? `<span class="badge-pill">Bugün</span>` : ""}
    </div>`
    ).join("");
}

function renderGuide() {
    const all = [...WORKOUTS.upper, ...WORKOUTS.lower];
    document.getElementById("guide-list").innerHTML = all
        .map(
            (ex) => `
      <div class="guide-card">
        <div class="guide-head">
          <div class="machine-thumb">${ICONS[ex.id]}</div>
          <div>
            <div class="exercise-title">${ex.name}</div>
            <div class="guide-badge">${ex.muscle}</div>
          </div>
        </div>
        <div class="guide-meta"><strong>Başlangıç:</strong> ${ex.startWeight} • ${ex.target} • ~${ex.kcal} kcal</div>
        <p class="guide-text"><strong>Salonda Tanıma:</strong> ${ex.look}</p>
        <p class="guide-text" style="margin-top:5px;"><strong>Yapılış:</strong> ${ex.howTo}</p>
      </div>`
        )
        .join("");
}