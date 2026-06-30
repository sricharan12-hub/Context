const STOP_WORDS = new Set(["a", "an", "and", "app", "can", "for", "from", "get", "of", "the", "to", "use", "user", "with"])
const HIGH_SENSITIVITY_PREFIXES = ["identity", "diet.allergy"];

export const contextMatchingExamples = Object.freeze([
  {
    app_field: "food restrictions",
    memact_fields: ["diet.preference", "diet.allergy"],
    reason: "Food restriction onboarding can use approved diet preference and allergy memory."
  },
  {
    app_field: "workout goal",
    memact_fields: ["fitness.goal"],
    reason: "Fitness goal maps to accepted fitness goal memory."
  },
  {
    app_field: "preferred name",
    memact_fields: ["identity.preferred_name"],
    reason: "A preferred-name field should use explicit identity memory only."
  },
  {
    app_field: "learning goals",
    memact_fields: ["education.learning_goals"],
    reason: "Learning goals map to accepted education memory."
  },
  {
    app_field: "budget range",
    memact_fields: ["shopping.budget"],
    reason: "Budget range maps to accepted shopping budget memory."
  },
  // Expanded synonyms
  {
    app_field: "dietary preferences",
    memact_fields: ["diet.preference"],
    reason: "Dietary preferences map to diet.preference memory."
  },
  {
    app_field: "dietary restrictions",
    memact_fields: ["diet.allergy"],
    reason: "Dietary restrictions map to diet.allergy memory."
  },
  {
    app_field: "food allergies",
    memact_fields: ["diet.allergy"],
    reason: "Food allergies map to diet.allergy memory."
  },
  {
    app_field: "workout setup",
    memact_fields: ["fitness.goal"],
    reason: "Workout setup maps to fitness.goal memory."
  },
  {
    app_field: "fitness objective",
    memact_fields: ["fitness.goal"],
    reason: "Fitness objective maps to fitness.goal memory."
  },
  {
    app_field: "learning style",
    memact_fields: ["learning.study_style"],
    reason: "Learning style maps to learning.study_style memory."
  },
  {
    app_field: "study schedule",
    memact_fields: ["learning.schedule"],
    reason: "Study schedule maps to learning.schedule memory."
  },
  {
    app_field: "display name",
    memact_fields: ["identity.preferred_name"],
    reason: "Display name maps to identity.preferred_name memory."
  },
  {
    app_field: "username",
    memact_fields: ["identity.preferred_username"],
    reason: "Username maps to identity.preferred_username memory."
  },
  {
    app_field: "laptop budget",
    memact_fields: ["shopping.laptop.budget"],
    reason: "Laptop budget maps to shopping.laptop.budget memory."
  },
  {
    app_field: "purchase budget",
    memact_fields: ["shopping.budget"],
    reason: "Purchase budget maps to shopping.budget memory."
  },
  {
    app_field: "budget limit",
    memact_fields: ["shopping.budget"],
    reason: "Budget limit maps to shopping.budget memory."
  },
  // --- Learning synonyms ---
  {
    app_field: "preferred format",
    memact_fields: ["learning.stable_preferences.preferred_format"],
    reason: "Preferred format maps to learning preferred format memory."
  },
  {
    app_field: "learning pace",
    memact_fields: ["learning.stable_preferences.preferred_pace"],
    reason: "Learning pace maps to learning preferred pace memory."
  },
  {
    app_field: "study pace",
    memact_fields: ["learning.stable_preferences.preferred_pace"],
    reason: "Study pace maps to learning preferred pace memory."
  },
  {
    app_field: "explanation style",
    memact_fields: ["learning.stable_preferences.explanation_style"],
    reason: "Explanation style maps to learning explanation style memory."
  },
  {
    app_field: "session length",
    memact_fields: ["learning.stable_preferences.session_length_preference"],
    reason: "Session length maps to learning session length preference memory."
  },
  {
    app_field: "active topics",
    memact_fields: ["learning.current_goals.active_topics"],
    reason: "Active topics maps to learning current goals active topics memory."
  },
  {
    app_field: "current difficulty",
    memact_fields: ["learning.current_goals.current_difficulty"],
    reason: "Current difficulty maps to learning current difficulty memory."
  },
  // --- Shopping synonyms ---
  {
    app_field: "preferred categories",
    memact_fields: ["shopping.preferred_categories"],
    reason: "Preferred categories maps to shopping preferred categories memory."
  },
  {
    app_field: "disliked categories",
    memact_fields: ["shopping.disliked_categories"],
    reason: "Disliked categories maps to shopping disliked categories memory."
  },
  {
    app_field: "preferred brands",
    memact_fields: ["shopping.preferred_brands"],
    reason: "Preferred brands maps to shopping preferred brands memory."
  },
  {
    app_field: "shopping format",
    memact_fields: ["shopping.preferred_format"],
    reason: "Shopping format maps to shopping preferred format memory."
  },
  {
    app_field: "purchase frequency",
    memact_fields: ["shopping.purchase_frequency"],
    reason: "Purchase frequency maps to shopping purchase frequency memory."
  },
  {
    app_field: "spending range",
    memact_fields: ["shopping.budget"],
    reason: "Spending range maps to shopping budget memory."
  },
  {
    app_field: "price range",
    memact_fields: ["shopping.budget"],
    reason: "Price range maps to shopping budget memory."
  },
  // --- Fitness synonyms ---
  {
    app_field: "fitness goal",
    memact_fields: ["fitness.goal"],
    reason: "Fitness goal maps to fitness goal memory."
  },
  {
    app_field: "activity level",
    memact_fields: ["fitness.activity_level"],
    reason: "Activity level maps to fitness activity level memory."
  },
  {
    app_field: "workout type",
    memact_fields: ["fitness.preferred_workout_type"],
    reason: "Workout type maps to fitness preferred workout type memory."
  },
  {
    app_field: "preferred workout",
    memact_fields: ["fitness.preferred_workout_type"],
    reason: "Preferred workout maps to fitness preferred workout type memory."
  },
  {
    app_field: "equipment available",
    memact_fields: ["fitness.equipment_available"],
    reason: "Equipment available maps to fitness equipment available memory."
  },
  {
    app_field: "dietary preference",
    memact_fields: ["diet.preference"],
    reason: "Dietary preference maps to diet.preference memory."
  },
  {
    app_field: "meal preference",
    memact_fields: ["diet.preference"],
    reason: "Meal preference maps to diet.preference memory."
  },
  {
    app_field: "food preference",
    memact_fields: ["diet.preference"],
    reason: "Food preference maps to diet.preference memory."
  },
  // --- Identity synonyms ---
  {
    app_field: "full name",
    memact_fields: ["identity.preferred_name"],
    reason: "Full name maps to identity preferred name memory."
  },
  {
    app_field: "handle",
    memact_fields: ["identity.preferred_username"],
    reason: "Handle maps to identity preferred username memory."
  },
  {
    app_field: "screen name",
    memact_fields: ["identity.preferred_username"],
    reason: "Screen name maps to identity preferred username memory."
  },
  {
    app_field: "profile name",
    memact_fields: ["identity.preferred_name"],
    reason: "Profile name maps to identity preferred name memory."
  },
  {
    app_field: "timezone",
    memact_fields: ["identity.timezone"],
    reason: "Timezone maps to identity timezone memory."
  },
  {
    app_field: "language preference",
    memact_fields: ["identity.language"],
    reason: "Language preference maps to identity language memory."
  }
])

