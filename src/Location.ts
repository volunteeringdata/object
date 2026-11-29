import {
    LiteralAs,
    LiteralFrom,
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
import { Session } from "./Session.js"

export class Location extends TermWrapper {
    get name(): string | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.locationName, LiteralAs.string)
    }

    set name(value: string | undefined) {
        OptionalAs.object(this, VOLUNTEERING.locationName, value, LiteralFrom.string)
    }

    get address(): string | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.locationAddress, LiteralAs.string)
    }

    set address(value: string | undefined) {
        OptionalAs.object(this, VOLUNTEERING.locationAddress, value, LiteralFrom.string)
    }

    get latitude(): number {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.locationLatitude, LiteralAs.number)
    }

    set latitude(value: number) {
        RequiredAs.object(this, VOLUNTEERING.locationLatitude, value, LiteralFrom.double)
    }

    get longitude(): number {
        return RequiredFrom.subjectPredicate(this, VOLUNTEERING.locationLongitude, LiteralAs.number)
    }

    set longitude(value: number) {
        RequiredAs.object(this, VOLUNTEERING.locationLongitude, value, LiteralFrom.double)
    }

    /** A GeoSPARQL geometry describing the location's shape. */
    get geometry(): TermWrapper | undefined {
        return OptionalFrom.subjectPredicate(this, VOLUNTEERING.locationGeometry, TermAs.instance(TermWrapper))
    }

    set geometry(value: TermWrapper | undefined) {
        OptionalAs.object(this, VOLUNTEERING.locationGeometry, value, TermFrom.instance)
    }

    get session(): Set<Session> {
        return SetFrom.subjectPredicate(this, VOLUNTEERING.locationSession, TermAs.instance(Session), TermFrom.instance)
    }
}
