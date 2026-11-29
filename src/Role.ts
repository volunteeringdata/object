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
import { VOLUNTEERING } from "./Vocabulary.js"
import { Activity } from "./Activity.js"
import { Concept } from "./Concept.js"

export class Role extends TermWrapper {
    get activity(): Activity {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.roleActivity, TermAs.instance(Activity))
    }

    set activity(value: Activity) {
        RequiredAs.object(this, VOLUNTEERING.roleActivity, value, TermFrom.instance)
    }

    /** Title keyed by language tag. */
    get title(): Map<string, string> {
        return Mapping.languageDictionary(this, VOLUNTEERING.roleTitle, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    /** Description keyed by language tag. */
    get description(): Map<string, string> {
        return Mapping.languageDictionary(this, VOLUNTEERING.roleDescription, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    /** Expected time commitment keyed by language tag. */
    get commitment(): Map<string, string> {
        return Mapping.languageDictionary(this, VOLUNTEERING.roleCommitment, LiteralAs.langTuple, LiteralFrom.langTuple)
    }

    get allowsRemoteParticipation(): boolean | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.roleAllowsRemoteParticipation, LiteralAs.boolean)
    }

    set allowsRemoteParticipation(value: boolean | undefined) {
        OptionalAs.object(this, VOLUNTEERING.roleAllowsRemoteParticipation, value, LiteralFrom.boolean)
    }

    get applyLink(): URL | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.roleApplyLink, NamedNodeAs.url)
    }

    set applyLink(value: URL | undefined) {
        OptionalAs.object(this, VOLUNTEERING.roleApplyLink, value, NamedNodeFrom.url)
    }

    get minimumAge(): number | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.roleMinimumAge, LiteralAs.number)
    }

    set minimumAge(value: number | undefined) {
        OptionalAs.object(this, VOLUNTEERING.roleMinimumAge, value, LiteralFrom.integer)
    }

    get maximumAge(): number | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.roleMaximumAge, LiteralAs.number)
    }

    set maximumAge(value: number | undefined) {
        OptionalAs.object(this, VOLUNTEERING.roleMaximumAge, value, LiteralFrom.integer)
    }

    get accessibility(): Set<Concept> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.roleAccessibility, TermAs.instance(Concept), TermFrom.instance)
    }

    get requirement(): Set<Concept> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.roleRequirement, TermAs.instance(Concept), TermFrom.instance)
    }

    get reward(): Set<Concept> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.roleReward, TermAs.instance(Concept), TermFrom.instance)
    }

    get skill(): Set<Concept> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.roleSkill, TermAs.instance(Concept), TermFrom.instance)
    }
}
