import type { DataFactory, Term } from "@rdfjs/types"
import {
    LiteralAs,
    LiteralFrom,
    Mapping,
    NamedNodeAs,
    NamedNodeFrom,
    OptionalAs,
    OptionalFrom,
    RequiredAs,
    RequiredFrom,
    SetFrom,
    TermAs,
    TermFrom,
    TermWrapper
} from "@rdfjs/wrapper"
import { VOLUNTEERING, XSD } from "./Vocabulary.js"
import { Organisation } from "./Organisation.js"
import { Role } from "./Role.js"
import { Session } from "./Session.js"

export class Activity extends TermWrapper {
    /** Title keyed by language tag. */
    get title(): Map<string, string> {
        return Mapping.languageDictionary(this, VOLUNTEERING.activityTitle, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    /** Description keyed by language tag. */
    get description(): Map<string, string> {
        return Mapping.languageDictionary(this, VOLUNTEERING.activityDescription, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    get requiresEmergencyParticipation(): boolean | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.activityRequiresEmergencyParticipation, LiteralAs.boolean)
    }

    set requiresEmergencyParticipation(value: boolean | undefined) {
        OptionalAs.object(this, VOLUNTEERING.activityRequiresEmergencyParticipation, value, LiteralFrom.boolean)
    }

    get image(): URL | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.activityImage, NamedNodeAs.url)
    }

    set image(value: URL | undefined) {
        OptionalAs.object(this, VOLUNTEERING.activityImage, value, NamedNodeFrom.url)
    }

    get publishStartDate(): Date | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.activityPublishStartDate, LiteralAs.date)
    }

    set publishStartDate(value: Date | undefined) {
        OptionalAs.object(this, VOLUNTEERING.activityPublishStartDate, value, xsdDate)
    }

    get publishEndDate(): Date | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.activityPublishEndDate, LiteralAs.date)
    }

    set publishEndDate(value: Date | undefined) {
        OptionalAs.object(this, VOLUNTEERING.activityPublishEndDate, value, xsdDate)
    }

    get organisation(): Organisation {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.activityOrganisation, TermAs.instance(Organisation))
    }

    set organisation(value: Organisation) {
        RequiredAs.object(this, VOLUNTEERING.activityOrganisation, value, TermFrom.instance)
    }

    get role(): Set<Role> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.activityRole, TermAs.instance(Role), TermFrom.instance)
    }

    get session(): Set<Session> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.activitySession, TermAs.instance(Session), TermFrom.instance)
    }
}

// LiteralFrom.date writes a full timestamp, which is not a valid xsd:date lexical form.
function xsdDate(value: Date, factory: DataFactory): Term {
    return factory.literal(value.toISOString().slice(0, 10), factory.namedNode(XSD.date))
}
