import {
    LiteralAs,
    LiteralFrom,
    OptionalAs,
    OptionalFrom,
    TermAs,
    TermFrom,
    TermWrapper
} from "@rdfjs/wrapper"
import { VOLUNTEERING } from "./Vocabulary.js"
import { Organisation } from "./Organisation.js"

export class CharityRegistration extends TermWrapper {
    get registrationNumber(): string | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.charityRegistrationRegistrationNumber, LiteralAs.string)
    }

    set registrationNumber(value: string | undefined) {
        OptionalAs.object(this, VOLUNTEERING.charityRegistrationRegistrationNumber, value, LiteralFrom.string)
    }

    /** The body that keeps the register, such as a national charity regulator. */
    get registrar(): TermWrapper | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.charityRegistrationRegistrar, TermAs.instance(TermWrapper))
    }

    set registrar(value: TermWrapper | undefined) {
        OptionalAs.object(this, VOLUNTEERING.charityRegistrationRegistrar, value, TermFrom.instance)
    }

    get organisation(): Organisation | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.charityRegistrationOrganisation, TermAs.instance(Organisation))
    }

    set organisation(value: Organisation | undefined) {
        OptionalAs.object(this, VOLUNTEERING.charityRegistrationOrganisation, value, TermFrom.instance)
    }
}
