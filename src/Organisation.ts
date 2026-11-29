import {
    LiteralAs,
    LiteralFrom,
    Mapping,
    NamedNodeAs,
    NamedNodeFrom,
    RequiredAs,
    RequiredFrom,
    SetFrom,
    TermAs,
    TermFrom,
    TermWrapper
} from "@rdfjs/wrapper"
import { VOLUNTEERING } from "./Vocabulary.js"
import { Activity } from "./Activity.js"
import { CharityRegistration } from "./CharityRegistration.js"
import { Concept } from "./Concept.js"

export class Organisation extends TermWrapper {
    get name(): string {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.organisationName, LiteralAs.string)
    }

    set name(value: string) {
        RequiredAs.object(this, VOLUNTEERING.organisationName, value, LiteralFrom.string)
    }

    /** Description keyed by language tag. */
    get description(): Map<string, string> {
        return Mapping.languageDictionary(this, VOLUNTEERING.organisationDescription, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    get website(): URL {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.organisationWebsite, NamedNodeAs.url)
    }

    set website(value: URL) {
        RequiredAs.object(this, VOLUNTEERING.organisationWebsite, value, NamedNodeFrom.url)
    }

    get charityRegistration(): Set<CharityRegistration> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.organisationCharityRegistration, TermAs.instance(CharityRegistration), TermFrom.instance)
    }

    get image(): URL {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.organisationImage, NamedNodeAs.url)
    }

    set image(value: URL) {
        RequiredAs.object(this, VOLUNTEERING.organisationImage, value, NamedNodeFrom.url)
    }

    get activity(): Set<Activity> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.organisationActivity, TermAs.instance(Activity), TermFrom.instance)
    }

    get cause(): Set<Concept> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.organisationCause, TermAs.instance(Concept), TermFrom.instance)
    }
}
