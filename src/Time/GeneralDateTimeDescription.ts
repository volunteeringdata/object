import { LiteralAs, OptionalFrom, TermAs, TermWrapper } from "@rdfjs/wrapper"
import { TIME } from "../Vocabulary.js"
import { DayOfWeek } from "./DayOfWeek.js"

export class GeneralDateTimeDescription extends TermWrapper {
    get dayOfWeek(): DayOfWeek | undefined {
        return OptionalFrom.subjectPredicate(this, TIME.dayOfWeek, TermAs.instance(DayOfWeek))
    }

    get hour(): number | undefined {
        return OptionalFrom.subjectPredicate(this, TIME.hour, LiteralAs.number)
    }

    get minute(): number | undefined {
        return OptionalFrom.subjectPredicate(this, TIME.minute, LiteralAs.number)
    }

    get second(): number | undefined {
        return OptionalFrom.subjectPredicate(this, TIME.second, LiteralAs.number)
    }
}
