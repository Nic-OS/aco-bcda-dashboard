const seedPatients = [
  {
    id: 1,
    name: "Martha Lewis",
    mbi: "1EG4-TE5-MK73",
    age: 78,
    provider: "Dr. Alicia Chen",
    cohort: "High Risk",
    serviceLine: "Cardiology",
    conditions: ["CHF", "CKD", "Diabetes"],
    cost: 68420,
    pmpm: 5702,
    hcc: 2.84,
    hccCapture: 0.91,
    ed: 4,
    ip: 3,
    snf: 18,
    quality: 64,
    risk: "High",
    gaps: ["Medication reconciliation", "A1c control", "Post-discharge visit"],
    closedGaps: ["Statin adherence"],
    claims: [
      ["2026-04", "Inpatient CHF exacerbation", 18240],
      ["2026-03", "Cardiology office", 420],
      ["2026-02", "Part D fill", 316],
    ],
  },
  {
    id: 2,
    name: "Robert Alvarez",
    mbi: "7QF2-MR9-AW16",
    age: 73,
    provider: "Dr. Alicia Chen",
    cohort: "Rising Risk",
    serviceLine: "Primary Care",
    conditions: ["COPD", "Hypertension"],
    cost: 31950,
    pmpm: 2663,
    hcc: 1.73,
    hccCapture: 0.82,
    ed: 3,
    ip: 1,
    snf: 0,
    quality: 71,
    risk: "Rising",
    gaps: ["Spirometry follow-up", "Annual wellness visit"],
    closedGaps: ["BP control"],
    claims: [
      ["2026-04", "ED respiratory symptoms", 2310],
      ["2026-03", "Pulmonology office", 390],
      ["2026-02", "DME oxygen supplies", 820],
    ],
  },
  {
    id: 3,
    name: "Eleanor Price",
    mbi: "3MK6-PT2-YD51",
    age: 81,
    provider: "Dr. Marcus Reed",
    cohort: "High Risk",
    serviceLine: "Nephrology",
    conditions: ["ESRD", "Anemia", "Diabetes"],
    cost: 92410,
    pmpm: 7701,
    hcc: 3.31,
    hccCapture: 0.95,
    ed: 2,
    ip: 2,
    snf: 31,
    quality: 68,
    risk: "High",
    gaps: ["Nephropathy documentation", "Readmission review"],
    closedGaps: ["Flu vaccine", "Depression screening"],
    claims: [
      ["2026-04", "Dialysis facility", 8640],
      ["2026-04", "SNF after acute stay", 12100],
      ["2026-03", "Part D fill", 577],
    ],
  },
  {
    id: 4,
    name: "Gloria Bennett",
    mbi: "8LP1-CJ4-NA22",
    age: 69,
    provider: "Dr. Nina Patel",
    cohort: "Stable",
    serviceLine: "Primary Care",
    conditions: ["Diabetes", "Obesity"],
    cost: 12880,
    pmpm: 1073,
    hcc: 1.21,
    hccCapture: 0.77,
    ed: 1,
    ip: 0,
    snf: 0,
    quality: 88,
    risk: "Stable",
    gaps: ["Retinal exam"],
    closedGaps: ["A1c screening", "Kidney health evaluation"],
    claims: [
      ["2026-04", "Primary care office", 230],
      ["2026-03", "Endocrinology office", 310],
      ["2026-02", "Part D fill", 144],
    ],
  },
  {
    id: 5,
    name: "James Wallace",
    mbi: "5RT8-FD3-KL09",
    age: 76,
    provider: "Dr. Marcus Reed",
    cohort: "Rising Risk",
    serviceLine: "Orthopedics",
    conditions: ["Osteoarthritis", "Falls"],
    cost: 27560,
    pmpm: 2297,
    hcc: 1.38,
    hccCapture: 0.69,
    ed: 2,
    ip: 1,
    snf: 12,
    quality: 73,
    risk: "Rising",
    gaps: ["Fall risk plan", "Bone density screening"],
    closedGaps: ["Medication review"],
    claims: [
      ["2026-04", "ED fall evaluation", 1870],
      ["2026-03", "SNF rehab", 6840],
      ["2026-02", "Orthopedics office", 370],
    ],
  },
  {
    id: 6,
    name: "Linda Morgan",
    mbi: "9YT3-RB7-QV44",
    age: 72,
    provider: "Dr. Omar Hassan",
    cohort: "Stable",
    serviceLine: "Cardiology",
    conditions: ["CAD", "Hypertension"],
    cost: 18490,
    pmpm: 1541,
    hcc: 1.44,
    hccCapture: 0.86,
    ed: 0,
    ip: 0,
    snf: 0,
    quality: 92,
    risk: "Stable",
    gaps: [],
    closedGaps: ["Statin adherence", "BP control", "Annual wellness visit"],
    claims: [
      ["2026-04", "Cardiology office", 405],
      ["2026-03", "Stress test", 920],
      ["2026-02", "Part D fill", 184],
    ],
  },
  {
    id: 7,
    name: "Henry Brooks",
    mbi: "4AV6-XW1-DE88",
    age: 84,
    provider: "Dr. Nina Patel",
    cohort: "High Risk",
    serviceLine: "Primary Care",
    conditions: ["Dementia", "CHF", "Frailty"],
    cost: 71680,
    pmpm: 5973,
    hcc: 2.72,
    hccCapture: 0.74,
    ed: 5,
    ip: 2,
    snf: 24,
    quality: 59,
    risk: "High",
    gaps: ["Advance care planning", "Caregiver assessment", "Transitions visit"],
    closedGaps: ["Medication reconciliation"],
    claims: [
      ["2026-04", "Inpatient pneumonia", 21900],
      ["2026-03", "Home health episode", 2940],
      ["2026-02", "ED altered mental status", 2860],
    ],
  },
  {
    id: 8,
    name: "Patricia Singh",
    mbi: "2FH5-KN8-PL03",
    age: 67,
    provider: "Dr. Omar Hassan",
    cohort: "Rising Risk",
    serviceLine: "Endocrinology",
    conditions: ["Diabetes", "CKD"],
    cost: 24430,
    pmpm: 2036,
    hcc: 1.66,
    hccCapture: 0.81,
    ed: 1,
    ip: 1,
    snf: 0,
    quality: 76,
    risk: "Rising",
    gaps: ["A1c control", "Kidney health evaluation"],
    closedGaps: ["Retinal exam"],
    claims: [
      ["2026-04", "Observation stay", 5600],
      ["2026-03", "Endocrinology office", 305],
      ["2026-02", "Part D fill", 221],
    ],
  },
  {
    id: 9,
    name: "Frank Coleman",
    mbi: "6NC9-ZR2-BQ70",
    age: 79,
    provider: "Dr. Lena Ortiz",
    cohort: "High Risk",
    serviceLine: "Oncology",
    conditions: ["Cancer", "Anemia"],
    cost: 84220,
    pmpm: 7018,
    hcc: 2.93,
    hccCapture: 0.89,
    ed: 2,
    ip: 2,
    snf: 6,
    quality: 70,
    risk: "High",
    gaps: ["Palliative care consult", "Pain assessment"],
    closedGaps: ["Depression screening"],
    claims: [
      ["2026-04", "Oncology infusion", 14400],
      ["2026-03", "Inpatient neutropenia", 26300],
      ["2026-02", "Part D specialty fill", 4110],
    ],
  },
  {
    id: 10,
    name: "Diane Foster",
    mbi: "7DK1-VP5-TW61",
    age: 70,
    provider: "Dr. Lena Ortiz",
    cohort: "Stable",
    serviceLine: "Primary Care",
    conditions: ["Hypertension", "Depression"],
    cost: 9650,
    pmpm: 804,
    hcc: 0.94,
    hccCapture: 0.72,
    ed: 0,
    ip: 0,
    snf: 0,
    quality: 90,
    risk: "Stable",
    gaps: ["Depression remission follow-up"],
    closedGaps: ["Annual wellness visit", "BP control"],
    claims: [
      ["2026-04", "Primary care office", 218],
      ["2026-03", "Behavioral health", 185],
      ["2026-02", "Part D fill", 92],
    ],
  },
];

