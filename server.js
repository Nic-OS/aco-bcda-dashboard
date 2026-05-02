const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const root = __dirname;
const port = Number(process.env.PORT || 5174);
const bcdaBaseUrl = process.env.BCDA_BASE_URL || "https://sandbox.bcda.cms.gov";
const maxPatients = Number(process.env.BCDA_MAX_PATIENTS || 1200);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

let cachedDashboard = null;
let cachedAt = 0;

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (url.pathname === "/api/dashboard") {
      const dashboard = await getDashboardData();
      sendJson(res, 200, dashboard);
      return;
    }

    const filePath = resolveStaticPath(url.pathname);
    if (!filePath) {
      sendText(res, 404, "Not found");
      return;
    }

    fs.createReadStream(filePath)
      .on("error", () => sendText(res, 500, "Unable to read file"))
      .pipe(res.writeHead(200, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" }));
  } catch (error) {
    sendJson(res, 500, { error: error.message });
  }
});

server.listen(port, () => {
  console.log(`ACO BCDA dashboard: http://localhost:${port}`);
  console.log(`BCDA base URL: ${bcdaBaseUrl}`);
});

function resolveStaticPath(pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(root, safePath));
  if (!filePath.startsWith(root) || !fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) return null;
  return filePath;
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function sendText(res, status, body) {
  res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(body);
}

async function getDashboardData() {
  if (cachedDashboard && Date.now() - cachedAt < 15 * 60 * 1000) return cachedDashboard;

  const clientId = process.env.BCDA_CLIENT_ID;
  const clientSecret = process.env.BCDA_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error("Set BCDA_CLIENT_ID and BCDA_CLIENT_SECRET to fetch sandbox or production BCDA data.");
  }

  console.log("Requesting BCDA bearer token...");
  const token = await getToken(clientId, clientSecret);
  console.log("Bearer token received; starting Group/all export...");
  const statusUrl = await startExport(token);
  console.log(`Export accepted; polling ${statusUrl}`);
  const exportResult = await pollExport(token, statusUrl);
  console.log(`Export complete; downloading ${(exportResult.output || []).length} files...`);
  const resources = await downloadExportFiles(token, exportResult.output || []);
  console.log(`Downloaded ${resources.length} FHIR resources; normalizing dashboard data...`);
  const patients = normalizeBcdaResources(resources).slice(0, maxPatients);

  cachedDashboard = {
    source: `${bcdaBaseUrl.replace("https://", "")} Group/all export`,
    generatedAt: new Date().toISOString(),
    patients,
  };
  cachedAt = Date.now();
  return cachedDashboard;
}

async function getToken(clientId, clientSecret) {
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(`${bcdaBaseUrl}/auth/token`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `Basic ${auth}`,
    },
    body: "",
  });

  if (!response.ok) throw new Error(`BCDA token request failed: ${response.status} ${await response.text()}`);
  const body = await response.json();
  return body.access_token;
}

async function startExport(token) {
  const exportUrl = `${bcdaBaseUrl}/api/v2/Group/all/$export?_type=ExplanationOfBenefit,Patient,Coverage`;
  const response = await fetch(exportUrl, {
    headers: {
      Accept: "application/fhir+json",
      Authorization: `Bearer ${token}`,
      Prefer: "respond-async",
    },
  });

  if (response.status !== 202) throw new Error(`BCDA export did not start: ${response.status} ${await response.text()}`);
  const location = response.headers.get("content-location") || response.headers.get("location");
  if (!location) throw new Error("BCDA export response did not include a polling URL.");
  return new URL(location, bcdaBaseUrl).toString();
}

async function pollExport(token, statusUrl) {
  const deadline = Date.now() + Number(process.env.BCDA_EXPORT_TIMEOUT_MS || 900000);
  let attempt = 0;

  while (Date.now() < deadline) {
    attempt += 1;
    const response = await fetch(statusUrl, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 200) return response.json();
    if (response.status !== 202) throw new Error(`BCDA export polling failed: ${response.status} ${await response.text()}`);

    const retryAfter = Number(response.headers.get("retry-after") || 5);
    const progress = response.headers.get("x-progress") || "In Progress";
    console.log(`Poll ${attempt}: ${progress}; retry-after=${retryAfter}s`);
    await delay(Math.min(retryAfter, 10) * 1000);
  }

  throw new Error("BCDA export timed out before files were ready.");
}

