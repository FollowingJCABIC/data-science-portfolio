import summaries from "./flagshipPublicSummaries.json";

const SITE_URL = "https://website-react-fbd.vercel.app";

function fact(projectSlug, id) {
  const summary = summaries[projectSlug];
  const match = summary?.keyFacts?.find((item) => item.id === id);
  if (!match) throw new Error(`${projectSlug} is missing key fact ${id}`);
  return match;
}

function metric(projectSlug, sourceKey, label, interpretation) {
  const item = fact(projectSlug, sourceKey);
  return {
    label,
    value: item.display,
    population: item.population,
    interpretation,
    sourceKey,
  };
}

function rangeMetric(projectSlug, sourceKeys, label, interpretation) {
  const items = sourceKeys.map((key) => fact(projectSlug, key));
  return {
    label,
    value: items.map((item) => item.display).join(" to "),
    population: items.map((item) => item.population).join("; "),
    interpretation,
    sourceKey: sourceKeys.join("+"),
  };
}

function combinedMetric(projectSlug, sourceKeys, label, interpretation, buildValue, buildPopulation) {
  const items = sourceKeys.map((key) => fact(projectSlug, key));
  return {
    label,
    value: buildValue(items),
    population: buildPopulation(items),
    interpretation,
    sourceKey: sourceKeys.join("+"),
  };
}

const learning = summaries["learning-analytics"];
const product = summaries["product-analytics"];
const mental = summaries["mental-health-treatment-analytics"];