const monthlyTrend = [
  ["Nov", 1042, 318, 76],
  ["Dec", 1094, 341, 74],
  ["Jan", 1168, 356, 72],
  ["Feb", 1121, 332, 75],
  ["Mar", 1079, 311, 78],
  ["Apr", 1014, 284, 81],
];

let patients = buildMediumAcoDataset(seedPatients, 850);

function buildMediumAcoDataset(sourceRows, size) {
  const firstNames = [
    "Mary",
    "John",
    "Barbara",
    "William",
    "Nancy",
    "Charles",
    "Susan",
    "Joseph",
    "Betty",
    "Thomas",
    "Karen",
    "George",
    "Donna",
    "Richard",
    "Carol",
    "Edward",
  ];
  const lastNames = [
    "Anderson",
    "Taylor",
    "Martinez",
    "Jackson",
    "White",
    "Harris",
    "Clark",
    "Lewis",
    "Walker",
    "Hall",
    "Allen",
    "Young",
    "King",
    "Wright",
    "Scott",
    "Torres",
  ];
  const providers = [
    "Dr. Alicia Chen",
    "Dr. Marcus Reed",
    "Dr. Nina Patel",
    "Dr. Omar Hassan",
    "Dr. Lena Ortiz",
    "Dr. Priya Raman",
    "Dr. Samuel Blake",
    "Dr. Grace Kim",
    "Dr. Andre Miller",
    "Dr. Sofia Rivera",
    "Dr. Helen Walsh",
    "Dr. Jamal Carter",
  ];
  const serviceLines = [
    "Primary Care",
    "Cardiology",
    "Endocrinology",
    "Nephrology",
    "Pulmonology",
    "Oncology",
    "Orthopedics",
  ];
  const conditionSets = [
    ["Diabetes", "Hypertension"],
    ["CHF", "CKD", "Diabetes"],
    ["COPD", "Hypertension"],
    ["CAD", "Hyperlipidemia"],
    ["Frailty", "Falls"],
    ["Cancer", "Anemia"],
    ["Dementia", "Depression"],
    ["ESRD", "Anemia", "Diabetes"],
  ];

  return Array.from({ length: size }, (_, index) => {
    const base = sourceRows[index % sourceRows.length];
    const riskCycle = index % 10;
    const risk = riskCycle < 2 ? "High" : riskCycle < 5 ? "Rising" : "Stable";
    const riskMultiplier = risk === "High" ? 1.55 : risk === "Rising" ? 0.92 : 0.46;
    const variation = 0.82 + ((index * 37) % 41) / 100;
    const conditions = conditionSets[index % conditionSets.length];
    const cost = Math.round(base.cost * riskMultiplier * variation);
    const ed = Math.max(0, Math.round(base.ed * riskMultiplier + (index % 3) - 1));
    const ip = Math.max(0, Math.round(base.ip * riskMultiplier + (index % 4 === 0 ? 1 : 0) - 1));
    const quality = Math.max(
      48,
      Math.min(96, Math.round(base.quality + (risk === "Stable" ? 8 : risk === "High" ? -7 : 1) + (index % 9) - 4)),
    );
    const hcc = Math.max(0.72, Number((base.hcc * riskMultiplier * (0.8 + (index % 8) / 20)).toFixed(2)));
    const hccCapture = Math.max(0.58, Math.min(0.96, base.hccCapture - (risk === "High" ? 0.06 : 0) + (index % 7) / 100));
    const member = index + 1;

    return {
      ...base,
      id: member,
      name: `${firstNames[index % firstNames.length]} ${lastNames[(index * 7) % lastNames.length]}`,
      mbi: `${(index % 9) + 1}${lastNames[index % lastNames.length].slice(0, 2).toUpperCase()}${member.toString().padStart(4, "0")}`,
      age: 66 + (index % 24),
      provider: providers[index % providers.length],
      cohort: risk === "High" ? "High Risk" : risk === "Rising" ? "Rising Risk" : "Stable",
      serviceLine: serviceLines[(index + base.serviceLine.length) % serviceLines.length],
      conditions,
      cost,
      pmpm: Math.round(cost / 12),
      hcc,
      hccCapture,
      ed,
      ip,
      snf: Math.max(0, Math.round(base.snf * riskMultiplier * variation)),
      quality,
      risk,
      gaps: base.gaps.slice(0, risk === "Stable" ? 1 : risk === "High" ? 3 : 2),
      closedGaps: base.closedGaps,
      claims: buildSyntheticClaims(base, member, cost, ed, ip),
    };
  });
}

