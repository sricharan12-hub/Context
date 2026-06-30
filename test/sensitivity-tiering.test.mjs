import test from "node:test"
import assert from "node:assert/strict"
import {
  SENSITIVITY_TIERS,
  classifyFieldSensitivity,
  applySensitivityBoundaries,
  shapeContextProposal,
} from "../src/engine.mjs"

test("classifyFieldSensitivity flags raw coordinates and financial quantities by default", () => {
  assert.equal(classifyFieldSensitivity("latitude", 48.8566).tier, SENSITIVITY_TIERS.RESTRICTED)
  assert.equal(classifyFieldSensitivity("home_lng", "2.3522").tier, SENSITIVITY_TIERS.RESTRICTED)
  assert.equal(classifyFieldSensitivity("salary", 90000).tier, SENSITIVITY_TIERS.RESTRICTED)
  assert.equal(classifyFieldSensitivity("account_balance", "$12,500.00").tier, SENSITIVITY_TIERS.RESTRICTED)
})

test("boundary rules only fire on raw quantities, not descriptive values", () => {
  assert.equal(classifyFieldSensitivity("balance", "healthy").tier, SENSITIVITY_TIERS.PUBLIC)
  assert.equal(classifyFieldSensitivity("location", "Paris").tier, SENSITIVITY_TIERS.PUBLIC)
  assert.equal(classifyFieldSensitivity("genre", "Brazilian phonk").tier, SENSITIVITY_TIERS.PUBLIC)
})

test("schema designation restricts arbitrary fields regardless of value shape", () => {
  const schema = { restricted_fields: ["device_id"] }
  assert.equal(classifyFieldSensitivity("device_id", "abc-123", schema).tier, SENSITIVITY_TIERS.RESTRICTED)
  assert.equal(classifyFieldSensitivity("device_id", "abc-123", schema).reason, "schema_restricted")
})

test("schema can lower a boundary-flagged field back to public", () => {
  const schema = { fields: { latitude: { sensitivity: "public" } } }
  const result = classifyFieldSensitivity("latitude", 48.8566, schema)
  assert.equal(result.tier, SENSITIVITY_TIERS.PUBLIC)
})

test("applySensitivityBoundaries drops restricted fields and reports them, leaving input intact", () => {
  const payload = {
    city: "Paris",
    latitude: 48.8566,
    longitude: 2.3522,
    salary: 90000,
    nested: { gps: 12.34, note: "ok" },
  }
  const { value, dropped } = applySensitivityBoundaries(payload)

  assert.deepEqual(value, { city: "Paris", nested: { note: "ok" } })
  const droppedFields = dropped.map((d) => d.field).sort()
  assert.deepEqual(droppedFields, ["gps", "latitude", "longitude", "salary"])
  assert.ok(dropped.find((d) => d.field === "gps").path === "nested.gps")
  // input not mutated
  assert.equal(payload.latitude, 48.8566)
  assert.equal(payload.nested.gps, 12.34)
})

test("applySensitivityBoundaries walks arrays of objects", () => {
  const { value, dropped } = applySensitivityBoundaries({
    pings: [{ lat: 1.1, label: "a" }, { lat: 2.2, label: "b" }],
  })
  assert.deepEqual(value, { pings: [{ label: "a" }, { label: "b" }] })
  assert.equal(dropped.length, 2)
})

test("raw signal ingestion drops restricted coordinates/financial automatically", () => {
  const proposal = shapeContextProposal({
    raw_signal: {
      category: "travel",
      event_type: "trip_logged",
      payload: { destination: "Paris", home_latitude: 48.85, salary: 120000 },
    },
  })

  assert.equal(proposal.context.evidence.destination, "Paris")
  assert.equal(Object.hasOwn(proposal.context.evidence, "home_latitude"), false)
  assert.equal(Object.hasOwn(proposal.context.evidence, "salary"), false)
  assert.ok(Array.isArray(proposal.dropped_fields))
  assert.deepEqual(proposal.dropped_fields.map((d) => d.field).sort(), ["home_latitude", "salary"])
  assert.ok(proposal.guardrails.some((g) => g.includes("Restricted raw fields")))
})

test("schema passed via options restricts extra fields during ingestion", () => {
  const proposal = shapeContextProposal(
    {
      raw_signal: {
        category: "music",
        event_type: "playlist_replay",
        payload: { genre: "phonk", device_serial: "SN-99" },
      },
    },
    { schema: { restricted_fields: ["device_serial"] } }
  )

  assert.equal(proposal.context.evidence.genre, "phonk")
  assert.equal(Object.hasOwn(proposal.context.evidence, "device_serial"), false)
  assert.deepEqual(proposal.dropped_fields.map((d) => d.field), ["device_serial"])
})

test("clean raw signals carry no dropped_fields and keep the base guardrails", () => {
  const proposal = shapeContextProposal({
    raw_signal: {
      category: "music",
      event_type: "playlist_replay",
      payload: { genre: "Brazilian phonk", password: "should not survive" },
    },
  })

  assert.equal(proposal.context.evidence.genre, "Brazilian phonk")
  assert.equal(Object.hasOwn(proposal.context.evidence, "password"), false)
  assert.equal(Object.hasOwn(proposal, "dropped_fields"), false)
  assert.ok(proposal.guardrails.includes("Activity is not identity."))
  assert.ok(!proposal.guardrails.some((g) => g.includes("Restricted raw fields")))
})
