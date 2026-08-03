const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

function openTab(id, focus = false) {
  tabs.forEach((tab) => {
    const selected = tab.getAttribute("aria-controls") === id;
    tab.setAttribute("aria-selected", String(selected));
    if (selected && focus) tab.focus();
  });
  panels.forEach((panel) => {
    panel.hidden = panel.id !== id;
  });
  window.history.replaceState(null, "", `#${id}`);
  window.scrollTo({
    top: document.querySelector(".tabs").offsetTop,
    behavior: "smooth",
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openTab(tab.getAttribute("aria-controls")));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    openTab(tabs[next].getAttribute("aria-controls"), true);
  });
});

document.querySelectorAll("[data-open-tab]").forEach((button) => {
  button.addEventListener("click", () => openTab(button.dataset.openTab, true));
});

function formatFinding(item, compact = false) {
  if (item.unit === "proportion") {
    const estimate = `${(item.estimate * 100).toFixed(1)}%`;
    if (compact) return estimate;
    return `${estimate} (95% CI ${(item.lower * 100).toFixed(1)}–${(item.upper * 100).toFixed(1)}%)`;
  }
  const digits = Math.abs(item.estimate) >= 100 ? 0 : 2;
  const estimate = item.estimate.toLocaleString("en-US", { maximumFractionDigits: digits });
  if (compact) return `${estimate} ${item.unit}`;
  return `${estimate} ${item.unit} (95% CI ${item.lower.toLocaleString("en-US", { maximumFractionDigits: digits })}–${item.upper.toLocaleString("en-US", { maximumFractionDigits: digits })})`;
}

function renderData(data) {
  const findings = Object.fromEntries(data.findings.map((item) => [item.key, item]));
  document.querySelectorAll("[data-finding]").forEach((node) => {
    node.textContent = formatFinding(findings[node.dataset.finding], true);
  });
  document.querySelectorAll("[data-copy]").forEach((node) => {
    const item = findings[node.dataset.copy];
    node.textContent = `${formatFinding(item)}. This estimate uses ${item.population.toLowerCase()} (n=${item.unweighted_n.toLocaleString()}). ${item.interpretation} ${item.limitation}`;
  });
  document.querySelectorAll("[data-row]").forEach((row) => {
    const item = findings[row.dataset.row];
    row.innerHTML = `<span role="cell">${item.title}</span><strong role="cell">${formatFinding(item)}</strong><span role="cell">${item.interpretation} n=${item.unweighted_n.toLocaleString()}.</span>`;
  });
  document.querySelectorAll("[data-narrative]").forEach((article) => {
    const item = findings[article.dataset.narrative];
    article.innerHTML = `<h2>${item.title}</h2><strong>${formatFinding(item, true)}</strong><p>Among ${item.population.toLowerCase()} (n=${item.unweighted_n.toLocaleString()}): ${item.interpretation} ${item.limitation}</p>`;
  });
  const classRoot = document.querySelector("#class-bars");
  data.medication_class_findings.forEach((item) => {
    const percent = item.estimate * 100;
    classRoot.insertAdjacentHTML(
      "beforeend",
      `<div class="class-bar"><span>${item.title}</span><span class="class-bar-track"><span class="class-bar-fill" style="width:${percent}%"></span></span><strong>${percent.toFixed(1)}%</strong></div>`
    );
  });
}

function renderModel(model) {
  const names = {
    prevalence_baseline: "Survey-weighted prevalence baseline",
    k6_rule_baseline: "Two-level baseline K6 rule",
    regularized_logistic: "Regularized logistic regression",
    constrained_tree: "Depth-3 constrained decision tree",
  };
  document.querySelector("#model-cohort").textContent = `${model.cohort_n.toLocaleString()} adults`;
  document.querySelector("#model-outcomes").textContent = `${model.outcome_n.toLocaleString()} persistent outcomes`;
  document.querySelector("#selected-model").textContent = names[model.selected_model];
  document.querySelector("#model-decision").textContent = model.selection_reason;
  Object.entries(model.metrics).forEach(([key, metrics]) => {
    const row = document.createElement("tr");
    if (key === model.selected_model) row.className = "selected-row";
    row.innerHTML = `<td>${names[key]}${key === model.selected_model ? " · reference" : ""}</td><td>${metrics.roc_auc.toFixed(3)}</td><td>${metrics.pr_auc.toFixed(3)}</td><td>${metrics.brier.toFixed(3)}</td>`;
    document.querySelector("#model-table").append(row);
  });
}

Promise.all([
  fetch("data.json").then((response) => {
    if (!response.ok) throw new Error("Unable to load aggregate analysis data.");
    return response.json();
  }),
  fetch("model.json").then((response) => {
    if (!response.ok) throw new Error("Unable to load aggregate model data.");
    return response.json();
  }),
])
  .then(([data, model]) => {
    renderData(data);
    renderModel(model);
  })
  .catch((error) => {
    document.querySelector("#main").insertAdjacentHTML(
      "afterbegin",
      `<p class="content caution" role="alert">${error.message}</p>`
    );
  });

const initial = window.location.hash.replace("#", "");
if (panels.some((panel) => panel.id === initial)) openTab(initial);

window.addEventListener("hashchange", () => {
  const next = window.location.hash.replace("#", "");
  if (panels.some((panel) => panel.id === next)) openTab(next);
});
