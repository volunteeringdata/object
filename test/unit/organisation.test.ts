import { describe, it } from "node:test"
import assert from "node:assert"
import { DataFactory } from "n3"
import { TermWrapper } from "@rdfjs/wrapper"
import { VOLUNTEERING } from "@volunteeringdata/object"
import { load, objects, single } from "./util/fixture.js"

await describe("Organisation", async () => {
    await it("reads every property", () => {
        const organisation = single(load().volunteering.organisations)

        assert.strictEqual(organisation.name, "Shore Trust")
        assert.strictEqual(organisation.description.get("en"), "A charity that looks after the beaches of the Firth of Forth.")
        assert.strictEqual(organisation.website?.href, "https://example.org/")
        assert.strictEqual(organisation.image, undefined)
        assert.deepStrictEqual([...organisation.cause].map(c => c.prefLabel), ["Environment"])
        assert.deepStrictEqual([...organisation.activity].map(a => a.title.get("en")), ["Portobello beach clean"])
        assert.deepStrictEqual([...organisation.charityRegistration].map(r => r.registrationNumber), ["SC000000"])
    })

    await it("throws when the name is missing", () => {
        const organisation = single(load(`<s> a <${VOLUNTEERING.Organisation}> .`).volunteering.organisations)

        assert.throws(() => organisation.name)
    })

    await it("writes website and image as named nodes", () => {
        const { dataset, volunteering } = load(`<s> a <${VOLUNTEERING.Organisation}> .`)
        const organisation = single(volunteering.organisations)

        organisation.website = new URL("https://example.org/")
        organisation.image = new URL("https://example.org/logo.png")

        assert.strictEqual(single(objects(dataset, VOLUNTEERING.organisationWebsite)).termType, "NamedNode")
        assert.strictEqual(single(objects(dataset, VOLUNTEERING.organisationImage)).value, "https://example.org/logo.png")

        organisation.image = undefined
        assert.strictEqual(objects(dataset, VOLUNTEERING.organisationImage).length, 0)
    })

    await it("writes the description with a language tag", () => {
        const { dataset, volunteering } = load(`<s> a <${VOLUNTEERING.Organisation}> .`)

        single(volunteering.organisations).description.set("fr", "Une association")

        const description = single(objects(dataset, VOLUNTEERING.organisationDescription))
        assert.strictEqual(description.value, "Une association")
        assert.strictEqual((description as any).language, "fr")
    })
})

await describe("CharityRegistration", async () => {
    await it("reads every property", () => {
        const registration = single(load().volunteering.charityRegistrations)

        assert.strictEqual(registration.registrationNumber, "SC000000")
        assert.strictEqual(registration.registrar?.value, "https://www.oscr.org.uk/")
        assert.strictEqual(registration.organisation?.name, "Shore Trust")
    })

    await it("returns undefined for missing properties", () => {
        const registration = single(load(`<s> a <${VOLUNTEERING.CharityRegistration}> .`).volunteering.charityRegistrations)

        assert.strictEqual(registration.registrationNumber, undefined)
        assert.strictEqual(registration.registrar, undefined)
        assert.strictEqual(registration.organisation, undefined)
    })

    await it("writes the registrar as a node", () => {
        const { dataset, volunteering } = load(`<s> a <${VOLUNTEERING.CharityRegistration}> .`)
        const registration = single(volunteering.charityRegistrations)

        registration.registrar = new TermWrapper("https://www.oscr.org.uk/", dataset, DataFactory)
        registration.registrationNumber = "SC000000"

        assert.strictEqual(single(objects(dataset, VOLUNTEERING.charityRegistrationRegistrar)).termType, "NamedNode")
        assert.strictEqual(single(objects(dataset, VOLUNTEERING.charityRegistrationRegistrationNumber)).value, "SC000000")
    })
})