const learningPages = [
  {
    slug: "overview",
    label: "Overview",
    route: "/data-science/learning-analytics",
    orientation: "Learning analytics overview",
    seoTitle: "Learning Analytics Project | Jose Chavez",
    metaDescription:
      "A plain-language overview of an OULAD learning analytics project about disengagement, assessment warnings, and responsible human review.",
    question:
      "Can weekly course records reveal an upcoming academic problem early enough for an instructor or support professional to review the situation?",
    answer:
      "Disengagement appeared before the course ended. Weekly records also contained a useful but limited signal of an upcoming missing or below-40 assessment, but the signal was not reliable enough to make decisions automatically.",
    evidence: [
      combinedMetric(
        "learning-analytics",
        ["withdrawal_attempts", "course_attempts", "withdrawal_rate"],
        "Recorded withdrawals",
        "Withdrawal was common enough to make early signals worth examining.",
        ([withdrawals, attempts]) => `${withdrawals.display} of ${attempts.display}`,
        ([, , rate]) => `${rate.display} of student-course attempts in OULAD`,
      ),
      rangeMetric("learning-analytics", ["weekly_clicks_week_2", "weekly_clicks_week_12"], "Typical activity from week 2 to week 12", "The descriptive record showed declining platform activity as courses progressed."),
      rangeMetric("learning-analytics", ["missing_submission_rate_min", "missing_submission_rate_max"], "Missing-submission range", "Course offerings differed too much for a universal rule to be credible."),
      combinedMetric(
        "learning-analytics",
        ["selected_precision", "selected_recall"],
        "Assessment-warning tradeoff",
        "The warning was useful for prioritizing review but left many problems unflagged.",
        ([precision, recall]) => `${precision.display} correct alerts; ${recall.display} problems found`,
        ([precision, recall]) => `${precision.population}; ${recall.population}`,
      ),
      metric("learning-analytics", "median_lead_days", "Median lead time for correct assessment alerts", "Correct alerts usually arrived early enough to matter if review capacity existed."),
    ],
    implication:
      "The result could help an instructor decide which records deserve human review. It should not automatically grade, rank, discipline, surveil, admit, or deny an opportunity to a student.",
    limitation:
      "Platform activity records show interactions with the online system, not why a student disengaged or what the student understood. The historical forecast has not been prospectively validated in an actual support process.",
    visual: {
      kind: "timeline",
      title: "The useful question became a timed review problem",
      caption:
        "The overview separates descriptive disengagement from the later assessment-warning model.",
      items: [
        { label: "Week 2", value: "70 clicks", detail: "typical weekly activity" },
        { label: "Week 12", value: "18.5 clicks", detail: "typical weekly activity" },
        { label: "Weekly checkpoint", value: "117,186 records", detail: "later-test assessment snapshots" },
        { label: "Reviewed alert", value: "26 days", detail: "median lead for correct alerts" },
      ],
    },
    sections: [
      {
        heading: "The overview keeps three results separate.",
        body: [
          "First, recorded participation declined before many course attempts ended. Second, the next-assessment forecast found a partial signal for missing or below-40 work. Third, the separate withdrawal forecast failed the individual-alert test because false alerts dominated.",
          "That separation matters because a descriptive pattern, a useful review queue, and a rejected forecast support different decisions.",
          `At the reviewed assessment threshold, about 62 of every 100 alerts were correct and about 42 of every 100 actual problems were found. In formal terms, precision was ${fact("learning-analytics", "selected_precision").display}, recall was ${fact("learning-analytics", "selected_recall").display}, the flag rate was ${fact("learning-analytics", "selected_flag_rate").display}, and correct alerts had a median lead time of ${fact("learning-analytics", "median_lead_days").display}.`,
        ],
      },
    ],
  },
  {
    slug: "disengagement",
    label: "Disengagement",
    route: "/data-science/learning-analytics/disengagement",
    orientation: "Descriptive investigation",
    seoTitle: "Learning Analytics: Disengagement | Jose Chavez",
    metaDescription:
      "How activity, missing work, and recorded withdrawal developed across OULAD course presentations.",
    question: "When did disengagement become visible, and did it look the same in every course?",
    answer:
      "Activity often declined before withdrawal was recorded, but course context substantially changed the meaning of missing work and low participation.",
    evidence: [
      metric("learning-analytics", "withdrawal_rate", "Recorded withdrawal share", "This describes course attempts, not unique people or reasons for leaving."),
      rangeMetric("learning-analytics", ["withdrawal_clicks_12_weeks_before", "withdrawal_clicks_1_week_before"], "Activity before recorded withdrawal", "Activity declined as the recorded unregistration date approached."),
      rangeMetric("learning-analytics", ["missing_submission_rate_min", "missing_submission_rate_max"], "Missing-submission range", "Course offerings differed too much for a universal rule to be credible."),
    ],
    implication:
      "The descriptive work motivated a narrower warning question, but it did not identify why any one student withdrew.",
    limitation:
      "A click is a platform trace. It should not be read as learning, effort, motivation, intelligence, or attention.",
    visual: {
      kind: "image",
      title: "Typical weekly activity declined as the course progressed",
      src: "/images/data-science/learning-analytics/weekly_engagement.png",
      alt: "Line chart of weekly online-platform clicks, with median activity peaking early and declining by week 12.",
      caption:
        "This chart describes recorded platform activity. It does not explain the reason for withdrawal.",
    },
    sections: [
      {
        heading: "Course context changed what missing work meant.",
        body: [
          "The assessment table did not behave like one uniform classroom. Missing-submission rates varied widely across course presentations, so the same raw behavior could carry a different practical meaning depending on the course structure and assessment design.",
          "I therefore treated disengagement as a descriptive signal that deserved context before it became a candidate input for a warning system.",
        ],
      },
      {
        heading: "Transition",
        body: [
          "These patterns motivated a separate question: could the information available at the end of a week help identify an upcoming assessment problem?",
        ],
        nextLabel: "Go to assessment risk",
        nextRoute: "/data-science/learning-analytics/assessment-risk",
      },
    ],
  },
  {
    slug: "assessment-risk",
    label: "Assessment Risk",
    route: "/data-science/learning-analytics/assessment-risk",
    orientation: "Assessment-warning model",
    seoTitle: "Learning Analytics: Assessment Risk | Jose Chavez",
    metaDescription:
      "A plain-language explanation of the weekly assessment-warning model, alert threshold, workload, and responsible-use limits.",
    question:
      "Could information available at the end of a course week help anticipate the next missing or below-40 assessment?",
    answer:
      "Yes, but only partially. The reviewed alert threshold produced a manageable set of records for human review, yet it missed more than half of the assessment problems that occurred.",
    evidence: [
      metric("learning-analytics", "test_snapshots", "Eligible later-test weekly snapshots", "One record was one student-course attempt at one weekly checkpoint with a known upcoming non-exam assessment."),
      metric("learning-analytics", "test_positive_snapshots", "Actual next-assessment problems", "The target meant missing by the due date or a recorded score below 40."),
      metric("learning-analytics", "selected_precision", "Correct alerts", "Precision answers: among flagged records, how often was there really an upcoming problem?"),
      metric("learning-analytics", "selected_recall", "Problems found", "Recall answers: among real upcoming problems, how many did the alert catch?"),
    ],
    implication:
      "At the reviewed cutoff, the alert could help organize a review queue; it could not replace human judgment.",
    limitation:
      "Exams were excluded because due dates were often unavailable. The forecast was evaluated retrospectively on later historical courses, not in a prospective support process.",
    visual: {
      kind: "workload",
      title: "The 0.50 threshold created a review queue, not a decision rule",
      caption:
        "The same threshold controls workload, correct alerts, false alerts, missed cases, and lead time.",
      items: [
        metric("learning-analytics", "selected_flag_rate", "Weekly snapshots flagged", "Share of eligible later-test snapshots sent to review."),
        metric("learning-analytics", "selected_precision", "Flagged records that were correct", "Correct alert share."),
        metric("learning-analytics", "selected_recall", "Actual problems found", "Coverage of real assessment problems."),
        metric("learning-analytics", "median_lead_days", "Median lead time", "Time available when an alert was correct."),
      ],
    },
    sections: [
      {
        heading: "What one prediction represented.",
        body: [
          "One prediction was made at the end of one course week for one student-course attempt. The model could only use information that existed by that week: activity, prior submissions, prior scores, already-missing work, progress, and course context.",
          "The outcome was deliberately narrow: the next eligible non-exam assessment was either missing by its due date or received a score below 40.",
          `The later-test set contained ${fact("learning-analytics", "test_snapshots").display} eligible weekly snapshots. In ${fact("learning-analytics", "test_positive_snapshots").display} of them, or ${fact("learning-analytics", "test_prevalence").display}, the next eligible assessment was missing or below 40.`,
        ],
      },
      {
        heading: "Why the retained reference was not simply the top score.",
        body: [
          "Gradient-boosted decision trees ranked cases best, but calibrated logistic regression remained the inspectable reference for the worked alert because its coefficients, probability adjustment, and cutoff behavior were easier to examine.",
          "Ranking performance, probability accuracy, threshold behavior, inspectability, and operational usefulness answered different questions. I did not treat any method as universally best.",
        ],
      },
    ],
  },
  {
    slug: "withdrawal-forecast",
    label: "Withdrawal Forecast",
    route: "/data-science/learning-analytics/withdrawal-forecast",
    orientation: "Rejected model",
    seoTitle: "Learning Analytics: Withdrawal Forecast | Jose Chavez",
    metaDescription:
      "Why the 28-day withdrawal forecast was rejected despite finding many withdrawals.",
    question:
      "Could weekly records provide a useful warning that a recorded withdrawal would occur within 28 days?",
    answer:
      "Not at an acceptable individual-alert level. The model detected many withdrawals but produced far too many false alerts.",
    evidence: [
      metric("learning-analytics", "withdrawal_28d_prevalence", "Near-term withdrawal event rate", "The weekly event was rare in the later-test records."),
      metric("learning-analytics", "withdrawal_28d_flag_rate", "Weekly snapshots flagged", "The alert would have sent a large share of records to review."),
      metric("learning-analytics", "withdrawal_28d_precision", "Withdrawal alerts that were correct", "Only about 8 of every 100 alerts corresponded to recorded withdrawal within 28 days."),
      metric("learning-analytics", "withdrawal_28d_recall", "Withdrawals found", "The model caught many withdrawals, but that did not make the alerts reliable enough."),
    ],
    implication:
      "The responsible conclusion was not to deploy the withdrawal forecast for individual use.",
    limitation:
      "Recorded withdrawal is administrative and can reflect work, health, family, finances, or other circumstances absent from OULAD.",
    visual: {
      kind: "workload",
      title: "A rare event made the alert burden unacceptable",
      caption:
        "High recall did not compensate for the very low share of alerts that were correct.",
      items: [
        metric("learning-analytics", "withdrawal_28d_prevalence", "Event rate", "How often the target occurred."),
        metric("learning-analytics", "withdrawal_28d_flag_rate", "Flag rate", "How much review work the alert would create."),
        metric("learning-analytics", "withdrawal_28d_precision", "Correct alert share", "The individual-alert problem."),
      ],
    },
    sections: [
      {
        heading: "What the failed model taught.",
        body: [
          "A model can look active because it finds many rare events, while still being unsuitable for individual use because most alerts are wrong. This result forced the project away from a broad withdrawal-warning claim.",
          "I kept the result in the portfolio because rejecting a proposed use is part of responsible analysis, not an embarrassment to hide.",
        ],
      },
    ],
  },
  {
    slug: "data-methods",
    label: "Data & Methods",
    route: "/data-science/learning-analytics/data-methods",
    orientation: "Technical architecture",
    seoTitle: "Learning Analytics: Data and Methods | Jose Chavez",
    metaDescription:
      "How OULAD records were cleaned, joined, checked, and converted into weekly assessment snapshots.",
    question: "How were the course records made dependable enough for weekly forecasting?",
    answer:
      "I built student-course attempts and weekly snapshots in PostgreSQL, then used Python for time-aware modeling, calibration, and validation checks.",
    evidence: [
      metric("learning-analytics", "course_attempts", "Student-course attempts", "The attempt-level grain anchored the course outcome analysis."),
      metric("learning-analytics", "test_snapshots", "Later-test weekly snapshots", "The model used point-in-time weekly records."),
      metric("learning-analytics", "test_prevalence", "Later-test target prevalence", "The target rate determined the baseline review problem."),
    ],
    implication:
      "The technical architecture exists to protect the timing of the analysis and make the published claims reproducible.",
    limitation:
      "A clean pipeline cannot create unobserved causes, better due dates for exams, or evidence from a prospective deployment.",
    visual: {
      kind: "process",
      title: "Raw course files became weekly analytical records",
      caption: "The method page carries the architecture so the overview can stay clear.",
      items: [
        "Raw OULAD CSV files",
        "Staging and core relational tables",
        "Quality checks and analytical marts",
        "Point-in-time weekly snapshots",
        "Python model evaluation and calibration",
      ],
    },
    sections: [
      {
        heading: "What the layers did.",
        body: [
          "The SQL work separated raw, staging, core, quality, analytics, and feature layers. That made it possible to inspect source counts, joins, assessment definitions, and weekly records without burying the main visitor page in schema details.",
          "The student-course attempt was the course outcome grain. The weekly snapshot was the forecasting grain. Next-assessment joins were built so that a weekly record could only use information known by the end of that week.",
          "The train, validation, and later-test divisions used course presentations so that later historical presentations tested models trained on earlier ones. This was the main protection against temporal leakage, where future information accidentally enters a prediction.",
        ],
      },
      {
        heading: "Reproducibility",
        body: [
          "The complete repository keeps the SQL, Python pipeline, model outputs, source audit, quality tables, and method notes together for technical review.",
        ],
      },
    ],
  },
  {
    slug: "limits",
    label: "Limits",
    route: "/data-science/learning-analytics/limits",
    orientation: "Responsible use",
    seoTitle: "Learning Analytics: Limits | Jose Chavez",
    metaDescription:
      "What the OULAD learning analytics results can and cannot support.",
    question: "What should this analysis not be used to decide?",
    answer:
      "It can support cautious review of records in a historical analysis, but it cannot automatically judge students or explain why a student struggled.",
    evidence: [
      metric("learning-analytics", "selected_recall", "Assessment problems found", "More than half of actual next-assessment problems were missed."),
      metric("learning-analytics", "withdrawal_28d_precision", "Rejected withdrawal-alert precision", "The withdrawal forecast was not suitable for individual alerts."),
      rangeMetric("learning-analytics", ["missing_submission_rate_min", "missing_submission_rate_max"], "Course missing-submission variation", "Course context changed the meaning of a simple rule."),
    ],
    implication:
      "Any operational use would need human review, fairness review, capacity planning, and prospective evaluation before students were affected.",
    limitation:
      "Clicks do not measure learning, intelligence, motivation, effort, or attention; recorded withdrawal does not reveal why a student left.",
    visual: {
      kind: "limits",
      title: "The boundary is part of the finding",
      caption: "The project reports what historical records supported and where the evidence stopped.",
      items: [
        "No automatic grading, ranking, discipline, surveillance, admission, or denial of opportunity.",
        "No claim that clicks measure understanding or effort.",
        "No claim that historical performance transfers to another institution or period.",
        "No operational use without prospective validation.",
      ],
    },
    sections: [
      {
        heading: "Why the limits remain visible.",
        body: [
          "An alert can create work, stigma, and fairness concerns even when it is framed as support. The point of this page is to keep those consequences near the evidence rather than hidden in a technical appendix.",
        ],
      },
    ],
  },
];