const SYNONYM_FIELDS = Object.freeze(Object.fromEntries(
  contextMatchingExamples.map((example) => [normalize(example.app_field), example.memact_fields])
))

export class LocalContextMatcher {
  constructor({ threshold = 0.12 } = {}) {
    this.threshold = Number(threshold)
    this.kind = "local_keyword_overlap"
  }

  match(requestedContext = [], memoryRecords = []) {
    return matchContextFields(requestedContext, memoryRecords, { threshold: this.threshold })
  }
}

export class SemanticContextMatcher extends LocalContextMatcher {
  constructor(options = {}) {
    super(options)
    this.kind = "semantic_placeholder"
  }
}

export function createContextMatcher(options = {}) {
  return new LocalContextMatcher(options)
}

// --- Contradiction Resolution for Overlapping Claim Classes ---
//
// Resolves conflicts when a short-term Intent contradicts a long-term Habit or
// Preference on the same overlapping key (e.g. an Intent "booking a hotel in
// Paris" against a Habit "normally travels to Tokyo").
//
// The guiding rule from the protocol backlog: prioritize the Intent for the
// duration of the active task WITHOUT overwriting the long-term claim. We never
// mutate the input claims; instead we return a "resolution tree" per overlap
// key describing which claim is active, which are temporarily overridden, and
// when each override lapses. Once the Intent expires the long-term claim
// transparently reactivates because its value was never destroyed.

