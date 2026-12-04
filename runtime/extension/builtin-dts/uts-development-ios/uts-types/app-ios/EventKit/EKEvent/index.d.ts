import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * A class that represents an event in a calendar.
 */
export class EKEvent extends EventKit.EKCalendarItem{
    /**
     * Creates and returns a new event belonging to a specified event store.
     * @paramLabel eventStore
     */
    constructor(eventStore: EventKit.EKEventStore);
    /**
     * A unique identifier for the event.
     */
    eventIdentifier: Swift.String
    /**
     * A Boolean value that indicates whether the event is an all-day event.
     */
    isAllDay: Swift.Bool
    /**
     * The start date of the event.
     */
    startDate: Foundation.Date
    /**
     * The end date for the event.
     */
    endDate: Foundation.Date
    /**
     * The event's location with a potential geocoordinate.
     */
    structuredLocation: EventKit.EKStructuredLocation
    /**
     * Compares the start date of the receiving event with the start date of another event.
     * @paramLabel with
     */
    compareStartDate(_with: EventKit.EKEvent): Foundation.ComparisonResult;
    /**
     * The organizer associated with the event.
     */
    organizer: EventKit.EKParticipant
    /**
     * The availability setting for the event.
     */
    availability: EventKit.EKEventAvailability
    /**
     * The status of the event.
     */
    status: EventKit.EKEventStatus
    /**
     * A Boolean value that indicates whether an event is a detached instance of a repeating event.
     */
    isDetached: Swift.Bool
    /**
     * The original occurrence date of an event if it is part of a recurring series.
     */
    occurrenceDate: Foundation.Date
    /**
     * Updates the event’s data with the current information in the Calendar database.
     */
    refresh(): Swift.Bool;
    /**
     * The contact identifier of the person for this birthday event.
     */
    birthdayContactIdentifier: Swift.String
    /**
     * The Address Book framework record identifier of the person for this birthday event.
     */
    birthdayPersonID: Swift.Int
    /**
     * Creates and returns a new event belonging to a specified event store.
     */
    constructor();
}