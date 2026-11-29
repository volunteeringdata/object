import { LiteralAs, OptionalFrom, TermWrapper } from "@rdfjs/wrapper"
import { RDFS } from "../Vocabulary.js"

export class DayOfWeek extends TermWrapper {
    get label(): string | undefined {
        return OptionalFrom.subjectPredicate(this, RDFS.label, LiteralAs.string)
    }
}