export const CLAIM_CLASSES = Object.freeze({
  INTENT: "intent", // short-term, typically time-bounded
  PREFERENCE: "preference", // long-term, explicitly stated
  HABIT: "habit", // long-term, behaviourally observed
})

// Higher wins. An active Intent outranks a Preference, which outranks a Habit.
const CLAIM_CLASS_PRIORITY = Object.freeze({
  [CLAIM_CLASSES.INTENT]: 3,
  [CLAIM_CLASSES.PREFERENCE]: 2,
  [CLAIM_CLASSES.HABIT]: 1,
})

function claimClassOf(claim = {}) {
  const raw = String(claim.class ?? claim.claim_class ?? claim.type ?? "").toLowerCase().trim()
  if (raw === CLAIM_CLASSES.INTENT) return CLAIM_CLASSES.INTENT
  if (raw === CLAIM_CLASSES.PREFERENCE) return CLAIM_CLASSES.PREFERENCE
  if (raw === CLAIM_CLASSES.HABIT) return CLAIM_CLASSES.HABIT
  // Heuristic fallback: a claim carrying an expiry behaves like a short-term Intent.
  if (claim.expires_at || claim.valid_until || claim.task_duration) return CLAIM_CLASSES.INTENT
  return CLAIM_CLASSES.HABIT
}

function overlapKeyOf(claim = {}) {
  return String(claim.field_path ?? claim.key ?? claim.path ?? claim.claim_class ?? "").trim()
}

function claimPriority(claim) {
  return CLAIM_CLASS_PRIORITY[claimClassOf(claim)] ?? 0
}

function expiryOf(claim = {}) {
  const raw = claim.expires_at ?? claim.valid_until ?? null
  if (!raw) return null
  const ts = new Date(raw)
  return Number.isNaN(ts.getTime()) ? null : ts
}

function isActiveAt(claim, now) {
  const expiry = expiryOf(claim)
  if (!expiry) return true // no expiry => long-lived / always eligible
  return expiry.getTime() > now.getTime()
}

function claimValue(claim = {}) {
  return claim.value ?? claim.summary ?? null
}

function normalizedValue(claim = {}) {
  return normalize(claimValue(claim) ?? "")
}

function observedAt(claim = {}) {
  const ts = new Date(claim.observed_at ?? claim.updated_at ?? claim.created_at ?? 0).getTime()
  return Number.isNaN(ts) ? 0 : ts
}

// Deterministic ranking: priority desc, then later-expiring, then most recently
// observed, then by value for a stable tie-break.
function rankClaims(left, right) {
  const byPriority = claimPriority(right) - claimPriority(left)
  if (byPriority) return byPriority
  const leftExpiry = expiryOf(left)?.getTime() ?? Infinity
  const rightExpiry = expiryOf(right)?.getTime() ?? Infinity
  if (leftExpiry !== rightExpiry) return rightExpiry - leftExpiry
  const byObserved = observedAt(right) - observedAt(left)
  if (byObserved) return byObserved
  return normalizedValue(left).localeCompare(normalizedValue(right))
}

