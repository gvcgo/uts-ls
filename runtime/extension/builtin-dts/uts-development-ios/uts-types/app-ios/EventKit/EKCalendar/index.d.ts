import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * A class that represents a calendar in EventKit.
 */
export class EKCalendar extends EventKit.EKObject{
    /**
     * Creates and returns a calendar belonging to a specified event store. 
     * @paramLabel for
     * @paramLabel eventStore
     */
    constructor(_for: EventKit.EKEntityType, eventStore: EventKit.EKEventStore);
    /**
     * The source object representing the account to which this calendar belongs.
     */
    source: EventKit.EKSource
    /**
     * A unique identifier for the calendar.
     */
    calendarIdentifier: Swift.String
    /**
     * The calendar’s title.
     */
    title: Swift.String
    /**
     * The calendar’s type.
     */
    type: EventKit.EKCalendarType
    /**
     * A Boolean value that indicates whether you can add, edit, and delete items in the calendar.
     */
    allowsContentModifications: Swift.Bool
    /**
     * A Boolean value indicating whether the calendar is a subscribed calendar.
     */
    isSubscribed: Swift.Bool
    /**
     * A Boolean value indicating whether the calendar’s properties can be edited or deleted.
     */
    isImmutable: Swift.Bool
    /**
     * The calendar’s color.
     */
    cgColor: CoreGraphics.CGColor
    /**
     * The event availability settings supported by this calendar, as indicated by a bitmask.
     */
    supportedEventAvailabilities: EventKit.EKCalendarEventAvailabilityMask
    /**
     * The entity types this calendar can contain.
     */
    allowedEntityTypes: EventKit.EKEntityMask
    /**
     * Creates and returns a calendar belonging to a specified event store. 
     */
    constructor();
}