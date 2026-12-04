import * as ObjectiveC from 'ObjectiveC';
import * as EventKit from 'EventKit';
import * as Swift from 'Swift';

/**
 * An abstract superclass that represents the account a calendar belongs to.
 */
export class EKSource extends EventKit.EKObject{
    /**
     * A unique identifier for the source object.
     */
    sourceIdentifier: Swift.String
    /**
     * The type of this source object.
     */
    sourceType: EventKit.EKSourceType
    /**
     * The name of this source object.
     */
    title: Swift.String
    /**
     * Returns the calendars that belong to this source object that support a particular entity type.
     * @paramLabel for
     */
    calendars(_for: EventKit.EKEntityType): Swift.Set<EventKit.EKCalendar>;
    isDelegate: Swift.Bool
    constructor();
}