function describeResolution(key, winner, nodes, contradiction) {
  if (!winner) return `No active claim for "${key}".`
  const winnerClass = claimClassOf(winner)
  if (!contradiction) return `Single coherent ${winnerClass} value for "${key}".`
  const overridden = nodes.filter((node) => node.overridden)
  if (!overridden.length) return `${winnerClass} selected for "${key}".`
  const others = [...new Set(overridden.map((node) => node.claim_class))].join(", ")
  const until = expiryOf(winner)?.toISOString() ?? "task end"
  return `${winnerClass} overrides ${others} for "${key}" until ${until}; long-term claim(s) preserved.`
}

function buildResolutionTree(key, members, now) {
  // Only non-expired claims may win the slot; expired Intents fall away so the
  // long-term claim underneath reactivates on its own.
  const activeMembers = members.filter((claim) => isActiveAt(claim, now))
  const distinctValues = new Set(activeMembers.map(normalizedValue))
  const contradiction = distinctValues.size > 1

  const winner = [...activeMembers].sort(rankClaims)[0] ?? null
  const winnerExpiry = winner ? (expiryOf(winner)?.toISOString() ?? null) : null

  const nodes = members.map((claim) => {
    const expired = !isActiveAt(claim, now)
    const isWinner = winner != null && claim === winner
    const overridden = !expired && !isWinner && contradiction
    return {
      claim, // original object, never mutated
      claim_class: claimClassOf(claim),
      value: claimValue(claim),
      active: !expired && isWinner,
      expired,
      overridden,
      // The long-term claim is suppressed only until the winning Intent lapses.
      override_expires_at: overridden ? winnerExpiry : null,
      preserved: overridden, // value retained for transparent reactivation
    }
  })

  return {
    key,
    contradiction,
    active_claim: winner,
    active_class: winner ? claimClassOf(winner) : null,
    active_value: winner ? claimValue(winner) : null,
    override_expires_at: contradiction ? winnerExpiry : null,
    resolution: describeResolution(key, winner, nodes, contradiction),
    nodes,
  }
}

/**
 * Group overlapping claims by key and resolve contradictions into per-key
 * resolution trees. Pure and deterministic; input claims are never mutated.
 *
 * @param {Array<object>} claims - claims with at least an overlap key
 *   (`field_path` | `key` | `path`) and a `class` of intent/preference/habit.
 * @param {{ now?: string|number|Date }} [options] - evaluation instant; defaults
 *   to the current time. Pass an explicit value for deterministic resolution.
 * @returns {Array<object>} resolution trees, sorted by key.
 */
export function resolveContradictions(claims = [], options = {}) {
  const now = options.now != null ? new Date(options.now) : new Date()
  const list = (Array.isArray(claims) ? claims : []).filter((claim) => claim && typeof claim === "object")

  const groups = new Map()
  for (const claim of list) {
    const key = overlapKeyOf(claim)
    if (!key) continue
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(claim)
  }

  return [...groups.entries()]
    .map(([key, members]) => buildResolutionTree(key, members, now))
    .sort((left, right) => left.key.localeCompare(right.key))
}

/**
 * Flatten resolution trees down to the claims that are effective right now:
 * the winning claim per overlap key. Each returned claim is annotated (without
 * mutating the source) with the overlap key, the long-term claims it currently
 * overrides, and when that override lapses — so callers can feed a coherent,
 * non-contradictory context set into {@link matchContextFields}.
 *
 * @param {Array<object>} claims - see {@link resolveContradictions}.
 * @param {{ now?: string|number|Date }} [options]
 * @returns {Array<object>} effective claims, one per overlap key.
 */