const productPages = [
  {
    slug: "overview",
    label: "Overview",
    route: "/data-science/product-analytics",
    orientation: "Product analytics overview",
    seoTitle: "Product Analytics Project | Jose Chavez",
    metaDescription:
      "A plain-language overview of a GA4 ecommerce analysis showing why discovery came before checkout.",
    question: "Should a product team investigate discovery, checkout, retention, or another part of the ecommerce journey first?",
    answer:
      "Checkout was not the first bottleneck to investigate. The largest observed loss occurred before visitors reached a product view, while more than half of strict checkout sessions proceeded to purchase.",
    evidence: [
      metric("product-analytics", "product_view_sessions", "Eligible sessions reaching product view", "This was the largest observed loss in the strict path."),
      metric("product-analytics", "checkout_purchase_rate", "Strict checkout sessions that purchased", "Checkout still mattered, but it was not the first place the journey thinned."),
      metric("product-analytics", "week_one_retention", "Week-one first-observed retention", "Return behavior was uncommon in the bounded sample."),
      metric("product-analytics", "transactions", "Unique transactions", "Revenue was reconciled at transaction grain, not event-row grain."),
      metric("product-analytics", "observed_average_order_value", "Observed average order value", "This contextualized the bounded revenue total."),
      metric("product-analytics", "experiment_days", "Checkout experiment duration", "The proposed generic checkout test was slow under the stated assumptions."),
    ],
    implication:
      "Investigate product discovery, landing context, and movement into product detail pages before prioritizing a generic checkout redesign. Do not launch the proposed checkout experiment as currently scoped without a stronger reason or a more practical design.",
    limitation:
      "The source is a short, historical, obfuscated public sample. It identifies where to investigate but does not establish that a page design caused the observed behavior or describe a current production store.",
    visual: {
      kind: "funnel",
      title: "Most eligible sessions never reached product view",
      caption: "Each later rate uses the preceding stage as its denominator.",
      items: [
        metric("product-analytics", "eligible_sessions", "Eligible sessions", "Starting reconstructed sessions."),
        metric("product-analytics", "product_view_sessions", "Product view", "21.4% of eligible sessions."),
        metric("product-analytics", "cart_sessions", "Cart", "19.7% of product-view sessions."),
        metric("product-analytics", "checkout_sessions", "Checkout", "35.7% of cart sessions."),
        metric("product-analytics", "strict_purchase_sessions", "Purchase", "52.3% of strict checkout sessions."),
      ],
    },
    sections: [
      {
        heading: "The overview follows the customer journey.",
        body: [
          "I treated the ecommerce data as an event stream first, then reconstructed sessions, ordered funnel stages, return behavior, transactions, and experiment feasibility. That order matches the product decision: where should investigation begin?",
          `The supporting checks put the journey in business terms without changing the main conclusion: the sample contained ${fact("product-analytics", "transactions").display} unique transactions, ${fact("product-analytics", "transaction_revenue").display} in selected transaction revenue, and an observed average order value of ${fact("product-analytics", "observed_average_order_value").display}.`,
          `A generic desktop checkout test was also a poor first move under the stated assumptions: it would need ${fact("product-analytics", "checkout_experiment_required_sessions").display} eligible sessions and about ${fact("product-analytics", "experiment_days").display.replace("about ", "")} at observed traffic.`,
        ],
      },
    ],
  },
  {
    slug: "funnel",
    label: "Funnel",
    route: "/data-science/product-analytics/funnel",
    orientation: "Journey analysis",
    seoTitle: "Product Analytics: Funnel Analysis | Jose Chavez",
    metaDescription:
      "Where sessions left the strict GA4 ecommerce purchase path and why discovery became the first investigation priority.",
    question: "Where did sessions leave the strict observed purchase path?",
    answer:
      "The greatest observed loss happened before product view, not after checkout had already begun.",
    evidence: [
      metric("product-analytics", "product_view_rate", "Eligible sessions reaching product view", "The first stage was the largest drop from all eligible sessions."),
      metric("product-analytics", "cart_rate", "Product-view sessions reaching cart", "This denominator is product-view sessions, not all sessions."),
      metric("product-analytics", "checkout_rate", "Cart sessions reaching checkout", "This denominator is cart sessions."),
      metric("product-analytics", "checkout_purchase_rate", "Strict checkout sessions purchasing", "More than half of strict checkout sessions purchased."),
    ],
    implication:
      "The first investigation should examine landing intent, navigation into product detail pages, and whether product-view events were measured consistently.",
    limitation:
      "A missing product-view event does not prove abandonment or interface failure. Some sessions may have had another purpose, and instrumentation can change what appears in the path.",
    visual: {
      kind: "image",
      title: "The strict funnel made denominators explicit",
      src: "/images/data-science/product-analytics/ordered-session-funnel.png",
      alt: "Ordered funnel from 360,129 eligible sessions to product view, cart, checkout, and purchase.",
      caption:
        "The strict path counts a stage only after all required earlier stages appeared in order.",
    },
    sections: [
      {
        heading: "Why the funnel is conservative.",
        body: [
          "An eligible session needed both a pseudonymous user ID and a recorded session ID. A strict funnel session then had to show product view, cart, checkout, and purchase in order.",
          "That rule excludes incomplete or out-of-order paths. It makes the funnel narrower, but it prevents a later purchase event from pretending that every earlier stage was observed.",
        ],
      },
    ],
  },
  {
    slug: "retention",
    label: "Retention",
    route: "/data-science/product-analytics/retention",
    orientation: "Return behavior",
    seoTitle: "Product Analytics: Retention | Jose Chavez",
    metaDescription:
      "How week-one return behavior and later-session purchase rates were defined in the public GA4 sample.",
    question: "How often did observed visitors return, and did later observed sessions look different?",
    answer:
      "Week-one return behavior was uncommon, while later-session visitors purchased more often; however, returning visitors are a selected group.",
    evidence: [
      metric("product-analytics", "week_one_retention", "Week-one first-observed retention", "The denominator includes pseudonymous IDs observed early enough for a full follow-up week."),
      metric("product-analytics", "first_session_purchase_event_rate", "First-session purchase-event rate", "This describes first observed sessions, not true customer acquisition."),
      metric("product-analytics", "second_session_purchase_event_rate", "Second-session purchase-event rate", "Later-session visitors are selected by having returned."),
      metric("product-analytics", "third_session_purchase_event_rate", "Third-session purchase-event rate", "The higher rate is descriptive, not causal."),
    ],
    implication:
      "Return journeys deserve analysis, but the data do not prove that causing another visit would cause a purchase.",
    limitation:
      "Pseudonymous IDs are not verified people, and first-observed activity is not true acquisition.",
    visual: {
      kind: "comparison",
      title: "Later observed sessions purchased more often, but returners are selected",
      caption: "The rates describe observed session order inside the bounded sample.",
      items: [
        metric("product-analytics", "first_session_purchase_event_rate", "First observed session", "Purchase-event session rate."),
        metric("product-analytics", "second_session_purchase_event_rate", "Second observed session", "Purchase-event session rate."),
        metric("product-analytics", "third_session_purchase_event_rate", "Third observed session", "Purchase-event session rate."),
      ],
    },
    sections: [
      {
        heading: "Why complete follow-up mattered.",
        body: [
          "I counted week-one retention only for pseudonymous IDs with enough remaining source-window time to observe a complete follow-up week. Without that rule, users first seen near the end of the sample would be unfairly counted as non-returning.",
          "The first, second, and third observed session rates describe what happened inside this bounded public sample. They do not show true customer acquisition, and they do not prove that causing one more visit would cause a purchase.",
        ],
      },
    ],
  },
  {
    slug: "revenue",
    label: "Revenue",
    route: "/data-science/product-analytics/revenue",
    orientation: "Revenue reconciliation",
    seoTitle: "Product Analytics: Revenue Reconciliation | Jose Chavez",
    metaDescription:
      "How transaction IDs and selected revenue were reconciled without confusing sessions and orders.",
    question: "Could transaction revenue be reported without multiplying orders during event and item expansion?",
    answer:
      "Yes, at the aggregate transaction level inside this bounded sample, provided that transaction IDs remain the reporting grain.",
    evidence: [
      metric("product-analytics", "transactions", "Unique transactions", "The transaction table counts nonempty transaction IDs."),
      metric("product-analytics", "transaction_sessions", "Sessions containing transactions", "Transactions and strict purchasing sessions are not the same unit."),
      metric("product-analytics", "transaction_revenue", "Selected transaction revenue", "Revenue was reported at aggregate transaction grain."),
      metric("product-analytics", "observed_average_order_value", "Observed average order value", "This is transaction revenue divided by unique transactions in the bounded sample."),
    ],
    implication:
      "Aggregate revenue reporting was defensible, but product-level advice was not supported by these public fields alone.",
    limitation:
      "Some transactions lacked a complete strict path, and some strict purchase sessions lacked a usable transaction ID.",
    visual: {
      kind: "comparison",
      title: "Sessions and transactions answered different questions",
      caption: "Keeping the grain separate prevented overcounting orders.",
      items: [
        metric("product-analytics", "strict_purchase_sessions", "Strict purchasing sessions", "Sessions that completed every funnel stage in order."),
        metric("product-analytics", "transactions", "Transactions", "Unique nonempty transaction IDs."),
        metric("product-analytics", "multi_transaction_sessions", "Multi-transaction sessions", "A session can contain more than one transaction."),
        metric("product-analytics", "transactions_outside_strict_path", "Transactions outside the strict path", "Purchases can occur without the complete ordered sequence."),
      ],
    },
    sections: [
      {
        heading: "Why transaction ID stayed the reporting unit.",
        body: [
          "Event and item expansion can multiply rows. I kept transaction IDs deduplicated before reporting revenue, then reconciled the event and item views to avoid inflating orders.",
          `That is why the revenue page keeps separate counts for ${fact("product-analytics", "transactions").display} unique transactions, ${fact("product-analytics", "transaction_sessions").display} sessions containing transactions, and ${fact("product-analytics", "multi_transaction_sessions").display} sessions that contained more than one transaction.`,
        ],
      },
    ],
  },
  {
    slug: "experiment",
    label: "Experiment",
    route: "/data-science/product-analytics/experiment",
    orientation: "Experiment planning",
    seoTitle: "Product Analytics: Experiment Planning | Jose Chavez",
    metaDescription:
      "Why a proposed desktop checkout experiment was impractical under the stated GA4 sample assumptions.",
    question: "Could the proposed generic desktop checkout experiment produce an answer in a useful amount of time?",
    answer:
      "Under the stated assumptions, it would require approximately 2,938 eligible sessions and about 87 days, making it a weak first experiment relative to the upstream discovery problem.",
    evidence: [
      metric("product-analytics", "desktop_checkout_baseline", "Desktop checkout baseline", "Observed strict desktop checkout-to-purchase completion."),
      metric("product-analytics", "checkout_experiment_treatment_rate", "Rate after a 10% relative lift", "The assumed detectable effect."),
      metric("product-analytics", "checkout_experiment_required_sessions", "Eligible sessions required", "Two-sided test, 5% significance, 80% power, equal assignment, full capture."),
      metric("product-analytics", "experiment_days", "Estimated duration", "At observed desktop checkout traffic."),
    ],
    implication:
      "Reformulate or deprioritize the generic checkout test until there is a stronger reason or a higher-volume product-controlled design.",
    limitation:
      "No checkout change was designed, no experiment was run, and no lift was observed.",
    visual: {
      kind: "image",
      title: "The proposed checkout test was slow for routine iteration",
      src: "/images/data-science/product-analytics/experiment-mde-sensitivity.png",
      alt: "Experiment planning chart showing how detectable lift changes the required sample and duration.",
      caption:
        "The calculation was a planning check, not an experiment result.",
    },
    sections: [
      {
        heading: "What assumptions mattered.",
        body: [
          "The calculation used a two-sided test, 5% significance level, 80% power, equal assignment, full capture, and strict desktop checkout sessions as the eligible unit.",
          "A 15% relative lift would still require about 39 days. That sensitivity check reinforced the same decision: solve a better upstream question first.",
        ],
      },
    ],
  },
  {
    slug: "data-methods",
    label: "Data & Methods",
    route: "/data-science/product-analytics/data-methods",
    orientation: "GA4 and BigQuery architecture",
    seoTitle: "Product Analytics: Data and Methods | Jose Chavez",
    metaDescription:
      "How GA4 ecommerce events were modeled into sessions, funnels, retention cohorts, transactions, and reporting marts.",
    question: "How were public GA4 events modeled into dependable product measures?",
    answer:
      "I used BigQuery SQL to extract event parameters, reconstruct sessions, enforce ordered funnel logic, build transaction-level reporting, and keep each metric tied to its grain.",
    evidence: [
      metric("product-analytics", "source_events", "Public source events", "The source was a bounded, obfuscated GA4 ecommerce sample."),
      metric("product-analytics", "eligible_sessions", "Eligible reconstructed sessions", "Sessions needed the required pseudonymous user and session identifiers."),
      metric("product-analytics", "transactions", "Unique transaction IDs", "Revenue reporting used transaction grain rather than event rows."),
    ],
    implication:
      "The methods page keeps the event modeling details available without forcing them into the first decision page.",
    limitation:
      "The project questions were descriptive and decision-oriented. SQL, uncertainty analysis, reconciliation, and experiment planning answered them directly; no predictive machine-learning model was needed.",
    visual: {
      kind: "process",
      title: "Events became decision-ready product tables",
      caption: "Different questions required different grains.",
      items: [
        "Event rows and nested parameters",
        "Item-event expansion",
        "Reconstructed sessions",
        "Strict ordered funnel",
        "Cohorts and transaction marts",
        "Python validation and experiment sizing",
      ],
    },
    sections: [
      {
        heading: "Why SQL carried the work.",
        body: [
          "The primary risk was not model choice; it was confusing events, sessions, pseudonymous IDs, items, transactions, and revenue. BigQuery SQL made those definitions explicit and reproducible.",
          "The pipeline extracted nested event parameters, reconstructed sessions, enforced the ordered funnel, built cohort and transaction marts, and checked bounded wildcard access and processing cost. Python entered after those definitions were stable, mainly for validation, uncertainty summaries, and experiment sizing.",
        ],
      },
    ],
  },
  {
    slug: "limits",
    label: "Limits",
    route: "/data-science/product-analytics/limits",
    orientation: "Sample boundaries",
    seoTitle: "Product Analytics: Limits | Jose Chavez",
    metaDescription:
      "What the GA4 ecommerce sample can and cannot establish about product behavior.",
    question: "What does this product analysis not prove?",
    answer:
      "It identifies where to investigate in a short public sample, but it does not prove design causality, current store performance, incrementality, margin, or lifetime value.",
    evidence: [
      metric("product-analytics", "source_events", "Observed public events", "The sample is historical and obfuscated."),
      metric("product-analytics", "week_one_retention", "Retention denominator", "First-observed IDs are not verified customer acquisition."),
      metric("product-analytics", "transactions", "Transaction count", "Transaction grain is separate from strict funnel sessions."),
    ],
    implication:
      "The next product work should form hypotheses and check instrumentation before treating the observed funnel location as a product-change mandate.",
    limitation:
      "Do not use the analysis to predict an individual visitor, claim that a page caused a purchase, compare channels causally, or describe a current production store.",
    visual: {
      kind: "limits",
      title: "The sample suggests where to investigate, not what caused behavior",
      caption: "The limits protect the recommendation from becoming too broad.",
      items: [
        "No causal design-failure claim.",
        "No current production-store claim.",
        "No acquisition-cost, margin, lifetime-value, or incrementality claim.",
        "No individual visitor prediction.",
      ],
    },
    sections: [
      {
        heading: "Why the recommendation remains conditional.",
        body: [
          "The data made discovery and landing context the best first investigation. It did not prove that a specific page, campaign, design element, or visitor segment caused the observed path.",
        ],
      },
    ],
  },
];

