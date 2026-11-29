import { describe, it } from "node:test"
import assert from "node:assert"
import { VOLUNTEERING } from "@volunteeringdata/object"
import { load } from "./util/fixture.js"

const values = (items: Iterable<{ value: string }>) => [...items].map(i => i.value).sort()

await describe("VolunteeringDataset", async () => {
    await it("lists the instances of every class", () => {
        const { volunteering } = load()

        assert.deepStrictEqual(values(volunteering.organisations), ["https://example.org/organisation/shore-trust"])
        assert.deepStrictEqual(values(volunteering.charityRegistrations), ["https://example.org/organisation/shore-trust/registration"])
        assert.deepStrictEqual(values(volunteering.activities), ["https://example.org/activity/beach-clean"])
        assert.deepStrictEqual(values(volunteering.roles), ["https://example.org/activity/beach-clean/litter-picker"])
        assert.deepStrictEqual(values(volunteering.sessions), ["https://example.org/activity/beach-clean/saturday"])
        assert.deepStrictEqual(values(volunteering.locations), ["https://example.org/location/portobello-beach"])
        assert.deepStrictEqual(values(volunteering.times), ["https://ns.volunteeringdata.io/SaturdayMorning"])
        assert.deepStrictEqual(values(volunteering.concepts), [
            "https://ns.volunteeringdata.io/CooperativeWork",
            "https://ns.volunteeringdata.io/Environment",
            "https://ns.volunteeringdata.io/SturdyFootwear",
        ])
    })

    await it("lists times typed Time or WeekdayTimePeriod once each", () => {
        const { volunteering } = load(`
            <a> a <${VOLUNTEERING.Time}> .
            <b> a <${VOLUNTEERING.WeekdayTimePeriod}> .
            <c> a <${VOLUNTEERING.Time}>, <${VOLUNTEERING.WeekdayTimePeriod}> .
        `)

        assert.strictEqual([...volunteering.times].length, 3)
    })
})

await describe("Concept", async () => {
    await it("reads every property", () => {
        const concepts = new Map([...load().volunteering.concepts].map(c => [c.prefLabel, c]))

        assert.strictEqual(concepts.get("Cooperative work")?.definition, "Working well with others.")
        assert.strictEqual(concepts.get("Environment")?.definition, undefined)
        assert.deepStrictEqual([...concepts.get("Environment")!.altLabel].sort(), ["Climate", "Nature"])
    })
})