async function downloadExportFiles(token, output) {
  const files = output.filter((file) => ["Patient", "Coverage", "ExplanationOfBenefit"].includes(file.type));
  const downloads = await Promise.all(
    files.map(async (file) => {
      const response = await fetch(file.url, {
        headers: {
          Accept: "application/fhir+json",
          "Accept-Encoding": "gzip",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error(`BCDA download failed for ${file.type}: ${response.status}`);
      return parseNdjson(await response.text());
    }),
  );
  return downloads.flat();
}

function parseNdjson(text) {
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function normalizeBcdaResources(resources) {
  const patientResources = new Map();
  const eobsByPatient = new Map();

  for (const resource of resources) {
    if (resource.resourceType === "Patient") patientResources.set(resource.id, resource);
    if (resource.resourceType === "ExplanationOfBenefit") {
      const patientId = referenceId(resource.patient?.reference || resource.subject?.reference);
      if (!patientId) continue;
      if (!eobsByPatient.has(patientId)) eobsByPatient.set(patientId, []);
      eobsByPatient.get(patientId).push(resource);
    }
  }

  return [...patientResources.values()].map((patient, index) => {
    const eobs = eobsByPatient.get(patient.id) || [];
    const totalCost = Math.round(eobs.reduce((sum, eob) => sum + eobCost(eob), 0));
    const inpatient = eobs.filter(isInpatient).length;
    const ed = eobs.filter(isEmergency).length;
    const diagnosisCodes = [...new Set(eobs.flatMap((eob) => diagnosisCodesFor(eob)))];
    const hcc = estimateHcc(diagnosisCodes, totalCost, inpatient);
    const quality = estimateQuality(ed, inpatient, diagnosisCodes.length);
    const risk = totalCost > 65000 || inpatient > 1 || hcc > 2.4 ? "High" : totalCost > 22000 || ed > 1 || hcc > 1.35 ? "Rising" : "Stable";

    return {
      id: index + 1,
      name: patientName(patient, index),
      mbi: patient.identifier?.[0]?.value || patient.id,
      age: patientAge(patient.birthDate),
      provider: providerName(eobs, index),
      cohort: risk === "High" ? "High Risk" : risk === "Rising" ? "Rising Risk" : "Stable",
      serviceLine: serviceLineFor(eobs),
      conditions: diagnosisCodes.slice(0, 4),
      cost: totalCost,
      pmpm: Math.round(totalCost / 12),
      hcc,
      hccCapture: Math.max(0.58, Math.min(0.96, 0.72 + diagnosisCodes.length * 0.018)),
      ed,
      ip: inpatient,
      snf: eobs.filter((eob) => textBlob(eob).includes("skilled nursing")).length * 7,
      quality,
      risk,
      gaps: openGapsFor(risk, diagnosisCodes),
      closedGaps: ["Annual wellness visit"],
      claims: eobs
        .slice(0, 4)
        .map((eob) => [claimMonth(eob), claimLabel(eob), Math.round(eobCost(eob))])
        .filter((claim) => claim[2] > 0),
    };
  });
}

function referenceId(reference = "") {
  return reference.split("/").pop();
}

function eobCost(eob) {
  const totals = [
    eob.total?.amount?.value,
    ...(Array.isArray(eob.total) ? eob.total.map((total) => total.amount?.value) : []),
    eob.payment?.amount?.value,
  ];
  return totals.map(Number).filter(Number.isFinite).reduce((sum, value) => sum + value, 0);
}

function diagnosisCodesFor(eob) {
  return (eob.diagnosis || [])
    .flatMap((diagnosis) => diagnosis.diagnosisCodeableConcept?.coding || [])
    .map((coding) => coding.code)
    .filter(Boolean);
}

function textBlob(resource) {
  return JSON.stringify(resource).toLowerCase();
}

function isInpatient(eob) {
  const text = textBlob(eob);
  return text.includes("inpatient") || text.includes("institutional");
}

function isEmergency(eob) {
  const text = textBlob(eob);
  return text.includes("emergency") || text.includes(" er ") || text.includes(" ed ");
}

function estimateHcc(codes, cost, inpatient) {
  return Number(Math.max(0.75, Math.min(4.5, 0.82 + codes.length * 0.12 + cost / 60000 + inpatient * 0.25)).toFixed(2));
}

function estimateQuality(ed, inpatient, conditionCount) {
  return Math.max(48, Math.min(96, Math.round(90 - ed * 4 - inpatient * 6 - Math.max(0, conditionCount - 3) * 2)));
}

function patientName(patient, index) {
  const name = patient.name?.[0];
  const given = name?.given?.join(" ");
  const family = name?.family;
  return [given, family].filter(Boolean).join(" ") || `Synthetic Beneficiary ${index + 1}`;
}

function patientAge(birthDate) {
  if (!birthDate) return 72;
  return Math.max(65, new Date().getFullYear() - new Date(birthDate).getFullYear());
}

function providerName(eobs, index) {
  const display = eobs.flatMap((eob) => eob.careTeam || []).find((team) => team.provider?.display)?.provider.display;
  return display || `Attributed Provider ${String.fromCharCode(65 + (index % 12))}`;
}

function serviceLineFor(eobs) {
  const text = textBlob(eobs);
  if (text.includes("card")) return "Cardiology";
  if (text.includes("renal") || text.includes("kidney") || text.includes("dialysis")) return "Nephrology";
  if (text.includes("pulm") || text.includes("resp")) return "Pulmonology";
  if (text.includes("cancer") || text.includes("oncol")) return "Oncology";
  if (text.includes("ortho") || text.includes("fracture")) return "Orthopedics";
  return "Primary Care";
}

function openGapsFor(risk, codes) {
  const gaps = [];
  if (risk !== "Stable") gaps.push("Post-acute follow-up");
  if (codes.length > 2) gaps.push("HCC recapture documentation");
  gaps.push("Medication reconciliation");
  return gaps.slice(0, risk === "High" ? 3 : 2);
}

function claimMonth(eob) {
  return (eob.billablePeriod?.start || eob.created || eob.meta?.lastUpdated || "").slice(0, 7) || "Current";
}

function claimLabel(eob) {
  return eob.type?.coding?.[0]?.display || eob.type?.text || "ExplanationOfBenefit";
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
