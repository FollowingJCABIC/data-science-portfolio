const COMMON_FILE_MAP = [
  { path: "src/data/", description: "Creates the practice data and checks that each record has the expected shape." },
  { path: "src/features/", description: "Builds the additional columns used by the models and prevents answers from leaking into the inputs." },
  { path: "src/models/", description: "Trains the simple comparisons and the learned models, then measures their results." },
  { path: "src/policies/", description: "Decides when a model result is useful and when the system should hold back." },
  { path: "tests/", description: "Checks that the pieces still work together when the project is run again." },
  { path: "reports/", description: "Contains the finished findings, figures, detailed checks, and model notes." },
];

export const DATA_SCIENCE_PROJECTS = [
  {
    slug: "learning-app-analytics",
    title: "Learning App Analytics",
    category: "Educational Decision Support",
    cardIntroduction:
      "An exploration of how practice data can help a learning app decide when to advance, review, or offer a hint.",
    heroStatement: "A learning product needs to offer support at the right moment without turning a learner into a score.",
    field: {
      name: "Learning analytics",
      introduction: [
        "A learning app leaves a trail of ordinary records: which problems were attempted, how long a response took, whether a hint was used, and how recent answers compared with earlier ones. Looking at those records together is often called learning analytics.",
        "I was less interested in whether a model could produce a label than in whether it could suggest a useful next step without pretending to understand the whole learner. That meant keeping the recent history visible, admitting uncertainty, and leaving the final meaning with a teacher, tutor, or learner.",
      ],
      principles: [
        "Learning unfolds over time, so one interaction rarely tells the whole story.",
        "A prediction should support instruction, not stand in for understanding.",
        "Evaluation must account for different learners, classes, and difficulty levels.",
      ],
    },
    visual: {
      accessibleLabel: "Practice activity flows through learning signals to a bounded support decision.",
      caption: "From practice to support",
      nodes: [
        { label: "01", title: "Practice", description: "Attempts, timing, hints, and recent performance." },
        { label: "02", title: "Learning signals", description: "Validated features and a calibrated model." },
        { label: "03", title: "Next step", description: "Advance, review, offer a hint, or ask for context." },
      ],
      note: "The model suggests a next step. It does not decide what a learner is capable of.",
    },
    question: "Could practice history help a learning app suggest a next step without making the decision for the learner?",
    summary:
      "This project uses 5,200 generated practice-session records with attempts, response times, hint use, recent accuracy, difficulty, and confidence. I used them to study a learning-product decision: when to advance, review, or offer a hint without letting an overconfident model frustrate a learner or withhold useful support.",
    projectStory: {
      motivation:
        "Adaptive learning tools often act on a thin slice of behavior. I wanted to examine what a more careful next-step system would require before it could make even a low-stakes suggestion.",
      approach:
        "I created realistic practice histories, kept each fictional learner separate during testing, compared simple rules with learned models, and checked where the selected model became unreliable.",
      interpretation:
        "The most useful result was not just a higher score. It was a process that separated a cautious suggestion from an automatic decision and showed the cases where more context was needed.",
    },
    findingsHeadline: "The model improved on simple rules, but context still mattered.",
    findings: [
      {
        title: "Recent learning history was informative",
        description:
          "Performance trends, hint use, and interaction patterns were more informative together than any single practice result.",
      },
      {
        title: "The middle cases remained the hardest",
        description:
          "Review and hint-needed examples overlapped more than the obvious advance cases, which is exactly where an automatic action would need restraint.",
      },
      {
        title: "Grouping changed the meaning of evaluation",
        description:
          "Holding learners apart during testing made the experiment a better test of generalization than mixing a learner's sessions across train and test sets.",
      },
    ],
    workflow: [
      {
        label: "01",
        title: "Create a transparent learning scenario",
        description:
          "Generate synthetic practice histories with explicit assumptions, uneven classes, missing values, and conflicting signals.",
      },
      {
        label: "02",
        title: "Build features from the learning sequence",
        description:
          "Combine current performance with recent accuracy, response timing, difficulty, confidence, and hint-use patterns.",
      },
      {
        label: "03",
        title: "Compare models and inspect their mistakes",
        description:
          "Test a majority baseline, a readable rule policy, linear models, random forests, and calibrated probabilities.",
      },
      {
        label: "04",
        title: "Turn predictions into cautious support",
        description:
          "Use confidence and context checks to advance, review, offer a hint, request more information, or abstain.",
      },
    ],
    syntheticDataNotice:
      "These scores describe the generated learning dataset. They are not evidence of outcomes for real learners.",
    dataset: {
      rows: "5,200",
      columns: 23,
      classes: ["advance", "review", "hint_needed"],
      groupIdentifier: "student_id",
    },
    selectedModel: "calibrated_random_forest_engineered",
    headlineMetrics: [
      { label: "Best macro F1", value: "0.758" },
      { label: "Best accuracy", value: "0.760" },
      { label: "Rule baseline macro F1", value: "0.415" },
      { label: "Robustness range", value: "0.735-0.749" },
    ],
    modelComparison: [
      { label: "Majority baseline", value: 0.19 },
      { label: "Transparent rule policy", value: 0.415, baseline: true },
      { label: "Logistic regression base", value: 0.749 },
      { label: "Random forest base", value: 0.749 },
      { label: "Random forest engineered", value: 0.751 },
      { label: "Calibrated random forest engineered", value: 0.758, selected: true },
    ],
    robustnessMetrics: [
      { label: "Random-row split", value: 0.749 },
      { label: "Grouped-student split", value: 0.74 },
      { label: "Temporal-proxy split", value: 0.735 },
    ],
    featureGroups: [
      "Practice performance and response timing",
      "Recent accuracy and engagement history",
      "Difficulty, hint use, and confidence signals",
      "Engineered interaction and trend features",
    ],
    syntheticAssumptions: [
      "Target labels are generated from explicit educational-product assumptions, not observed learning outcomes.",
      "Edge cases, class imbalance, missing values, and conflicting signals are intentionally represented.",
    ],
    leakageControls: [
      "The student identifier is used for grouping, never as a predictive feature.",
      "Grouped-student and temporal-proxy checks test whether random-row performance is overly optimistic.",
      "Feature exclusions and the transparent rule baseline keep generator assumptions visible.",
    ],
    decisionContext: {
      owner:
        "Teachers, tutors, and learning-product teams interpret the suggestion alongside the learner's recent work and the instructional goal.",
      caution: "A model score cannot establish readiness or explain why a learner struggled.",
      notAutomated: "The workflow does not autonomously advance a learner, deny support, or make a high-stakes educational decision.",
    },
    methods: [
      "Synthetic-data generation",
      "Data validation",
      "Feature engineering",
      "Multiclass classification",
      "Grouped splitting",
      "Probability calibration",
      "Transparent-rule comparison",
      "Slice and error analysis",
      "Decision-policy layer",
    ],
    diagnostics: {
      difficult: "Review and hint_needed had the lowest class recall in the synthetic test run, at roughly 0.734 and 0.731.",
      error: "Review was most often confused with advance; hint_needed misses were predicted as review.",
      whyGlobalIsInsufficient:
        "Overall accuracy can conceal minority-class misses and difficulty-specific behavior, so class recall, slices, and confidently wrong cases are reviewed separately.",
    },
    policyActions: ["Cautious next action", "Request more context", "Abstain", "Teacher or tutor review"],
    limitations: {
      shows: [
        "An end-to-end, reproducible multiclass modeling workflow",
        "Baseline discipline, calibration, grouped evaluation, and error review",
        "A product-policy layer that can withhold automatic action",
      ],
      doesNotShow: [
        "Which real learners should advance, review, or receive a hint",
        "Learning gains, classroom impact, fairness, or production readiness",
        "That calibrated confidence is equivalent to correctness",
      ],
    },
    responsibleUse:
      "This project demonstrates a synthetic educational modeling workflow. It does not prove which real learners should advance, review, or receive a hint.",
    technicalInterpretation:
      "The calibrated random forest led the reported synthetic run, while grouped and temporal checks remained close enough to support the workflow design. These numbers describe this constructed dataset only.",
    materials: [
      {
        type: "PDF",
        title: "Research dossier",
        detail: "14 pages covering the question, data design, methods, results, and limits.",
        href: "/downloads/data-science/learning-app-analytics/research-dossier.pdf",
        action: "Open PDF",
      },
      {
        type: "CSV",
        title: "Raw synthetic practice data",
        detail: "5,200 rows and 23 columns before feature engineering.",
        href: "/downloads/data-science/learning-app-analytics/synthetic-raw.csv",
        action: "Download raw CSV",
        download: true,
      },
      {
        type: "CSV",
        title: "Processed modeling data",
        detail: "5,200 rows and 30 columns, including the engineered features used by the models.",
        href: "/downloads/data-science/learning-app-analytics/processed-modeling-data.csv",
        action: "Download processed CSV",
        download: true,
      },
    ],
    fileMap: COMMON_FILE_MAP,
    artifactLinks: [],
  },
  {
    slug: "mindstate-signal-lab",
    title: "Mindstate Signal Lab",
    category: "Uncertainty-Aware Pattern Modeling",
    cardIntroduction:
      "A study of ambiguous personal signals that treats uncertainty and refusal as part of the model, not as afterthoughts.",
    heroStatement: "A reflection product has to be useful without turning an uncertain pattern into a diagnosis.",
    field: {
      name: "Uncertainty-aware machine learning",
      introduction: [
        "Sometimes the available information is incomplete, contradictory, or unlike anything a model saw before. I wanted to make that uncertainty part of the result instead of forcing every row into a confident category.",
        "Fictional reflections about energy, focus, sleep, and routine gave me a low-stakes way to explore that idea. These kinds of notes can matter to the person writing them, but they are not medical measurements. The model therefore had to be able to withhold an answer and could never turn a pattern into a health claim.",
      ],
      principles: [
        "Missing and conflicting information are part of the problem, not cleanup details.",
        "Confidence is useful only when paired with a clear option to abstain.",
        "Personal patterns do not become diagnoses because a model can classify them.",
      ],
    },
    visual: {
      accessibleLabel: "Personal reflection signals pass through uncertainty checks before a low-stakes pattern note.",
      caption: "From reflection to a bounded observation",
      nodes: [
        { label: "01", title: "Reflections", description: "Time-oriented, incomplete, and sometimes conflicting signals." },
        { label: "02", title: "Uncertainty", description: "Confidence, missingness, and disagreement checks." },
        { label: "03", title: "Response", description: "A pattern note, a request for context, or no output." },
      ],
      note: "The system explores patterns. It does not interpret health, diagnose, screen, or triage.",
    },
    question:
      "Can a model explore fictional reflection patterns and plainly say when it does not have enough information?",
    summary:
      "This project uses 6,240 generated reflection records describing energy, focus, sleep, routine, missing answers, and changes over time. I used them to study a product trust problem: incomplete self-reports can look more certain than they are, so the model needs to show confusion and be allowed to say, 'I do not know.'",
    projectStory: {
      motivation:
        "Many pattern-tracking tools present a neat conclusion even when the underlying information is sparse or contradictory. I wanted to design the refusal behavior first and see how that changed the rest of the modeling workflow.",
      approach:
        "I generated non-clinical reflection patterns with deliberate ambiguity, represented changes over time, compared learned models with a readable rule, and tested a separate policy for withholding uncertain outputs.",
      interpretation:
        "The experiment showed why a modest classifier should not be dressed up as insight about a person. Its useful contribution was the way it found incomplete cases, exposed uneven mistakes, and declined to classify weak evidence.",
    },
    findingsHeadline: "Uncertainty was the main result, not a problem to hide.",
    findings: [
      {
        title: "Ambiguous classes remained genuinely difficult",
        description:
          "The model often confused steady and uncertain patterns, showing that the constructed labels overlap in ways a single headline score cannot explain.",
      },
      {
        title: "Abstention changed the tradeoff",
        description:
          "Withholding low-confidence outputs improved accuracy on the remaining cases, but it also reduced coverage. Both parts of that tradeoff need to be shown together.",
      },
      {
        title: "The claim boundary shaped the design",
        description:
          "Keeping the project explicitly non-clinical affected the labels, language, decision policy, and interpretation of every result.",
      },
    ],
    workflow: [
      {
        label: "01",
        title: "Construct ambiguous reflection patterns",
        description:
          "Generate time-oriented rows with missing values, contradictory observations, and four deliberately overlapping pattern labels.",
      },
      {
        label: "02",
        title: "Represent change and missingness",
        description:
          "Build rolling summaries, day-to-day differences, missingness indicators, and conflict flags without treating absence as neutral.",
      },
      {
        label: "03",
        title: "Evaluate the model's uncertainty",
        description:
          "Compare baselines and learned models, then inspect class recall, subgroup results, confident errors, and behavior for people whose generated records were not used in training.",
      },
      {
        label: "04",
        title: "Allow the system to say nothing",
        description:
          "Route weak or conflicting evidence to a request for more context or abstention instead of forcing a pattern label.",
      },
    ],
    syntheticDataNotice:
      "These scores describe generated, non-clinical patterns. They do not validate any interpretation about a person's health.",
    dataset: {
      rows: "6,240",
      columns: 16,
      classes: ["steady", "strained", "recovering", "uncertain"],
      groupIdentifier: "user_id",
    },
    selectedModel: "random_forest_engineered",
    abstentionModel: "abstention_random_forest_engineered",
    headlineMetrics: [
      { label: "Best macro F1", value: "0.483" },
      { label: "Best accuracy", value: "0.488" },
      { label: "Heuristic macro F1", value: "0.257" },
      { label: "Abstention coverage", value: "22.4%" },
      { label: "Retained accuracy", value: "71.4%" },
    ],
    modelComparison: [
      { label: "Majority baseline", value: 0.142 },
      { label: "Transparent heuristic", value: 0.257, baseline: true },
      { label: "Logistic regression base", value: 0.465 },
      { label: "Random forest base", value: 0.462 },
      { label: "Random forest engineered", value: 0.483, selected: true },
    ],
    robustnessMetrics: [
      { label: "Random-row split", value: 0.481 },
      { label: "Grouped-user split", value: 0.478 },
      { label: "Temporal-proxy split", value: 0.48 },
    ],
    featureGroups: [
      "Synthetic self-reflection and engagement signals",
      "Missingness indicators and conflicting-signal flags",
      "Rolling summaries and day-to-day differences",
      "Confidence and abstention-policy inputs",
    ],
    syntheticAssumptions: [
      "Labels and self-report fields are generated patterns, not validated psychological measures.",
      "Ambiguous, contradictory, and missing observations are intentionally included.",
    ],
    leakageControls: [
      "The user identifier is reserved for grouped evaluation and excluded from predictive inputs.",
      "A temporal proxy and grouped-user split probe whether repeated-user patterns inflate performance.",
      "The standard model is evaluated separately from the abstention policy.",
    ],
    decisionContext: {
      owner:
        "The person recording the reflections remains the owner of their meaning. The system can only surface a low-stakes pattern or ask for more context.",
      caution: "The labels have no clinical standing, and confidence does not make them diagnostic.",
      notAutomated: "The system does not diagnose, screen, predict, treat, or triage any health or mental-health condition.",
    },
    methods: [
      "Synthetic time-oriented signals",
      "Missingness modeling",
      "Rolling and difference features",
      "Grouped-user evaluation",
      "Temporal-proxy evaluation",
      "Confidence analysis",
      "Abstention",
      "Slice and class diagnostics",
      "Human-review routing",
    ],
    diagnostics: {
      difficult: "Steady was the most difficult synthetic class, with 0.222 recall in the reported test diagnostics.",
      error: "The most common confusion was steady predicted as uncertain, occurring in 233 synthetic test cases.",
      whyGlobalIsInsufficient:
        "A single score hides severe class-specific asymmetry and says nothing about whether the synthetic labels have real-world meaning.",
    },
    policyActions: ["Low-stakes pattern note", "Request more context", "Abstain", "Human review"],
    limitations: {
      shows: [
        "Explicit modeling of uncertainty, missingness, and conflicting inputs",
        "The tradeoff between abstention coverage and retained accuracy",
        "Careful non-diagnostic language and human-review routing",
      ],
      doesNotShow: [
        "A valid clinical construct, diagnosis, screen, treatment, or triage system",
        "Safety, fairness, benefit, or validity for real people",
        "That abstention alone makes an invalid label meaningful",
      ],
    },
    responsibleUse:
      "Synthetic, non-clinical demonstration. This project does not diagnose, screen, predict, treat, or triage any health or mental-health condition.",
    technicalInterpretation:
      "The selected model remained modest on the synthetic classification task. The more informative result was the abstention policy: it retained fewer cases in exchange for greater accuracy on the subset it did classify.",
    materials: [
      {
        type: "PDF",
        title: "Research dossier",
        detail: "14 pages covering the non-clinical framing, uncertainty design, results, and limits.",
        href: "/downloads/data-science/mindstate-signal-lab/research-dossier.pdf",
        action: "Open PDF",
      },
      {
        type: "CSV",
        title: "Raw synthetic reflection data",
        detail: "6,240 rows and 16 columns before feature engineering.",
        href: "/downloads/data-science/mindstate-signal-lab/synthetic-raw.csv",
        action: "Download raw CSV",
        download: true,
      },
      {
        type: "CSV",
        title: "Processed modeling data",
        detail: "6,240 rows and 30 columns, including rolling, difference, and missingness features.",
        href: "/downloads/data-science/mindstate-signal-lab/processed-modeling-data.csv",
        action: "Download processed CSV",
        download: true,
      },
    ],
    fileMap: COMMON_FILE_MAP,
    artifactLinks: [],
  },
  {
    slug: "learning-analytics",
    title: "Learning Analytics: Engagement, Assessment, and Outcome Forecasting",
    homeLabel: "Learning data",
    homeTitle: "Disengagement showed up before the course was over.",
    homeIntroduction:
      "Nearly one in three recorded course attempts ended in withdrawal. Typical activity fell from 70 clicks in week 2 to 18.5 by week 12, and from 26 to 10 as recorded withdrawal approached.",
    homeProblem:
      "Educators may want earlier evidence of assessment difficulty, but a useful warning must leave time to respond without labeling students or overwhelming staff.",
    homeChallenge:
      "Repeated course attempts and weekly records must be evaluated in time order, using only information available at each course week.",
    homeDecision:
      "I built a time-safe weekly assessment forecast for human review and rejected the withdrawal model for individual use.",
    homeBoundary:
      "Clicks do not measure learning, and the records do not explain why a student withdrew.",
    homeMethods:
      "PostgreSQL, Python, point-in-time features, complete-presentation holdouts, calibration, and threshold workload analysis.",
    category: "SQL + Python Learning Analytics",
    cardIntroduction:
      "A PostgreSQL-first study of real OULAD records, from relational modeling and weekly engagement marts to time-aware outcome forecasting.",
    heroStatement: "Studying how learning-platform activity and assessment histories unfold over time.",
    field: {
      name: "Learning analytics and analytics engineering",
      introduction: [
        "Learning analytics examines records created across learning environments, including course activity and assessment histories. Analytics engineering makes those records dependable by defining their grain, relationships, quality checks, and reusable metrics before analysis begins.",
        "This project treats platform clicks as limited traces rather than direct evidence of effort or understanding. Its purpose is to build a transparent analytical system and test what can be forecast from information available at a stated moment.",
      ],
      principles: [
        "Student records and unique students are different analytical units.",
        "A forecast may use only information available by its weekly snapshot.",
        "Historical association does not establish why an outcome occurred.",
      ],
    },
    visual: {
      accessibleLabel: "Course records are organized, checked, analyzed, and explained.",
      caption: "How I worked through the course records",
      nodes: [
        { label: "01", title: "Understand", description: "I opened seven linked files and learned what each row meant." },
        { label: "02", title: "Organize and check", description: "I connected the tables in PostgreSQL and tested the relationships." },
        { label: "03", title: "Analyze and explain", description: "I used SQL and Python to answer the questions and test the forecast." },
      ],
      note: "I kept the original records, the checks, and the reported results connected throughout the project.",
    },
  },
  {
    slug: "product-analytics",
    title: "Product Analytics: Funnel, Retention, and Revenue Intelligence",
    homeLabel: "Product data",
    homeTitle: "Checkout was not the bottleneck. Product discovery was.",
    homeIntroduction:
      "Only 21.4% of sessions reached a product view, while 52.3% of strict checkout sessions ended in purchase. The largest measurable opportunity was upstream.",
    homeProblem:
      "A product team needs to decide whether discovery, checkout, retention, or another part of the journey deserves attention first.",
    homeChallenge:
      "Events, items, sessions, users, cohorts, and transactions have different row meanings and must be reconciled before rates or revenue are trusted.",
    homeDecision:
      "I rejected a checkout test that would need about 87 days and redirected the next experiment toward higher-volume discovery behavior.",
    homeBoundary:
      "The historical, obfuscated sample identifies where to investigate; it does not show that a page design caused the loss.",
    homeMethods:
      "BigQuery SQL, nested event modeling, session reconstruction, ordered funnels, retention, revenue reconciliation, and experiment sizing.",
    category: "SQL + Python Product Analytics",
    cardIntroduction:
      "A GoogleSQL study showing where an ecommerce journey loses momentum and why the first proposed checkout experiment should wait.",
    heroStatement: "Turning an ecommerce event stream into a defensible product decision.",
    field: {
      name: "Product analytics and analytics engineering",
      introduction: [
        "Product analytics studies how people encounter and use a product. In an ecommerce setting, that can include discovery, cart activity, checkout, purchase, return behavior, and the acquisition context around a session.",
        "The work becomes credible when the definitions are as inspectable as the outputs. Events, sessions, items, transactions, and first-observed cohorts are different analytical units, and each one changes what a rate or total means.",
      ],
      principles: [
        "A metric is only useful when its numerator, denominator, grain, and exclusions are explicit.",
        "Observed segment differences identify questions to investigate, not causal effects.",
        "An experiment follows evidence and a product decision; it does not substitute for either.",
      ],
    },
    visual: {
      accessibleLabel:
        "Public ecommerce events are organized into a customer journey and used to support a product decision.",
      caption: "How I followed the ecommerce journey",
      nodes: [
        { label: "01", title: "Understand", description: "I learned how the public event records describe products and sessions." },
        { label: "02", title: "Follow the journey", description: "I traced discovery, cart, checkout, purchase, and return behavior." },
        { label: "03", title: "Decide carefully", description: "I measured the opportunity and checked whether an experiment was justified." },
      ],
      note: "The quality checks changed the recommendation: the first proposed checkout experiment should wait.",
    },
  },
  {
    slug: "ecommerce-performance-bi",
    title: "Ecommerce Performance BI Dashboard",
    homeLabel: "Business intelligence",
    homeTitle: "The revenue decline was larger than the traffic decline.",
    homeIntroduction:
      "Revenue fell 54.8% between equal 46-day periods. The dashboard showed that lower traffic, a weaker transaction-session rate, and a lower average order value all contributed.",
    homeProblem:
      "A product or growth team needs one dependable place to review performance, locate the largest changes, and decide what deserves investigation.",
    homeChallenge:
      "Sessions, transactions, funnel stages, channels, devices, and products require different counting rules before they can share one dashboard.",
    homeDecision:
      "I built a four-view Tableau workbook and directed the next investigation toward discovery and landing context.",
    homeBoundary:
      "The historical public sample describes recorded behavior; it does not prove why revenue changed or which intervention would reverse it.",
    homeMethods:
      "BigQuery reporting tables, Python metric reconciliation, Tableau Hyper extracts, Tableau Public, and dashboard QA.",
    category: "Tableau Business Intelligence",
    cardIntroduction:
      "A four-view Tableau workbook built from SQL reporting tables and independently validated in Python.",
    heroStatement:
      "Turning governed ecommerce measures into a weekly performance review.",
    field: {
      name: "Business intelligence and performance reporting",
      introduction: [
        "Business intelligence gives a team a shared place to review what changed and decide which questions deserve deeper analysis.",
        "This project keeps the SQL definitions, Python checks, and Tableau presentation connected so the dashboard can be traced back to the records that produced it.",
      ],
      principles: [
        "Every KPI needs a clear numerator, denominator, time period, and counting rule.",
        "A dashboard should lead to a useful question without pretending that a comparison proves causation.",
        "Published reporting should contain only the public, aggregated data needed for the view.",
      ],
    },
    visual: {
      accessibleLabel:
        "SQL reporting tables are checked in Python and presented in an interactive Tableau dashboard.",
      caption: "From trusted measures to a business review",
      nodes: [
        { label: "01", title: "Prepare", description: "Build reporting tables with explicit KPI definitions." },
        { label: "02", title: "Check", description: "Recalculate every released measure in Python." },
        { label: "03", title: "Present", description: "Organize the findings into four Tableau views." },
      ],
      note: "The dashboard supports investigation. It does not establish why a metric changed.",
    },
  },
  {
    slug: "mental-health-treatment-analytics",
    title: "Mental Health Treatment Analytics",
    homeLabel: "Healthcare data",
    homeTitle: "The average barely moved. The people did.",
    homeIntroduction:
      "Average K6 change was nearly zero, yet 65.4% of adults elevated at baseline remained elevated. Later activity limitation was 22.7% in that group versus 10.4% among adults who moved below the threshold.",
    homeProblem:
      "Mental-health symptoms, access to care, daily functioning, healthcare use, and spending are often studied separately even though they can describe the same person's experience.",
    homeChallenge:
      "The work had to connect people, prescriptions, conditions, and visits without overstating what the available records or observational comparisons could show.",
    homeDecision:
      "I shifted the analysis from one average toward persistence, recorded care, functioning, and a simpler prediction rule that calibrated better.",
    homeBoundary:
      "The survey is observational: screening scores are not diagnoses, recorded fills are not adherence, and treatment effects cannot be inferred.",
    homeMethods:
      "MEPS Panel 27, PostgreSQL, Python, validated record linkage, official medication classes, population estimates, longitudinal transitions, and calibration.",
    category: "Healthcare SQL + Survey Statistics",
    cardIntroduction:
      "A two-year population-health analysis connecting psychological distress, recorded care, access barriers, functioning, healthcare use, and spending.",
    heroStatement:
      "Understanding where care appears in the records, where access or continuity gaps remain, and how persistent distress relates to later outcomes.",
    field: {
      name: "Healthcare analytics and observational research",
      introduction: [
        "Healthcare analytics brings together records created at different levels: people, visits, conditions, prescriptions, and expenditures. Before a finding can be trusted, those row types must be connected without multiplying people or mistaking an event record for a complete clinical history.",
        "MEPS adds another responsibility. National estimates must respect survey weights, strata, and primary sampling units, while longitudinal outcomes require the weight designed for the people who completed those measures.",
      ],
      principles: [
        "A prescription fill is an observed event, not proof of adherence or response.",
        "PHQ-2 and K6 are psychological-distress screening measures, not clinical diagnoses.",
        "Treatment groups differ before treatment, so associations are not treatment effects.",
      ],
    },
    visual: {
      accessibleLabel:
        "Public healthcare records are connected to study how distress, recorded care, access, and later outcomes relate over time.",
      caption: "How I followed distress, care, and later outcomes",
      nodes: [
        { label: "01", title: "Understand", description: "I learned what the person, prescription, condition, and visit files recorded." },
        { label: "02", title: "Connect and check", description: "I joined the records without accidentally multiplying people or events." },
        { label: "03", title: "Estimate and explain", description: "I followed patterns over time and kept uncertainty visible." },
      ],
      note: "I used real public-use data, but I did not publish person-level records or treat associations as medical advice.",
    },
  },
];

export function getDataScienceProject(slug) {
  return DATA_SCIENCE_PROJECTS.find((project) => project.slug === slug);
}
