export const GLOSSARY_GROUPS = [
  { id: "data-work", label: "Data work" },
  { id: "modeling", label: "Modeling" },
  { id: "product", label: "Product analytics" },
  { id: "healthcare", label: "Healthcare and survey analysis" },
];

export const GLOSSARY_TERMS = [
  {
    id: "analytical-record",
    label: "Analytical record",
    group: "data-work",
    definition:
      "An analytical record is the row or unit the analysis is actually comparing.",
    projectContext:
      "Defining the record prevents the same person, session, or course attempt from being counted in conflicting ways.",
    related: ["one-row-per-person", "session"],
  },
  {
    id: "baseline",
    label: "Baseline",
    group: "modeling",
    definition:
      "A baseline is a simple comparison result used to judge whether a more complicated method adds value.",
    projectContext:
      "A model that cannot beat a clear baseline is usually not worth the added complexity.",
  },
  {
    id: "brier-score",
    label: "Brier score",
    group: "modeling",
    definition:
      "Brier score measures how far predicted probabilities are from what actually happened. Lower is better.",
    projectContext:
      "It matters when a model score is being read as a probability rather than only as a ranking.",
    related: ["calibration"],
  },
  {
    id: "calibration",
    label: "Calibration",
    group: "modeling",
    definition:
      "Calibration describes whether predicted probabilities match how often an outcome actually occurs.",
    projectContext:
      "If records assigned about a 30% probability experience the outcome about 30% of the time, the model is well calibrated.",
    related: ["brier-score"],
  },
  {
    id: "classification-threshold",
    label: "Classification threshold",
    group: "modeling",
    definition:
      "A classification threshold is the cutoff used to turn a probability into a yes-or-no flag.",
    projectContext:
      "Changing the cutoff changes workload, false alerts, and missed cases.",
    related: ["precision", "recall"],
  },
  {
    id: "confidence-interval",
    label: "Confidence interval",
    group: "data-work",
    definition:
      "A confidence interval is a range that expresses sampling uncertainty around an estimate.",
    projectContext:
      "For survey results, it reminds the reader that the reported percentage or average is estimated from respondents, not known perfectly for everyone.",
  },
  {
    id: "decision-tree",
    label: "Decision tree",
    group: "modeling",
    definition:
      "A decision tree predicts or classifies by asking a short sequence of if-then questions.",
    projectContext:
      "A small tree can be inspected by a person, but it may miss patterns that require several variables to work together.",
  },
  {
    id: "gradient-boosted-decision-trees",
    label: "Gradient-boosted decision trees",
    group: "modeling",
    definition:
      "Gradient-boosted decision trees build many small decision trees in sequence, with later trees correcting earlier mistakes.",
    projectContext:
      "They can rank difficult cases well, but the combined model is usually harder to explain than one small tree or one regression equation.",
    related: ["decision-tree", "precision-recall-auc"],
  },
  {
    id: "conversion",
    label: "Conversion",
    group: "product",
    definition:
      "Conversion means that a session or user completed the action being measured, such as purchase or checkout completion.",
    projectContext:
      "The denominator matters: checkout conversion and whole-session purchase conversion answer different questions.",
  },
  {
    id: "funnel",
    label: "Funnel",
    group: "product",
    definition:
      "A funnel is an ordered set of steps people may pass through before completing an action.",
    projectContext:
      "In the ecommerce project, a strict funnel required product view, cart, checkout, and purchase to appear in that order.",
    related: ["session", "conversion"],
  },
  {
    id: "k6",
    label: "K6",
    group: "healthcare",
    definition:
      "K6 is a six-question screening scale used to measure psychological distress.",
    projectContext:
      "It is useful for population analysis, but it is not a diagnosis for an individual person.",
  },
  {
    id: "observational-study",
    label: "Observational study",
    group: "healthcare",
    definition:
      "An observational study describes patterns in records that already exist instead of assigning people to treatments or conditions.",
    projectContext:
      "It can show associations, but it cannot by itself prove that one factor caused another.",
  },
  {
    id: "one-row-per-person",
    label: "One row per person",
    group: "data-work",
    definition:
      "One row per person means each person is counted once in the final comparison table.",
    projectContext:
      "This prevents people with more prescriptions, visits, or conditions from being counted several times.",
    related: ["analytical-record"],
  },
  {
    id: "calibrated-logistic-regression",
    label: "Calibrated logistic regression",
    group: "modeling",
    definition:
      "Calibrated logistic regression starts with logistic regression and then adjusts the estimated probabilities using validation data.",
    projectContext:
      "I used it when the alert example needed probabilities and workload behavior that another analyst could inspect.",
    related: ["calibration", "classification-threshold"],
  },
  {
    id: "precision",
    label: "Precision",
    group: "modeling",
    definition:
      "Among the records a model flagged, precision is the proportion that were actually followed by the outcome.",
    projectContext:
      "Higher precision means fewer false alerts for a person to review.",
    related: ["recall", "classification-threshold"],
  },
  {
    id: "precision-recall-auc",
    label: "Precision-recall AUC",
    group: "modeling",
    definition:
      "Precision-recall AUC summarizes how well a model ranks the records where an outcome happens above the records where it does not.",
    projectContext:
      "It is useful when the outcome is uncommon and ordinary accuracy can hide too many missed cases.",
    related: ["precision", "recall"],
  },
  {
    id: "recall",
    label: "Recall",
    group: "modeling",
    definition:
      "Recall is the share of all real outcome cases that the model successfully found.",
    projectContext:
      "Higher recall means fewer missed cases, often at the cost of sending more false alerts for review.",
    related: ["precision", "classification-threshold"],
  },
  {
    id: "regularized-logistic-regression",
    label: "Regularized logistic regression",
    group: "modeling",
    definition:
      "Regularized logistic regression combines inputs into a probability score while shrinking unstable input weights.",
    projectContext:
      "It is useful as an inspectable statistical model when many possible inputs are available but some may be noisy.",
    related: ["calibration"],
  },
  {
    id: "session",
    label: "Session",
    group: "product",
    definition:
      "A session is a reconstructed visit: a group of events tied to the same pseudonymous user and session identifier.",
    projectContext:
      "The product analytics project counts a session only when the identifiers needed to rebuild the visit are present.",
  },
  {
    id: "survey-weight",
    label: "Survey weight",
    group: "healthcare",
    definition:
      "A survey weight tells the analysis how much each respondent represents in the larger population.",
    projectContext:
      "Using the weights lets MEPS estimates describe the intended U.S. population more accurately than a raw respondent count would.",
  },
  {
    id: "temporal-split",
    label: "Temporal split",
    group: "modeling",
    definition:
      "A temporal split trains and tests a model using time order, so later records are not used to predict earlier ones.",
    projectContext:
      "This helps avoid giving a forecast information that would not have existed at the decision time.",
  },
  {
    id: "transaction-session-rate",
    label: "Transaction-session rate",
    group: "product",
    definition:
      "Transaction-session rate is the share of eligible sessions that recorded at least one usable transaction.",
    projectContext:
      "It is session-based, so it should not be mixed silently with transaction-based revenue or order counts.",
    related: ["session", "conversion"],
  },
];

export const GLOSSARY_BY_ID = Object.fromEntries(
  GLOSSARY_TERMS.map((term) => [term.id, term]),
);

export function getGlossaryTerm(id) {
  return GLOSSARY_BY_ID[id] || null;
}
