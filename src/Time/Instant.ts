import { OptionalFrom, TermAs, TermWrapper } from "@rdfjs/wrapper"
import { TIME } from "../Vocabulary.js"
import { GeneralDateTimeDescription } from "./GeneralDateTimeDescription.js"

export class Instant extends TermWrapper {
    get inDateTime(): GeneralDateTimeDescription | undefined {
        return OptionalFrom.subjectPredicate(this, TIME.inDateTime, TermAs.instance(GeneralDateTimeDescription))
    }
}