function buildSyntheticClaims(base, member, cost, ed, ip) {
  const months = ["2026-04", "2026-03", "2026-02", "2026-01"];
  const coreClaim = ip > 0 ? "Institutional inpatient EOB" : ed > 0 ? "Professional ED EOB" : "Professional office EOB";
  return months.slice(0, 3).map((month, index) => [
    month,
    index === 0 ? coreClaim : base.claims[index % base.claims.length][1],
    Math.max(90, Math.round((cost / (index + 4)) * (0.04 + ((member + index) % 5) / 100))),
  ]);
}

const state = {
  cohort: "All",
  provider: "All providers",
  serviceLine: "All service lines",
  query: "",
  selectedId: 1,
  sortBy: "risk",
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("en-US");

const cohortOptions = ["All", "High Risk", "Rising Risk", "Stable"];

function unique(key) {
  return [...new Set(patients.map((patient) => patient[key]))].sort();
}

function initControls() {
  const cohortFilter = document.querySelector("#cohortFilter");
  cohortFilter.innerHTML = cohortOptions
    .map(
      (cohort) =>
        `<button class="segment-button ${cohort === state.cohort ? "active" : ""}" data-cohort="${cohort}" type="button">${cohort}</button>`,
    )
    .join("");

  cohortFilter.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    state.cohort = button.dataset.cohort;
    render();
  });

  const providerFilter = document.querySelector("#providerFilter");
  providerFilter.innerHTML = ["All providers", ...unique("provider")]
    .map((provider) => `<option>${provider}</option>`)
    .join("");
  providerFilter.addEventListener("change", (event) => {
    state.provider = event.target.value;
    render();
  });

  const serviceFilter = document.querySelector("#serviceFilter");
  serviceFilter.innerHTML = ["All service lines", ...unique("serviceLine")]
    .map((serviceLine) => `<option>${serviceLine}</option>`)
    .join("");
  serviceFilter.addEventListener("change", (event) => {
    state.serviceLine = event.target.value;
    render();
  });

  document.querySelector("#patientSearch").addEventListener("input", (event) => {
    state.query = event.target.value.trim().toLowerCase();
    render();
  });

  document.querySelector("#sortToggle").addEventListener("click", () => {
    state.sortBy = state.sortBy === "risk" ? "cost" : "risk";
    render();
  });
}

