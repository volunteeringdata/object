import type { DataFactory, DatasetCore, Term } from "@rdfjs/types"
import { DatasetWrapper, TermWrapper } from "@rdfjs/wrapper"
import { Organisation } from "./Organisation.js"
import { CharityRegistration } from "./CharityRegistration.js"
import { Activity } from "./Activity.js"
import { Concept } from "./Concept.js"
import { SKOS, VOLUNTEERING } from "./Vocabulary.js"
import { Role } from "./Role.js"
import { Session } from "./Session.js"
import { Location } from "./Location.js"
import { Time } from "./Time.js"

export class VolunteeringDataset extends DatasetWrapper {
    get organisations(): Iterable<Organisation> {
        return this.instancesOf(VOLUNTEERING.Organisation, Organisation)
    }

    get charityRegistrations(): Iterable<CharityRegistration> {
        return this.instancesOf(VOLUNTEERING.CharityRegistration, CharityRegistration)
    }

    get activities(): Iterable<Activity> {
        return this.instancesOf(VOLUNTEERING.Activity, Activity)
    }

    get roles(): Iterable<Role> {
        return this.instancesOf(VOLUNTEERING.Role, Role)
    }

    get sessions(): Iterable<Session> {
        return this.instancesOf(VOLUNTEERING.Session, Session)
    }

    get locations(): Iterable<Location> {
        return this.instancesOf(VOLUNTEERING.Location, Location)
    }

    /** Instances of Time, including its subclass WeekdayTimePeriod. */
    get times(): Iterable<Time> {
        return this.instancesOfAny(Time, VOLUNTEERING.Time, VOLUNTEERING.WeekdayTimePeriod)
    }

    get concepts(): Iterable<Concept> {
        return this.instancesOf(SKOS.Concept, Concept)
    }

    private *instancesOfAny<T extends TermWrapper>(constructor: new (term: Term, dataset: DatasetCore, factory: DataFactory) => T, ...classes: string[]): Iterable<T> {
        const seen = new Set<string>()
        for (const klass of classes) {
            for (const instance of this.instancesOf(klass, constructor)) {
                const key = `${instance.termType}:${instance.value}`
                if (!seen.has(key)) {
                    seen.add(key)
                    yield instance
                }
            }
        }
    }
}
