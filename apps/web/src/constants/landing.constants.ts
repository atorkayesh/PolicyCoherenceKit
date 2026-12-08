/**
 * Landing page texts and the illustrative preview. The preview is fixed sample data written out in
 * full (labels, scores, edges), so the browser derives nothing from it; it never shows real results.
 */

/** In-page section anchors, used by the header links and the hero's secondary button. */
export const LANDING_SECTIONS = {
  WHY: "why-it-matters",
  HOW: "how-it-works",
  FAQ: "faq",
} as const;

export const LANDING_NAV: readonly { label: string; id: string }[] = [
  { label: "Why it matters", id: LANDING_SECTIONS.WHY },
  { label: "How it works", id: LANDING_SECTIONS.HOW },
  { label: "FAQ", id: LANDING_SECTIONS.FAQ },
];

/** Public documentation: the project README on GitHub. */
export const DOCUMENTATION_URL =
  "https://github.com/atorkayesh/PolicyCoherenceKit#readme";

export const HERO_TEXT = {
  EYEBROW: "Policy interactions · Analytical software",
  HEADLINE: "See how policies work together.",
  BODY: "Identify synergies, tensions and hidden dependencies across policies, using structured assessments from multiple decision-makers.",
  PRIMARY: "Open the toolkit",
  SECONDARY: "Explore the approach",
  META: ["Multi-perspective assessments", "Network and coherence analytics"],
} as const;

export const PREVIEW_TEXT = {
  BRAND: "Policy Coherence Kit",
  BADGE: "Illustrative preview",
  KICKER: "Analysis / 01",
  TITLE: "Where policies align, or clash.",
  SUBTITLE: "Explore an example policy interaction matrix.",
  MATRIX_TAB: "Interaction matrix",
  NETWORK_TAB: "Policy network",
  FOOTNOTE: "Illustrative policy relationships · sample values",
  DOCS: "Documentation",
  MATRIX_LABEL:
    "Sample interaction matrix: rows influence columns, rated from −3 to +3",
  NETWORK_LABEL:
    "Sample policy network: green arrows reinforce, red arrows constrain",
  DIAGONAL: "—",
} as const;

/** Sample policies of the preview. */
export const PREVIEW_POLICIES = ["P1", "P2", "P3", "P4"] as const;

/** One sample cell: the rating label (for its colour token) and the score shown. */
export interface PreviewCell {
  label: string;
  score: string;
}

/** Sample ratings, row influences column; `null` is the diagonal. */
export const PREVIEW_MATRIX: readonly (readonly (PreviewCell | null)[])[] = [
  [
    null,
    { label: "Reinforcing", score: "+2" },
    { label: "Constraining", score: "−1" },
    { label: "Enabling", score: "+1" },
  ],
  [
    { label: "Enabling", score: "+1" },
    null,
    { label: "Counteracting", score: "−2" },
    { label: "Reinforcing", score: "+2" },
  ],
  [
    { label: "Constraining", score: "−1" },
    { label: "Enabling", score: "+1" },
    null,
    { label: "Constraining", score: "−1" },
  ],
  [
    { label: "Reinforcing", score: "+2" },
    { label: "Neutral", score: "0" },
    { label: "Enabling", score: "+1" },
    null,
  ],
];

/** Sample network: node positions in a 320×200 view box and signed edges. */
export const PREVIEW_NODES: readonly { id: string; x: number; y: number }[] = [
  { id: "P1", x: 60, y: 100 },
  { id: "P2", x: 160, y: 40 },
  { id: "P3", x: 160, y: 160 },
  { id: "P4", x: 260, y: 100 },
];

export const PREVIEW_EDGES: readonly {
  from: string;
  to: string;
  positive: boolean;
}[] = [
  { from: "P1", to: "P2", positive: true },
  { from: "P2", to: "P4", positive: true },
  { from: "P4", to: "P1", positive: true },
  { from: "P2", to: "P3", positive: false },
  { from: "P3", to: "P4", positive: false },
  { from: "P1", to: "P3", positive: false },
];

export const STRIP_TEXT = {
  LEFT: "Interaction · Coherence · Networks",
  RIGHT: "Evidence for more coherent policy",
} as const;

export const WHY_TEXT = {
  KICKER: "Why it matters",
  TITLE: "Policies rarely act alone.",
  BODY: "A climate measure can support an energy target and strain a water goal at the same time. When these interactions stay implicit, trade-offs surface late and synergies go unused. Making them explicit lets you discuss them with evidence instead of intuition.",
  POINTS: [
    {
      title: "Make trade-offs visible",
      body: "Every pair of policies gets a rating, so tensions show up before they become problems.",
    },
    {
      title: "Bring perspectives together",
      body: "Each decision-maker rates on their own; the toolkit combines the ratings with a method you choose.",
    },
    {
      title: "Find the policies that matter most",
      body: "Coherence scores and network centrality show which policies drive the system and which depend on it.",
    },
  ],
} as const;

/** The 7-point scale shown in "How it works" (labels match the toolkit's rating colours). */
export const SCALE_SAMPLE: readonly { label: string; score: string }[] = [
  { label: "Cancelling", score: "−3" },
  { label: "Counteracting", score: "−2" },
  { label: "Constraining", score: "−1" },
  { label: "Neutral", score: "0" },
  { label: "Enabling", score: "+1" },
  { label: "Reinforcing", score: "+2" },
  { label: "Indivisible", score: "+3" },
];

export const HOW_TEXT = {
  KICKER: "How it works",
  TITLE: "From individual ratings to a shared picture.",
  STEPS: [
    {
      title: "Set up the project",
      body: "Name the project, add the decision-makers and list the policies, or import an Excel workbook with one sheet per decision-maker.",
    },
    {
      title: "Rate the interactions",
      body: "Each decision-maker rates how every policy influences every other one, on a 7-point scale from Cancelling to Indivisible.",
    },
    {
      title: "Combine the ratings",
      body: "Choose average, median, majority rule or weighted aggregation, and settle any ties.",
    },
    {
      title: "Explore the results",
      body: "Read the insights, coherence scores, range of influence, PCA and the policy network, get an optional AI interpretation, and export the matrices and scores to Excel.",
    },
  ],
  SCALE_LABEL: "Rating scale",
} as const;

export const FAQ_TEXT = {
  KICKER: "FAQ",
  TITLE: "Questions you might have.",
  ITEMS: [
    {
      question: "Do I need to install anything?",
      answer: "No. The toolkit runs in your browser.",
    },
    {
      question: "Is my data stored?",
      answer:
        "No. Your answers live only in this browser tab and are sent to the server just to compute the results. Reloading the page clears them, so export your results before you leave. If you ask for an AI interpretation, the policy names and results are also sent to the AI provider you choose.",
    },
    {
      question: "Can I import existing ratings?",
      answer:
        "Yes. Upload an Excel workbook with one sheet per decision-maker, policy names in the first row and column, and rating labels in the cells.",
    },
    {
      question: "How many decision-makers do I need?",
      answer:
        "One is enough to start. With fewer than three, ratings are averaged; choosing median, majority rule or weighted aggregation needs at least three.",
    },
    {
      question: "How does the AI interpretation handle my API key?",
      answer:
        "You paste your own key for each request. It is used only for that request and is never saved.",
    },
  ],
} as const;