const mentalPages = [
  {
    slug: "overview",
    label: "Overview",
    route: "/data-science/mental-health-treatment-analytics",
    orientation: "Mental health analytics overview",
    seoTitle: "Mental Health Treatment Analytics | Jose Chavez",
    metaDescription:
      "A plain-language overview of a MEPS Panel 27 analysis of distress persistence, recorded care, and later functioning.",
    question:
      "How often did elevated psychological distress persist, what mental-health-related care appeared in the records, and how did persistent distress align with later daily functioning?",
    answer:
      "Average psychological distress barely changed, but that average concealed substantial movement among individuals. Elevated distress persisted for nearly two-thirds of the baseline-elevated group and was associated with more later activity limitation.",
    evidence: [
      metric("mental-health-treatment-analytics", "repeated_k6_adults", "Adults with repeated K6 measurements", "This is the population for the main longitudinal comparison."),
      metric("mental-health-treatment-analytics", "mean_k6_change", "Mean K6 change", "The average barely moved."),
      metric("mental-health-treatment-analytics", "persistent_elevated_k6", "Baseline-elevated adults remaining elevated", "Persistence was common among adults above the project threshold at baseline."),
      metric("mental-health-treatment-analytics", "treatment_among_elevated_k6", "Recorded care among baseline-elevated adults", "The selected records captured fills, condition-linked office visits, or both."),
      combinedMetric(
        "mental-health-treatment-analytics",
        ["activity_limit_persistent", "activity_limit_nonpersistent"],
        "Later activity-limitation comparison",
        "The difference is descriptive and noncausal.",
        ([persistent, nonpersistent]) => `${persistent.display} vs ${nonpersistent.display}`,
        ([persistent, nonpersistent]) => `${persistent.population}; ${nonpersistent.population}`,
      ),
    ],
    implication:
      "Longitudinal transitions were more informative than the population average alone, although the observational analysis cannot establish causes.",
    limitation:
      "This is a survey-weighted observational comparison. K6 is a screening measure, not a diagnosis. Prescription fills do not prove medication use or adherence. The selected records do not capture every form of care, and the comparisons do not establish that distress or treatment caused later activity limitation.",
    visual: {
      kind: "transition",
      title: "A near-zero average concealed movement in both directions",
      caption:
        "The project follows adults from baseline to follow-up; the arrows describe transitions, not causes.",
      items: [
        metric("mental-health-treatment-analytics", "persistent_elevated_k6", "Remained above threshold", "Among baseline-elevated adults."),
        metric("mental-health-treatment-analytics", "activity_limit_persistent", "Activity limitation with persistent elevated distress", "Follow-up activity-limitation response required."),
        metric("mental-health-treatment-analytics", "activity_limit_nonpersistent", "Activity limitation after moving below threshold", "Follow-up activity-limitation response required."),
      ],
    },
    sections: [
      {
        heading: "The overview follows people over time.",
        body: [
          "The central story is not medication classification or model comparison. Those matter later, but the first result is simpler: the mean barely changed while individuals moved, distress often persisted, and persistent distress aligned with more later activity limitation.",
          "A near-zero population average did not mean that individuals were unchanged. Following the same people over time revealed persistence and movement that the mean concealed.",
        ],
      },
    ],
  },
  {
    slug: "distress-over-time",
    label: "Distress Over Time",
    route: "/data-science/mental-health-treatment-analytics/distress-over-time",
    orientation: "Longitudinal distress",
    seoTitle: "Mental Health Analytics: Distress Over Time | Jose Chavez",
    metaDescription:
      "How repeated K6 measurements showed a near-zero average but substantial individual movement.",
    question: "Did psychological distress remain stable, improve, or worsen between the two measurements?",
    answer:
      "The population average barely changed, but individuals moved substantially in both directions, and elevated distress persisted for many adults.",
    evidence: [
      metric("mental-health-treatment-analytics", "repeated_k6_adults", "Repeated-measurement population", "Adults needed valid K6 scores at both time points and the relevant positive survey weight."),
      metric("mental-health-treatment-analytics", "baseline_elevated_k6", "Baseline elevated K6", "The threshold was a project definition for grouping transitions."),
      metric("mental-health-treatment-analytics", "persistent_elevated_k6", "Persistently elevated K6", "Many adults above the threshold at baseline remained above it."),
      metric("mental-health-treatment-analytics", "mean_k6_change", "Mean change", "The average did not summarize the movement well."),
    ],
    implication:
      "Averages were not enough; following the same people made the main pattern visible.",
    limitation:
      "K6 is a six-question screening scale for psychological distress. The project threshold is not a psychiatric diagnosis or a universal clinical cutoff.",
    visual: {
      kind: "image",
      title: "A near-zero average concealed movement in both directions",
      src: "/images/data-science/mental-health-treatment/k6-transitions.svg",
      alt: "K6 transition grid showing movement above and below the project threshold between two measurements.",
      caption: "The transition matrix groups adults by project threshold; it does not diagnose individuals.",
    },
    sections: [
      {
        heading: "Why the mean was incomplete.",
        body: [
          "The K6 score ranges from 0 to 24, with higher scores indicating greater distress. A near-zero mean change can occur when some people improve and others worsen by offsetting amounts.",
        ],
      },
    ],
  },
  {
    slug: "recorded-care",
    label: "Recorded Care",
    route: "/data-science/mental-health-treatment-analytics/recorded-care",
    orientation: "Selected care records",
    seoTitle: "Mental Health Analytics: Recorded Care | Jose Chavez",
    metaDescription:
      "What psychiatric prescription fills and condition-linked visits did and did not capture in MEPS Panel 27.",
    question: "What mental-health-related treatment appeared in the selected public records?",
    answer:
      "The records captured classified psychiatric prescription fills, condition-linked office visits, or both, but these sources represent only part of the surrounding care.",
    evidence: [
      metric("mental-health-treatment-analytics", "treatment_among_elevated_k6", "Recorded care among baseline-elevated adults", "The measure combines class-identified fills, condition-linked visits, or both."),
      metric("mental-health-treatment-analytics", "observed_fill_continuation", "Observed fill continuation", "This means a comparable class-identified fill appeared in 2023."),
      metric("mental-health-treatment-analytics", "delayed_care_elevated_k6", "Delayed care at baseline", "This is a reported access measure, not an explanation of cause."),
    ],
    implication:
      "The records can describe selected observed care patterns, but they should not be treated as a complete care history.",
    limitation:
      "A fill does not prove ingestion or adherence. A medication class does not identify the indication. No selected record does not mean no care occurred.",
    visual: {
      kind: "process",
      title: "Recorded care came from selected public-use files",
      caption: "The page explains the records before interpreting the percentages.",
      items: [
        "Prescription fills assigned to supported psychiatric classes",
        "Office visits linked to mental-health conditions",
        "Person-level summaries before population estimates",
        "Observed continuation, not adherence",
      ],
    },
    sections: [
      {
        heading: "Why classification was cautious.",
        body: [
          "Medication classes were identified through official coding groups, then summarized at the person level. I did not rank medication classes or interpret the records as treatment effectiveness.",
        ],
      },
    ],
  },
  {
    slug: "functioning-access",
    label: "Functioning & Access",
    route: "/data-science/mental-health-treatment-analytics/functioning-access",
    orientation: "Functioning and context",
    seoTitle: "Mental Health Analytics: Functioning and Access | Jose Chavez",
    metaDescription:
      "How persistent elevated distress aligned with later activity limitation and access context in an observational comparison.",
    question: "How did persistent elevated distress align with later functioning and healthcare circumstances?",
    answer:
      "Adults with persistent elevated distress had a higher observed rate of later activity limitation than adults whose distress fell below the project threshold, but the difference is descriptive and noncausal.",
    evidence: [
      metric("mental-health-treatment-analytics", "activity_limit_persistent", "Activity limitation with persistent elevated distress", "The denominator is adults with persistent elevated K6 and valid follow-up response."),
      metric("mental-health-treatment-analytics", "activity_limit_nonpersistent", "Activity limitation after moving below the threshold", "The comparison group also required a valid follow-up response."),
      metric("mental-health-treatment-analytics", "delayed_care_elevated_k6", "Delayed care among baseline-elevated adults", "Access context was measured, but not used as a causal explanation."),
    ],
    implication:
      "The result identifies a population pattern worth understanding with better causal designs or richer care histories.",
    limitation:
      "Health severity, physical conditions, access barriers, insurance, employment, utilization, spending, and unmeasured circumstances may differ between groups.",
    visual: {
      kind: "comparison",
      title: "Persistent elevated distress aligned with more later activity limitation",
      caption: "The comparison is unadjusted and observational.",
      items: [
        metric("mental-health-treatment-analytics", "activity_limit_persistent", "Persistent elevated K6", "Follow-up activity limitation."),
        metric("mental-health-treatment-analytics", "activity_limit_nonpersistent", "Moved below threshold", "Follow-up activity limitation."),
      ],
    },
    sections: [
      {
        heading: "Why this remains noncausal.",
        body: [
          "The groups were not randomized. Adults with persistent elevated distress may differ in many ways that also relate to later functioning.",
        ],
      },
    ],
  },
  {
    slug: "persistence-model",
    label: "Persistence Model",
    route: "/data-science/mental-health-treatment-analytics/persistence-model",
    orientation: "Exploratory prediction",
    seoTitle: "Mental Health Analytics: Persistence Model | Jose Chavez",
    metaDescription:
      "An exploratory prediction comparison for persistent elevated K6, with clinical-use limits kept explicit.",
    question:
      "Could baseline information distinguish which initially elevated adults would remain above the project's K6 threshold at follow-up?",
    answer:
      "The comparison found some predictive signal, but the evidence came from one internal split and did not establish a clinically useful or externally validated tool.",
    evidence: [
      metric("mental-health-treatment-analytics", "persistent_elevated_k6", "Modeled outcome prevalence", "The modeled population was the 748 baseline-elevated adults."),
      metric("mental-health-treatment-analytics", "persistence_logistic_pr_auc", "Best ranking", "Regularized logistic regression ranked persistence outcomes best in this one split."),
      metric("mental-health-treatment-analytics", "persistence_k6_rule_brier", "Lowest probability error", "The two-level baseline K6 rule had the lower probability error in this one comparison."),
    ],
    implication:
      "I retained the simpler K6 rule only as an understandable exploratory reference, not as a clinical tool.",
    limitation:
      "No clinical or operational use has been demonstrated. The model should not diagnose, prescribe, price insurance, rank people, deny care, or display individual risk.",
    visual: {
      kind: "image",
      title: "Probability accuracy mattered more than a flashier model name",
      src: "/images/data-science/mental-health-treatment/model-calibration.svg",
      alt: "Calibration chart for the exploratory mental-health persistence model comparison.",
      caption:
        "The comparison used one internal split and needs confirmation in another panel.",
    },
    sections: [
      {
        heading: "What the comparison actually tested.",
        body: [
          "The outcome was whether an adult whose Round 2 K6 score was at least 5 still had a K6 score of at least 5 at Round 4. Inputs were baseline information only.",
          "The model page translates ranking performance, probability error, threshold behavior, and validation limits before showing the technical names.",
          "The retained two-level rule separated baseline K6 scores of 5 to 8 from scores of 9 or higher. I kept it only as an understandable exploratory reference because it had the lowest probability error in this one comparison, while the regularized logistic regression ranked cases better.",
        ],
      },
    ],
  },
  {
    slug: "survey-methods",
    label: "Survey Methods",
    route: "/data-science/mental-health-treatment-analytics/survey-methods",
    orientation: "Survey estimation",
    seoTitle: "Mental Health Analytics: Survey Methods | Jose Chavez",
    metaDescription:
      "Why MEPS Panel 27 estimates require survey weights, eligible populations, and person-level aggregation.",
    question: "How were the MEPS estimates calculated without mixing populations or event grains?",
    answer:
      "I summarized prescription, condition, visit, access, utilization, expenditure, and functioning records to the person level, then used the survey design variables appropriate to each question.",
    evidence: [
      metric("mental-health-treatment-analytics", "panel_participants", "Panel 27 participants", "This is source scale, not the denominator for every estimate."),
      metric("mental-health-treatment-analytics", "repeated_k6_adults", "Repeated K6 adult population", "The main longitudinal analysis used a narrower eligible population."),
      metric("mental-health-treatment-analytics", "treatment_among_elevated_k6", "Baseline-elevated care subgroup", "Each question carries its own denominator."),
    ],
    implication:
      "Stating the eligible population beside each estimate prevents a result for one subgroup from being misread as a result for the whole panel.",
    limitation:
      "Survey estimates depend on valid responses, positive weights, missing-data rules, and the public-use variables available for each question.",
    visual: {
      kind: "process",
      title: "Different files became person-level survey estimates",
      caption: "Plain-language definitions come before variable names.",
      items: [
        "Longitudinal person file",
        "Prescription files",
        "Condition and office-visit files",
        "Condition-event links",
        "Person-level SQL summaries",
        "Python survey estimates with LSAQWT, LONGWT, VARSTR, and VARPSU",
      ],
    },
    sections: [
      {
        heading: "Why each denominator changes.",
        body: [
          "Some analyses require adults with repeated K6 measurements. Others require a baseline-elevated subgroup, a valid functioning response, or an observed fill. The page keeps those populations explicit instead of treating 8,292 panel participants as a universal denominator.",
          "The SQL work first summarized prescription, condition, office-visit, access, expenditure, and functioning records to the person level. Python then applied the relevant survey weights and design variables, including LSAQWT, LONGWT, VARSTR, and VARPSU, for the estimates that required them.",
        ],
      },
    ],
  },
  {
    slug: "limits",
    label: "Limits",
    route: "/data-science/mental-health-treatment-analytics/limits",
    orientation: "Clinical and causal boundaries",
    seoTitle: "Mental Health Analytics: Limits | Jose Chavez",
    metaDescription:
      "What the MEPS mental-health analysis cannot establish about diagnosis, care, treatment effects, or individual risk.",
    question: "What should the mental-health analysis not be used to claim?",
    answer:
      "It should not be read as diagnosis, treatment advice, medication ranking, insurance pricing, individual risk scoring, or evidence that treatment or distress caused later outcomes.",
    evidence: [
      metric("mental-health-treatment-analytics", "mean_k6_change", "Mean K6 change", "The mean does not summarize individual transitions."),
      metric("mental-health-treatment-analytics", "observed_fill_continuation", "Observed fill continuation", "Continuation is not adherence."),
      rangeMetric("mental-health-treatment-analytics", ["activity_limit_persistent", "activity_limit_nonpersistent"], "Activity-limitation comparison", "This comparison is descriptive, not causal."),
    ],
    implication:
      "The analysis is useful for population description and follow-up questions, not for individual clinical decisions.",
    limitation:
      "Screening is not diagnosis; prescription fills are not ingestion; no observed treatment is not necessarily unmet need; and the exploratory model lacks external validation.",
    visual: {
      kind: "limits",
      title: "The clinical boundary is deliberate",
      caption: "The limits page keeps the interpretation from sliding into unsupported medical claims.",
      items: [
        "No diagnosis or clinical recommendation.",
        "No claim that fills prove medication use or adherence.",
        "No treatment-effect or distress-causation claim.",
        "No medication ranking, insurance pricing, denial of care, or individual risk display.",
      ],
    },
    sections: [
      {
        heading: "Why the boundary matters.",
        body: [
          "Health records can feel more definitive than they are. The public files record selected events and survey answers; they do not contain the full clinical, personal, or causal history behind those events.",
        ],
      },
    ],
  },
];