export function resolveActiveClaims(claims = [], options = {}) {
  return resolveContradictions(claims, options)
    .filter((tree) => tree.active_claim != null)
    .map((tree) => ({
      ...tree.active_claim,
      overlap_key: tree.key,
      override_expires_at: tree.override_expires_at,
      overrides: tree.nodes
        .filter((node) => node.overridden)
        .map((node) => ({ claim_class: node.claim_class, value: node.value })),
    }))
}

export function matchContextFields(requestedContext = [], memoryRecords = [], options = {}) {
  const threshold = Number(options.threshold ?? 0.12)
  const requestedCategory = options.requestedCategory || null; // NEW

  return (Array.isArray(requestedContext) ? requestedContext : []).map((requestedItem) => {
    const requestText = requestToText(requestedItem)
    const requestTokens = tokens(requestText)
    const synonymFields = SYNONYM_FIELDS[normalize(requestText)] || SYNONYM_FIELDS[normalize(requestedItem?.description)] || []
    const candidates = (Array.isArray(memoryRecords) ? memoryRecords : [])
      // Pass requestedCategory downwards
      .map((memory) => scoreMemory(requestTokens, synonymFields, memory, requestedCategory))
      .filter((candidate) => candidate.score >= threshold)
      .sort((left, right) => right.score - left.score || String(left.memory.field_path || "").localeCompare(String(right.memory.field_path || "")))
    return {
      requested: requestedItem,
      request_text: requestText,
      candidates
    }
  })
}

function scoreMemory(requestTokens, synonymFields, memory = {}, requestedCategory = null) {
  const fieldPath = String(memory.field_path || memory.path || "")
  const searchable = [
    fieldPath,
    memory.category,
    memory.label,
    memory.title,
    memory.summary,
    memory.value,
    ...(memory.themes || [])
  ].join(" ")
  const candidateTokens = tokens(searchable)
  let overlap = 0
  for (const token of requestTokens) {
    if (candidateTokens.has(token)) {
      overlap += 1
    } else {
      let bestFuzzy = 0
      for (const candToken of candidateTokens) {
        const sim = jaroWinkler(token, candToken)
        if (sim > bestFuzzy) bestFuzzy = sim
      }
      if (bestFuzzy >= 0.85) {
        overlap += bestFuzzy
      }
    }
  }

  const lexical = requestTokens.size ? overlap / requestTokens.size : 0
  const fieldPathSimilarity = pathSimilarity(fieldPath, [...requestTokens].join("."))
  const synonymBoost = synonymFields.includes(fieldPath) ? 0.78 : 0
  
 
  // Allow schemas to define cross-domain relevance vectors
  let crossDomainRelevance = 0;
  let relevanceReasons = [];

  if (memory.relevance_vectors && requestedCategory) {
     if (memory.relevance_vectors[requestedCategory]) {
       crossDomainRelevance = memory.relevance_vectors[requestedCategory];
       relevanceReasons.push(`Dynamic relevance to ${requestedCategory}: ${crossDomainRelevance}`);
     }
  } else if (requestedCategory && requestedCategory !== memory.category) {
    // If no explicit vector is provided, create a soft baseline based on lexical cross-match
    if (lexical > 0.4) {
      crossDomainRelevance = lexical * 0.5; // Cap cross-domain raw match
      relevanceReasons.push(`Soft semantic relevance to ${requestedCategory}`);
    }
  }

  // Calculate final score using the highest available signal
  const score = round(Math.max(lexical, fieldPathSimilarity, synonymBoost, crossDomainRelevance))
  
  const reasons = []
  if (synonymBoost) reasons.push("example mapping")
  if (lexical) reasons.push("keyword overlap")
  if (fieldPathSimilarity) reasons.push("field path similarity")
  if (crossDomainRelevance > 0) reasons.push(...relevanceReasons)

  const isHighSensitivity = HIGH_SENSITIVITY_PREFIXES.some(prefix => 
    fieldPath.startsWith(prefix)
  );

  const sensitivity = isHighSensitivity ? "high" : "low";

  return {
    memory,
    score,
    reasons: reasons.length ? reasons : ["weak fallback match"],
    sensitivity,
    requires_approval: sensitivity === "high" 
  }
}

