import { LiteralAs, LiteralFrom, Mapping, RequiredFrom, SetFrom, TermAs, TermFrom, TermWrapper } from "@rdfjs/wrapper"
import { Instant } from "./Time/Instant.js"
import { RDFS, VOLUNTEERING } from "./Vocabulary.js"
import { Session } from "./Session.js"

export class Time extends TermWrapper {
    /** Label keyed by language tag. */
    get label(): Map<string, string> {
        return Mapping.languageDictionary(this, RDFS.label, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    get beginning(): Instant {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.timeBeginning, TermAs.instance(Instant))
    }

    get end(): Instant {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.timeEnd, TermAs.instance(Instant))
    }

    get session(): Set<Session> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.timeSession, TermAs.instance(Session), TermFrom.instance)
    }
}
