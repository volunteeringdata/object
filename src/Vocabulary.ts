const v = "https://ns.volunteeringdata.io/"
export const VOLUNTEERING = {
    Organisation: `${v}Organisation`,
    organisationName: `${v}organisationName`,
    organisationDescription: `${v}organisationDescription`,
    organisationWebsite: `${v}organisationWebsite`,
    organisationCharityRegistration: `${v}organisationCharityRegistration`,
    organisationImage: `${v}organisationImage`,
    organisationActivity: `${v}organisationActivity`,
    organisationCause: `${v}organisationCause`,

    CharityRegistration: `${v}CharityRegistration`,
    charityRegistrationOrganisation: `${v}charityRegistrationOrganisation`,
    charityRegistrationRegistrar: `${v}charityRegistrationRegistrar`,
    charityRegistrationRegistrationNumber: `${v}charityRegistrationRegistrationNumber`,

    Activity: `${v}Activity`,
    activityTitle: `${v}activityTitle`,
    activityDescription: `${v}activityDescription`,
    activityRequiresEmergencyParticipation: `${v}activityRequiresEmergencyParticipation`,
    activityImage: `${v}activityImage`,
    activityPublishStartDate: `${v}activityPublishStartDate`,
    activityPublishEndDate: `${v}activityPublishEndDate`,
    activityOrganisation: `${v}activityOrganisation`,
    activityRole: `${v}activityRole`,
    activitySession: `${v}activitySession`,

    Session: `${v}Session`,
    sessionActivity: `${v}sessionActivity`,
    sessionLocation: `${v}sessionLocation`,
    sessionTime: `${v}sessionTime`,

    Time: `${v}Time`,
    WeekdayTimePeriod: `${v}WeekdayTimePeriod`,
    timeBeginning: `${v}timeBeginning`,
    timeEnd: `${v}timeEnd`,
    timeSession: `${v}timeSession`,

    Role: `${v}Role`,
    roleActivity: `${v}roleActivity`,
    roleTitle: `${v}roleTitle`,
    roleDescription: `${v}roleDescription`,
    roleAllowsRemoteParticipation: `${v}roleAllowsRemoteParticipation`,
    roleApplyLink: `${v}roleApplyLink`,
    roleMinimumAge: `${v}roleMinimumAge`,
    roleMaximumAge: `${v}roleMaximumAge`,
    roleCommitment: `${v}roleCommitment`,
    roleAccessibility: `${v}roleAccessibility`,
    roleRequirement: `${v}roleRequirement`,
    roleReward: `${v}roleReward`,
    roleSkill: `${v}roleSkill`,

    Location: `${v}Location`,
    locationSession: `${v}locationSession`,
    locationName: `${v}locationName`,
    locationAddress: `${v}locationAddress`,
    locationLatitude: `${v}locationLatitude`,
    locationLongitude: `${v}locationLongitude`,
    locationGeometry: `${v}locationGeometry`,
} as const

const t = "http://www.w3.org/2006/time#"
export const TIME = {
    hasBeginning: `${t}hasBeginning`,
    hasEnd: `${t}hasEnd`,
    dayOfWeek: `${t}dayOfWeek`,
    hour: `${t}hour`,
    minute: `${t}minute`,
    second: `${t}second`,
    inDateTime: `${t}inDateTime`,
} as const

const x = "http://www.w3.org/2001/XMLSchema#"
export const XSD = {
    date: `${x}date`,
} as const

const r = "http://www.w3.org/2000/01/rdf-schema#"
export const RDFS = {
    label: `${r}label`,
} as const

const s = "http://www.w3.org/2004/02/skos/core#"
export const SKOS = {
    Concept: `${s}Concept`,
    altLabel: `${s}altLabel`,
    prefLabel: `${s}prefLabel`,
    definition: `${s}definition`,
} as const