function requestToText(item) {
  if (typeof item === "string") return item
  return [item?.description, item?.field_hint, item?.category_hint, item?.name].filter(Boolean).join(" ")
}

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9.]+/g, " ").replace(/\s+/g, " ").trim()
}

function tokens(value) {
  const rawTokens = normalize(value).split(/[.\s_-]+/).filter((token) => token.length >= 3 && !STOP_WORDS.has(token))
  return new Set(rawTokens.map((t) => stem(t)))
}

function pathSimilarity(left = "", right = "") {
  const leftParts = String(left).toLowerCase().split(/[.\s_-]+/).filter(Boolean).map((p) => stem(p))
  const rightParts = String(right).toLowerCase().split(/[.\s_-]+/).filter(Boolean).map((p) => stem(p))
  if (!leftParts.length || !rightParts.length) return 0
  const rightSet = new Set(rightParts)
  let overlap = 0
  for (const part of leftParts) {
    if (rightSet.has(part)) {
      overlap += 1
    } else {
      // Fuzzy match path part
      let bestFuzzy = 0
      for (const rPart of rightParts) {
        const sim = jaroWinkler(part, rPart)
        if (sim > bestFuzzy) bestFuzzy = sim
      }
      if (bestFuzzy >= 0.85) {
        overlap += bestFuzzy
      }
    }
  }
  return overlap / Math.max(leftParts.length, rightParts.length)
}

function round(value) {
  return Number(Math.max(0, Math.min(1, value)).toFixed(3))
}

export function stem(word) {
  if (typeof word !== "string") return ""
  let w = word.toLowerCase().trim()
  if (w.length <= 3) return w
  if (w.endsWith("ies")) return w.slice(0, -3) + "y"
  if (w.endsWith("ing")) return w.slice(0, -3)
  if (w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is") && !w.endsWith("as")) {
    if (w.endsWith("es")) {
      if (w.endsWith("ses") || w.endsWith("xes") || w.endsWith("ches") || w.endsWith("shes")) {
        return w.slice(0, -2)
      }
      return w.slice(0, -1)
    }
    return w.slice(0, -1)
  }
  return w
}

export function jaroWinkler(s1, s2) {
  s1 = s1.toLowerCase().trim()
  s2 = s2.toLowerCase().trim()
  if (s1 === s2) return 1.0
  
  const len1 = s1.length
  const len2 = s2.length
  if (len1 === 0 || len2 === 0) return 0.0

  const matchWindow = Math.max(0, Math.floor(Math.max(len1, len2) / 2) - 1)
  const matches1 = new Array(len1).fill(false)
  const matches2 = new Array(len2).fill(false)

  let matches = 0
  for (let i = 0; i < len1; i++) {
    const start = Math.max(0, i - matchWindow)
    const end = Math.min(len2 - 1, i + matchWindow)
    for (let j = start; j <= end; j++) {
      if (!matches2[j] && s1[i] === s2[j]) {
        matches1[i] = true
        matches2[j] = true
        matches++
        break
      }
    }
  }

  if (matches === 0) return 0.0

  let transpositions = 0
  let k = 0
  for (let i = 0; i < len1; i++) {
    if (matches1[i]) {
      while (!matches2[k]) k++
      if (s1[i] !== s2[k]) transpositions++
      k++
    }
  }

  const jaro = (matches / len1 + matches / len2 + (matches - transpositions / 2) / matches) / 3

  const prefixLimit = 4
  let commonPrefix = 0
  for (let i = 0; i < Math.min(prefixLimit, len1, len2); i++) {
    if (s1[i] === s2[i]) {
      commonPrefix++
    } else {
      break
    }
  }

  return jaro + commonPrefix * 0.1 * (1 - jaro)
}