function filteredPatients() {
  return patients.filter((patient) => {
    const cohortMatch = state.cohort === "All" || patient.cohort === state.cohort;
    const providerMatch =
      state.provider === "All providers" || patient.provider === state.provider;
    const serviceMatch =
      state.serviceLine === "All service lines" || patient.serviceLine === state.serviceLine;
    const haystack = `${patient.name} ${patient.mbi} ${patient.conditions.join(" ")}`.toLowerCase();
    return cohortMatch && providerMatch && serviceMatch && haystack.includes(state.query);
  });
}

function summarize(rows) {
  const count = rows.length || 1;
  const totalCost = rows.reduce((sum, patient) => sum + patient.cost, 0);
  const totalEd = rows.reduce((sum, patient) => sum + patient.ed, 0);
  const totalIp = rows.reduce((sum, patient) => sum + patient.ip, 0);
  const avgHcc = rows.reduce((sum, patient) => sum + patient.hcc, 0) / count;
  const avgQuality = rows.reduce((sum, patient) => sum + patient.quality, 0) / count;
  const avgCapture = rows.reduce((sum, patient) => sum + patient.hccCapture, 0) / count;

  return {
    count: rows.length,
    totalCost,
    pmpm: totalCost / count / 12,
    edRate: (totalEd / count) * 1000,
    ipRate: (totalIp / count) * 1000,
    avgHcc,
    avgQuality,
    avgCapture,
  };
}

