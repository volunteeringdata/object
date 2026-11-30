import { describe, it } from "node:test"
import assert from "node:assert"
import { VOLUNTEERING } from "@volunteeringdata/object"
import { load, objects, single } from "./util/fixture.js"

await describe("Activity", async () => {
    await it("reads every property", () => {
        const activity = single(load().volunteering.activities)

        assert.strictEqual(activity.title.get("en"), "Portobello beach clean")
        assert.strictEqual(activity.description.get("en"), "Pick litter from the beach and record what you find.")
        assert.strictEqual(activity.requiresEmergencyParticipation, false)
        assert.strictEqual(activity.image, undefined)
        assert.deepStrictEqual(activity.publishStartDate, new Date("2026-12-01"))
        assert.deepStrictEqual(activity.publishEndDate, new Date("2027-03-31"))
        assert.strictEqual(activity.organisation.name, "Shore Trust")
        assert.deepStrictEqual([...activity.role].map(r => r.title.get("en")), ["Litter picker"])
        assert.strictEqual(activity.session.size, 1)
    })

    await it("throws when the organisation is missing", () => {
        const activity = single(load(`<s> a <${VOLUNTEERING.Activity}> .`).volunteering.activities)

        assert.throws(() => activity.organisation)
        assert.strictEqual(activity.publishStartDate, undefined)
        assert.strictEqual(activity.publishEndDate, undefined)
    })

    await it("writes publish dates as xsd:date without a time", () => {
        const { dataset, volunteering } = load(`<s> a <${VOLUNTEERING.Activity}> .`)
        const activity = single(volunteering.activities)

        activity.publishStartDate = new Date("2026-12-01")
        activity.publishEndDate = new Date("2027-03-31")

        for (const [predicate, lexical] of [
            [VOLUNTEERING.activityPublishStartDate, "2026-12-01"],
            [VOLUNTEERING.activityPublishEndDate, "2027-03-31"],
        ] as const) {
            const date = single(objects(dataset, predicate))
            assert.strictEqual(date.value, lexical)
            assert.strictEqual((date as any).datatype.value, "http://www.w3.org/2001/XMLSchema#date")
        }

        assert.deepStrictEqual(activity.publishStartDate, new Date("2026-12-01"))

        activity.publishStartDate = undefined
        activity.publishEndDate = undefined
        assert.strictEqual(objects(dataset, VOLUNTEERING.activityPublishStartDate).length, 0)
        assert.strictEqual(objects(dataset, VOLUNTEERING.activityPublishEndDate).length, 0)
    })
})
