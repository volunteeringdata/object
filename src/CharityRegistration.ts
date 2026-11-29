import {
    LiteralAs,
    LiteralFrom,
    RequiredAs,
    RequiredFrom,
    TermAs,
    TermFrom,
    TermWrapper
} from "@rdfjs/wrapper"
import { VOLUNTEERING } from "./Vocabulary.js"
import { Organisation } from "./Organisation.js"

export class CharityRegistration extends TermWrapper {
    get registrationNumber(): string {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.charityRegistrationRegistrationNumber, LiteralAs.string)
    }

    set registrationNumber(value: string) {
        RequiredAs.object(this, VOLUNTEERING.charityRegistrationRegistrationNumber, value, LiteralFrom.string)
    }

    /** The body that keeps the register, such as a national charity regulator. */
    get registrar(): TermWrapper {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.charityRegistrationRegistrar, TermAs.instance(TermWrapper))
    }

    set registrar(value: TermWrapper) {
        RequiredAs.object(this, VOLUNTEERING.charityRegistrationRegistrar, value, TermFrom.instance)
    }

    get organisation(): Organisation {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.charityRegistrationOrganisation, TermAs.instance(Organisation))
    }

    set organisation(value: Organisation) {
        RequiredAs.object(this, VOLUNTEERING.charityRegistrationOrganisation, value, TermFrom.instance)
    }
}