function riskRank(patient) {
  return { High: 3, Rising: 2, Stable: 1 }[patient.risk];
}

function renderKpis(rows) {
  const summary = summarize(rows);
  const kpis = [
    ["Attributed lives", number.format(summary.count), "+4.8%", "good", "vs PY baseline"],
    ["Total cost", currency.format(summary.totalCost), "-6.2%", "good", "rolling 12 months"],
    ["Cost PMPM", currency.format(summary.pmpm), "-$84", "good", "benchmark variance"],
    ["ED visits / 1k", number.format(Math.round(summary.edRate)), "-11.7%", "good", "avoidable use"],
    ["Quality score", `${Math.round(summary.avgQuality)}%`, "+5.1 pts", "warn", "weighted measures"],
  ];

  document.querySelector("#kpiGrid").innerHTML = kpis
    .map(
      ([label, value, delta, tone, foot]) => `
        <article class="kpi-card">
          <div class="kpi-label">${label}</div>
          <div class="kpi-value">${value}</div>
          <div class="kpi-foot">
            <span>${foot}</span>
            <span class="delta ${tone}">${delta}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderTrendChart(rows) {
  const summary = summarize(rows);
  const adjusted = monthlyTrend.map(([label, pmpm, ed, quality], index) => {
    const filterFactor = summary.count ? summary.pmpm / 3000 : 0.8;
    return [
      label,
      Math.round(pmpm * Math.max(0.62, Math.min(1.5, filterFactor))),
      Math.round(ed * Math.max(0.65, Math.min(1.35, summary.edRate / 240 || 0.8))),
      Math.round(quality + (summary.avgQuality - 76) * 0.45 + index * 0.6),
    ];
  });

  const width = 760;
  const height = 300;
  const pad = { top: 18, right: 28, bottom: 34, left: 54 };
  const x = (index) => pad.left + (index * (width - pad.left - pad.right)) / (adjusted.length - 1);
  const scale = (value, min, max) =>
    height - pad.bottom - ((value - min) / (max - min)) * (height - pad.top - pad.bottom);
  const pmpmValues = adjusted.map((item) => item[1]);
  const edValues = adjusted.map((item) => item[2]);
  const qualityValues = adjusted.map((item) => item[3]);
  const linePath = (values, min, max) =>
    values
      .map((value, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${scale(value, min, max)}`)
      .join(" ");
  const dots = (values, min, max, color) =>
    values
      .map((value, index) => `<circle cx="${x(index)}" cy="${scale(value, min, max)}" r="4" fill="${color}" />`)
      .join("");

  document.querySelector("#trendChart").innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img">
      ${[0, 1, 2, 3].map((row) => {
        const y = pad.top + row * ((height - pad.top - pad.bottom) / 3);
        return `<line class="chart-grid" x1="${pad.left}" x2="${width - pad.right}" y1="${y}" y2="${y}" />`;
      }).join("")}
      <path d="${linePath(pmpmValues, 650, 7200)}" fill="none" stroke="#0f766e" stroke-width="4" stroke-linecap="round" />
      <path d="${linePath(edValues, 0, 820)}" fill="none" stroke="#b7791f" stroke-width="4" stroke-linecap="round" />
      <path d="${linePath(qualityValues, 50, 96)}" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />
      ${dots(pmpmValues, 650, 7200, "#0f766e")}
      ${dots(edValues, 0, 820, "#b7791f")}
      ${dots(qualityValues, 50, 96, "#2563eb")}
      ${adjusted.map((item, index) => `<text class="axis-label" x="${x(index)}" y="${height - 10}" text-anchor="middle">${item[0]}</text>`).join("")}
      <text class="axis-label" x="8" y="24">PMPM</text>
      <text class="axis-label" x="${width - 58}" y="24">Rate / %</text>
    </svg>
  `;
}

function renderHcc(rows) {
  const summary = summarize(rows);
  const capture = Math.round(summary.avgCapture * 100);
  const circumference = 2 * Math.PI * 72;
  const offset = circumference * (1 - capture / 100);

  document.querySelector("#hccChart").innerHTML = `
    <svg viewBox="0 0 190 190" width="210" height="210" role="img">
      <circle cx="95" cy="95" r="72" fill="none" stroke="#edf2f0" stroke-width="18" />
      <circle cx="95" cy="95" r="72" fill="none" stroke="#0f766e" stroke-width="18"
        stroke-linecap="round" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
        transform="rotate(-90 95 95)" />
      <text x="95" y="90" text-anchor="middle" font-size="34" font-weight="850" fill="#18211f">${capture}%</text>
      <text x="95" y="115" text-anchor="middle" font-size="12" font-weight="800" fill="#63716d">HCC capture</text>
    </svg>
  `;

  document.querySelector("#hccStack").innerHTML = [
    ["Avg HCC RAF", summary.avgHcc.toFixed(2)],
    ["Open suspecting gaps", rows.reduce((sum, patient) => sum + patient.gaps.length, 0)],
    ["Documented conditions", rows.reduce((sum, patient) => sum + patient.conditions.length, 0)],
  ]
    .map(([label, value]) => `<div class="stack-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}

function renderProviderBars(rows) {
  const providers = unique("provider").map((provider) => {
    const providerRows = rows.filter((patient) => patient.provider === provider);
    const sourceRows = providerRows.length ? providerRows : patients.filter((patient) => patient.provider === provider);
    const summary = summarize(sourceRows);
    return {
      provider,
      score: Math.round(summary.avgQuality - summary.pmpm / 220 + summary.avgCapture * 16),
      pmpm: summary.pmpm,
      quality: summary.avgQuality,
    };
  });

  const maxScore = Math.max(...providers.map((item) => item.score), 1);
  document.querySelector("#providerBars").innerHTML = providers
    .sort((a, b) => b.score - a.score)
    .map(
      (item) => `
        <div class="provider-row">
          <div class="provider-meta">
            <strong>${item.provider}</strong>
            <span>${Math.max(item.score, 0)} index · ${currency.format(item.pmpm)} PMPM</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width: ${Math.max(8, (item.score / maxScore) * 100)}%"></div></div>
        </div>
      `,
    )
    .join("");
}

function renderTable(rows) {
  const sorted = [...rows].sort((a, b) => {
    if (state.sortBy === "cost") return b.cost - a.cost;
    return riskRank(b) - riskRank(a) || b.cost - a.cost;
  });

  if (!sorted.find((patient) => patient.id === state.selectedId)) {
    state.selectedId = sorted[0]?.id ?? patients[0].id;
  }

  document.querySelector("#patientTable").innerHTML = sorted
    .map(
      (patient) => `
        <tr class="${patient.id === state.selectedId ? "selected" : ""}" data-id="${patient.id}">
          <td>
            <div class="patient-name">
              <strong>${patient.name}</strong>
              <span>${patient.age} · ${patient.mbi}</span>
            </div>
          </td>
          <td>${patient.provider}</td>
          <td>${currency.format(patient.cost)}</td>
          <td>${patient.hcc.toFixed(2)}</td>
          <td>${patient.ip}</td>
          <td>${patient.ed}</td>
          <td>${patient.quality}%</td>
          <td><span class="risk-pill risk-${patient.risk.toLowerCase()}">${patient.risk}</span></td>
        </tr>
      `,
    )
    .join("");

  document.querySelector("#patientTable").onclick = (event) => {
    const row = event.target.closest("tr");
    if (!row) return;
    state.selectedId = Number(row.dataset.id);
    render();
  };
}

function renderPatientDetail() {
  const patient = patients.find((item) => item.id === state.selectedId) || patients[0];
  document.querySelector("#patientDetail").innerHTML = `
    <div class="detail-hero">
      <div class="detail-title">
        <div>
          <p class="eyebrow">Patient detail</p>
          <h2>${patient.name}</h2>
        </div>
        <span class="risk-pill risk-${patient.risk.toLowerCase()}">${patient.risk}</span>
      </div>
      <div class="condition-list">
        ${patient.conditions.map((condition) => `<span class="tag">${condition}</span>`).join("")}
      </div>
    </div>

    <div class="detail-grid">
      <div class="detail-metric"><span>Total cost</span><strong>${currency.format(patient.cost)}</strong></div>
      <div class="detail-metric"><span>Cost PMPM</span><strong>${currency.format(patient.pmpm)}</strong></div>
      <div class="detail-metric"><span>HCC RAF</span><strong>${patient.hcc.toFixed(2)}</strong></div>
      <div class="detail-metric"><span>Utilization</span><strong>${patient.ip} IP · ${patient.ed} ED</strong></div>
      <div class="detail-metric"><span>SNF days</span><strong>${patient.snf}</strong></div>
      <div class="detail-metric"><span>Quality</span><strong>${patient.quality}%</strong></div>
    </div>

    <h3>Quality and HCC Actions</h3>
    <div class="gap-list">
      ${patient.gaps.map((gap) => `<div class="gap-item"><span>${gap}</span><strong>Open</strong></div>`).join("")}
      ${patient.closedGaps.map((gap) => `<div class="gap-item closed"><span>${gap}</span><strong>Closed</strong></div>`).join("")}
    </div>

    <h3 style="margin-top: 18px;">Recent BCDA EOB Activity</h3>
    <div class="claim-feed">
      ${patient.claims
        .map(
          ([month, claim, amount]) => `
            <div class="claim-line">
              <span>${month}</span>
              <strong>${claim}</strong>
              <span>${currency.format(amount)}</span>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

async function hydrateFromBcdaProxy() {
  if (window.location.protocol === "file:") return;

  try {
    const response = await fetch("/api/dashboard");
    if (!response.ok) {
      document.querySelector(".sync-panel span").textContent =
        `Synthetic medium ACO · ${number.format(patients.length)} beneficiaries`;
      return;
    }

    const payload = await response.json();
    if (!Array.isArray(payload.patients) || payload.patients.length === 0) return;

    patients = payload.patients;
    document.querySelector(".sync-panel span").textContent =
      `${payload.source || "BCDA"} · ${number.format(patients.length)} beneficiaries`;
  } catch {
    document.querySelector(".sync-panel span").textContent =
      `Synthetic medium ACO · ${number.format(patients.length)} beneficiaries`;
  }
}

function render() {
  document.querySelectorAll(".segment-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.cohort === state.cohort);
  });

  const rows = filteredPatients();
  renderKpis(rows);
  renderTrendChart(rows);
  renderHcc(rows);
  renderProviderBars(rows);
  renderTable(rows);
  renderPatientDetail();
}

async function boot() {
  await hydrateFromBcdaProxy();
  initControls();
  render();
}

boot();
