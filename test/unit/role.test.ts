import { describe, it } from "node:test"
import assert from "node:assert"
import { VOLUNTEERING } from "@volunteeringdata/object"
import { load, objects, single } from "./util/fixture.js"

await describe("Role", async () => {
    await it("reads every property", () => {
        const role = single(load().volunteering.roles)

        assert.strictEqual(role.activity.title.get("en"), "Portobello beach clean")
        assert.strictEqual(role.title.get("en"), "Litter picker")
        assert.strictEqual(role.description.get("en"), "Collect and sort litter with the rest of the team.")
        assert.strictEqual(role.commitment.get("en"), "Three hours on a Saturday morning, once a month.")
        assert.strictEqual(role.allowsRemoteParticipation, false)
        assert.strictEqual(role.applyLink?.href, "https://example.org/apply")
        assert.strictEqual(role.minimumAge, 16)
        assert.strictEqual(role.maximumAge, undefined)
        assert.deepStrictEqual([...role.skill].map(c => c.prefLabel), ["Cooperative work"])
        assert.deepStrictEqual([...role.requirement].map(c => c.prefLabel), ["Sturdy footwear"])
        assert.strictEqual(role.reward.size, 0)
        assert.strictEqual(role.accessibility.size, 0)
    })

    await it("throws when the activity is missing", () => {
        const role = single(load(`<s> a <${VOLUNTEERING.Role}> .`).volunteering.roles)

        assert.throws(() => role.activity)
        assert.strictEqual(role.allowsRemoteParticipation, undefined)
        assert.strictEqual(role.applyLink, undefined)
    })

    await it("writes values in the form the ontology defines", () => {
        const { dataset, volunteering } = load(`<s> a <${VOLUNTEERING.Role}> .`)
        const role = single(volunteering.roles)

        role.commitment.set("en", "Weekly")
        role.applyLink = new URL("https://example.org/apply")
        role.minimumAge = 16

        assert.strictEqual((single(objects(dataset, VOLUNTEERING.roleCommitment)) as any).language, "en")
        assert.strictEqual(single(objects(dataset, VOLUNTEERING.roleApplyLink)).termType, "NamedNode")

        const age = single(objects(dataset, VOLUNTEERING.roleMinimumAge))
        assert.strictEqual(age.value, "16")
        assert.strictEqual((age as any).datatype.value, "http://www.w3.org/2001/XMLSchema#integer")

        role.minimumAge = undefined
        assert.strictEqual(objects(dataset, VOLUNTEERING.roleMinimumAge).length, 0)
    })
})
