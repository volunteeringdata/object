import { describe, it } from "node:test"
import assert from "node:assert"
import { VOLUNTEERING } from "@volunteeringdata/object"
import { load, single } from "./util/fixture.js"

await describe("Session", async () => {
    await it("reads every property", () => {
        const session = single(load().volunteering.sessions)

        assert.strictEqual(session.activity.title.get("en"), "Portobello beach clean")
        assert.deepStrictEqual([...session.location].map(l => l.name), ["Portobello beach"])
        assert.deepStrictEqual([...session.time].map(t => t.label.get("en")), ["Saturday morning"])
    })

    await it("throws when the activity is missing", () => {
        const session = single(load(`<s> a <${VOLUNTEERING.Session}> .`).volunteering.sessions)

        assert.throws(() => session.activity)
    })
})

await describe("Location", async () => {
    await it("reads every property", () => {
        const location = single(load().volunteering.locations)

        assert.strictEqual(location.name, "Portobello beach")
        assert.strictEqual(location.address, "Portobello Promenade, Edinburgh EH15 2DX")
        assert.strictEqual(location.latitude, 55.9536)
        assert.strictEqual(location.longitude, -3.1065)
        assert.strictEqual(location.geometry, undefined)
        assert.deepStrictEqual([...location.session].map(s => s.value), ["https://example.org/activity/beach-clean/saturday"])
    })

    await it("requires only the coordinates", () => {
        const location = single(load(`<s> a <${VOLUNTEERING.Location}> .`).volunteering.locations)

        assert.strictEqual(location.name, undefined)
        assert.strictEqual(location.address, undefined)
        assert.throws(() => location.latitude)
        assert.throws(() => location.longitude)
    })
})

await describe("Time", async () => {
    await it("reads the label and the beginning and end instants", () => {
        const time = single(load().volunteering.times)

        assert.strictEqual(time.label.get("en"), "Saturday morning")
        assert.strictEqual(time.label.get("fr"), "Samedi matin")
        assert.deepStrictEqual([...time.session].map(s => s.value), ["https://example.org/activity/beach-clean/saturday"])

        const beginning = time.beginning?.inDateTime
        assert.strictEqual(beginning?.dayOfWeek?.value, "http://www.w3.org/2006/time#Saturday")
        assert.strictEqual(beginning?.hour, 6)
        assert.strictEqual(beginning?.minute, 0)
        assert.strictEqual(beginning?.second, 0)
        assert.strictEqual(time.end?.inDateTime?.hour, 12)
    })

    await it("returns undefined for missing properties", () => {
        const time = single(load(`<s> a <${VOLUNTEERING.Time}> .`).volunteering.times)

        assert.strictEqual(time.beginning, undefined)
        assert.strictEqual(time.end, undefined)
        assert.strictEqual(time.label.size, 0)
    })
})