export const PROJECT_NETWORKS = {
  "learning-analytics": {
    slug: "learning-analytics",
    title: learning.title,
    shortTitle: "Learning Analytics",
    domain: "Learning analytics",
    accent: "learning",
    summary: learning,
    landingCard: {
      problem:
        "Can weekly course records reveal an upcoming academic problem early enough for a person to review the situation and offer support?",
      finding:
        "Student disengagement became visible before course completion, but the assessment-warning signal was useful only for limited human review.",
      implication:
        "Weekly records could help prioritize which situations an instructor examines, but they should not make automatic decisions about students.",
      visual: "course-week timeline",
    },
    pages: learningPages,
  },
  "product-analytics": {
    slug: "product-analytics",
    title: product.title,
    shortTitle: "Product Analytics",
    domain: "Product analytics",
    accent: "product",
    summary: product,
    landingCard: {
      problem: "Where in the ecommerce journey should a product team investigate first?",
      finding:
        "The largest observed funnel loss occurred before product view, not among sessions that had already reached checkout.",
      implication:
        "Product discovery and landing context deserve investigation before a generic checkout redesign.",
      visual: "ordered funnel",
    },
    pages: productPages,
  },
  "mental-health-treatment-analytics": {
    slug: "mental-health-treatment-analytics",
    title: mental.title,
    shortTitle: "Mental Health Analytics",
    domain: "Healthcare analytics",
    accent: "mental",
    summary: mental,
    landingCard: {
      problem:
        "How often did elevated psychological distress persist, and how did persistent distress align with later functioning?",
      finding:
        "Near-zero average distress change concealed substantial individual movement, with elevated distress persisting for nearly two-thirds of the baseline-elevated group.",
      implication:
        "Longitudinal transitions were more informative than the population average alone, although the observational analysis cannot establish causes.",
      visual: "baseline-to-follow-up movement",
    },
    pages: mentalPages,
  },
};

export const PROJECT_NETWORK_SLUGS = Object.keys(PROJECT_NETWORKS);

export function getProjectNetwork(slug) {
  return PROJECT_NETWORKS[slug] || null;
}

export function getProjectPage(projectSlug, pageSlug = "overview") {
  const network = getProjectNetwork(projectSlug);
  if (!network) return null;
  return network.pages.find((page) => page.slug === pageSlug) || null;
}

export function getAllProjectNetworkRoutes() {
  return Object.values(PROJECT_NETWORKS).flatMap((network) =>
    network.pages.map((page) => ({
      project: network.slug,
      page: page.slug,
      route: page.route,
    })),
  );
}
