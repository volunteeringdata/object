import type { DatasetCore, Term } from "@rdfjs/types"
import { DataFactory } from "n3"
import { VolunteeringDataset } from "@volunteeringdata/object"
import { datasetFromRdf } from "./datasetFromRdf.js"

// Adapted from the beach-clean example and the SaturdayMorning time period
// in https://github.com/volunteeringdata/ontology
export const beachClean = `
PREFIX : <https://ns.volunteeringdata.io/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX time: <http://www.w3.org/2006/time#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

<https://example.org/organisation/shore-trust>
    a :Organisation ;
    :organisationName "Shore Trust" ;
    :organisationDescription "A charity that looks after the beaches of the Firth of Forth."@en ;
    :organisationWebsite <https://example.org/> ;
    :organisationCause :Environment ;
    :organisationCharityRegistration <https://example.org/organisation/shore-trust/registration> ;
    :organisationActivity <https://example.org/activity/beach-clean> ;
.

<https://example.org/organisation/shore-trust/registration>
    a :CharityRegistration ;
    :charityRegistrationRegistrar <https://www.oscr.org.uk/> ;
    :charityRegistrationRegistrationNumber "SC000000" ;
    :charityRegistrationOrganisation <https://example.org/organisation/shore-trust> ;
.

<https://example.org/activity/beach-clean>
    a :Activity ;
    :activityTitle "Portobello beach clean"@en ;
    :activityDescription "Pick litter from the beach and record what you find."@en ;
    :activityRequiresEmergencyParticipation false ;
    :activityPublishStartDate "2026-12-01"^^xsd:date ;
    :activityPublishEndDate "2027-03-31"^^xsd:date ;
    :activityOrganisation <https://example.org/organisation/shore-trust> ;
    :activityRole <https://example.org/activity/beach-clean/litter-picker> ;
    :activitySession <https://example.org/activity/beach-clean/saturday> ;
.

<https://example.org/activity/beach-clean/litter-picker>
    a :Role ;
    :roleTitle "Litter picker"@en ;
    :roleDescription "Collect and sort litter with the rest of the team."@en ;
    :roleCommitment "Three hours on a Saturday morning, once a month."@en ;
    :roleAllowsRemoteParticipation false ;
    :roleMinimumAge 16 ;
    :roleSkill :CooperativeWork ;
    :roleRequirement :SturdyFootwear ;
    :roleApplyLink <https://example.org/apply> ;
    :roleActivity <https://example.org/activity/beach-clean> ;
.

<https://example.org/activity/beach-clean/saturday>
    a :Session ;
    :sessionActivity <https://example.org/activity/beach-clean> ;
    :sessionLocation <https://example.org/location/portobello-beach> ;
    :sessionTime :SaturdayMorning ;
.

<https://example.org/location/portobello-beach>
    a :Location ;
    :locationName "Portobello beach" ;
    :locationAddress "Portobello Promenade, Edinburgh EH15 2DX" ;
    :locationLatitude 5.59536E1 ;
    :locationLongitude -3.1065E0 ;
    :locationSession <https://example.org/activity/beach-clean/saturday> ;
.

:SaturdayMorning
    a :WeekdayTimePeriod ;
    rdfs:label "Saturday morning"@en, "Samedi matin"@fr ;
    :timeBeginning [
        a time:Instant ;
        time:inDateTime [
            a time:GeneralDateTimeDescription ;
            time:dayOfWeek time:Saturday ;
            time:hour "6"^^xsd:nonNegativeInteger ;
            time:minute "0"^^xsd:nonNegativeInteger ;
            time:second "0"^^xsd:nonNegativeInteger ;
        ] ;
    ] ;
    :timeEnd [
        a time:Instant ;
        time:inDateTime [
            a time:GeneralDateTimeDescription ;
            time:dayOfWeek time:Saturday ;
            time:hour "12"^^xsd:nonNegativeInteger ;
            time:minute "0"^^xsd:nonNegativeInteger ;
            time:second "0"^^xsd:nonNegativeInteger ;
        ] ;
    ] ;
    :timeSession <https://example.org/activity/beach-clean/saturday> ;
.

:Environment a skos:Concept ; skos:prefLabel "Environment" ; skos:altLabel "Nature", "Climate" .
:CooperativeWork a skos:Concept ; skos:prefLabel "Cooperative work" ; skos:definition "Working well with others." .
:SturdyFootwear a skos:Concept ; skos:prefLabel "Sturdy footwear" .
`

export function load(rdf: string = beachClean) {
    const dataset = datasetFromRdf(rdf)
    return { dataset, volunteering: new VolunteeringDataset(dataset, DataFactory) }
}

/** The only element of an iterable, failing if there is not exactly one. */
export function single<T>(items: Iterable<T>): T {
    const all = [...items]
    if (all.length !== 1) {
        throw new Error(`Expected exactly one item but found ${all.length}`)
    }
    return all[0]!
}

/** The objects of every statement with the given predicate. */
export function objects(dataset: DatasetCore, predicate: string): Term[] {
    return [...dataset.match(null, DataFactory.namedNode(predicate))].map(q => q.object)
}
