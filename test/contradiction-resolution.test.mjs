import test from "node:test"
import assert from "node:assert/strict"
import {
  CLAIM_CLASSES,
  resolveContradictions,
  resolveActiveClaims,
} from "../src/context-matcher.mjs"

const NOW = "2026-06-30T12:00:00.000Z"
const SOON = "2026-07-03T12:00:00.000Z" // intent still active at NOW
const PAST = "2026-06-29T12:00:00.000Z" // intent expired at NOW

test("intent overrides a contradicting habit for the task duration without overwriting it", () => {
  const trees = resolveContradictions([
    { field_path: "travel.destination", class: CLAIM_CLASSES.HABIT, value: "Tokyo" },
    { field_path: "travel.destination", class: CLAIM_CLASSES.INTENT, value: "Paris", expires_at: SOON },
  ], { now: NOW })

  assert.equal(trees.length, 1)
  const tree = trees[0]
  assert.equal(tree.contradiction, true)
  assert.equal(tree.active_class, CLAIM_CLASSES.INTENT)
  assert.equal(tree.active_value, "Paris")
  assert.equal(tree.override_expires_at, new Date(SOON).toISOString())

  const habitNode = tree.nodes.find((node) => node.claim_class === CLAIM_CLASSES.HABIT)
  assert.equal(habitNode.overridden, true)
  assert.equal(habitNode.active, false)
  // The habit value must be preserved (never overwritten).
  assert.equal(habitNode.value, "Tokyo")
  assert.equal(habitNode.preserved, true)
  assert.equal(habitNode.override_expires_at, new Date(SOON).toISOString())
})

test("input claim objects are never mutated", () => {
  const habit = { field_path: "travel.destination", class: CLAIM_CLASSES.HABIT, value: "Tokyo" }
  const intent = { field_path: "travel.destination", class: CLAIM_CLASSES.INTENT, value: "Paris", expires_at: SOON }
  resolveContradictions([habit, intent], { now: NOW })

  assert.deepEqual(habit, { field_path: "travel.destination", class: CLAIM_CLASSES.HABIT, value: "Tokyo" })
  assert.deepEqual(intent, { field_path: "travel.destination", class: CLAIM_CLASSES.INTENT, value: "Paris", expires_at: SOON })
})

test("habit transparently reactivates once the intent expires", () => {
  const trees = resolveContradictions([
    { field_path: "travel.destination", class: CLAIM_CLASSES.HABIT, value: "Tokyo" },
    { field_path: "travel.destination", class: CLAIM_CLASSES.INTENT, value: "Paris", expires_at: PAST },
  ], { now: NOW })

  const tree = trees[0]
  // Only one active value remains, so there is no live contradiction.
  assert.equal(tree.contradiction, false)
  assert.equal(tree.active_class, CLAIM_CLASSES.HABIT)
  assert.equal(tree.active_value, "Tokyo")

  const intentNode = tree.nodes.find((node) => node.claim_class === CLAIM_CLASSES.INTENT)
  assert.equal(intentNode.expired, true)
  assert.equal(intentNode.active, false)
})

test("agreeing claims on the same key are not flagged as contradictions", () => {
  const trees = resolveContradictions([
    { field_path: "diet.preference", class: CLAIM_CLASSES.HABIT, value: "vegetarian" },
    { field_path: "diet.preference", class: CLAIM_CLASSES.PREFERENCE, value: "Vegetarian" },
  ], { now: NOW })

  const tree = trees[0]
  assert.equal(tree.contradiction, false)
  // Preference outranks habit when both are coherent and active.
  assert.equal(tree.active_class, CLAIM_CLASSES.PREFERENCE)
  assert.ok(tree.nodes.every((node) => node.overridden === false))
})

test("preference outranks a contradicting habit when no intent is present", () => {
  const trees = resolveContradictions([
    { field_path: "fitness.goal", class: CLAIM_CLASSES.HABIT, value: "endurance" },
    { field_path: "fitness.goal", class: CLAIM_CLASSES.PREFERENCE, value: "strength" },
  ], { now: NOW })

  const tree = trees[0]
  assert.equal(tree.contradiction, true)
  assert.equal(tree.active_class, CLAIM_CLASSES.PREFERENCE)
  assert.equal(tree.active_value, "strength")
})

test("claims with an expiry but no explicit class are treated as intents", () => {
  const trees = resolveContradictions([
    { key: "travel.destination", value: "Tokyo" }, // no class, no expiry => habit
    { key: "travel.destination", value: "Paris", expires_at: SOON }, // expiry => intent
  ], { now: NOW })

  const tree = trees[0]
  assert.equal(tree.active_class, CLAIM_CLASSES.INTENT)
  assert.equal(tree.active_value, "Paris")
})

test("independent overlap keys are resolved separately and sorted by key", () => {
  const trees = resolveContradictions([
    { field_path: "travel.destination", class: CLAIM_CLASSES.INTENT, value: "Paris", expires_at: SOON },
    { field_path: "travel.destination", class: CLAIM_CLASSES.HABIT, value: "Tokyo" },
    { field_path: "diet.preference", class: CLAIM_CLASSES.HABIT, value: "vegetarian" },
  ], { now: NOW })

  assert.deepEqual(trees.map((tree) => tree.key), ["diet.preference", "travel.destination"])
  assert.equal(trees[0].contradiction, false)
  assert.equal(trees[1].contradiction, true)
})

test("resolveActiveClaims yields one effective claim per key with override metadata", () => {
  const active = resolveActiveClaims([
    { field_path: "travel.destination", class: CLAIM_CLASSES.HABIT, value: "Tokyo" },
    { field_path: "travel.destination", class: CLAIM_CLASSES.INTENT, value: "Paris", expires_at: SOON },
    { field_path: "diet.preference", class: CLAIM_CLASSES.HABIT, value: "vegetarian" },
  ], { now: NOW })

  assert.equal(active.length, 2)
  const travel = active.find((claim) => claim.overlap_key === "travel.destination")
  assert.equal(travel.value, "Paris")
  assert.equal(travel.class, CLAIM_CLASSES.INTENT)
  assert.deepEqual(travel.overrides, [{ claim_class: CLAIM_CLASSES.HABIT, value: "Tokyo" }])

  const diet = active.find((claim) => claim.overlap_key === "diet.preference")
  assert.deepEqual(diet.overrides, [])
})

test("empty or malformed input resolves to an empty set", () => {
  assert.deepEqual(resolveContradictions([], { now: NOW }), [])
  assert.deepEqual(resolveContradictions(null, { now: NOW }), [])
  assert.deepEqual(resolveContradictions([null, 5, "x", {}], { now: NOW }), [])
})
