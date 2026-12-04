import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * An abstract superclass for calendar events and reminders.
 */
export class EKCalendarItem extends EventKit.EKObject{
    /**
     * The calendar for the calendar item.
     */
    calendar: EventKit.EKCalendar
    /**
     * The calendar item’s unique identifier.
     */
    calendarItemIdentifier: Swift.String
    /**
     * The calendar item’s external identifier as provided by the calendar server.
     */
    calendarItemExternalIdentifier: Swift.String
    /**
     * The title for the calendar item.
     */
    title: Swift.String
    /**
     * The location associated with the calendar item.
     */
    location: Swift.String
    /**
     * The notes associated with the calendar item.
     */
    notes: Swift.String
    /**
     * The URL for the calendar item.
     */
    url: Foundation.URL
    /**
     * The date that the calendar item was last modified.
     */
    lastModifiedDate: Foundation.Date
    /**
     * The date that this calendar item was created.
     */
    creationDate: Foundation.Date
    /**
     * The time zone for the calendar item.
     */
    timeZone: Foundation.TimeZone
    /**
     * A Boolean value that indicates whether the calendar item has alarms.
     */
    hasAlarms: Swift.Bool
    /**
     * A Boolean value that indicates whether the calendar item has recurrence rules.
     */
    hasRecurrenceRules: Swift.Bool
    /**
     * A Boolean value that indicates whether the calendar item has attendees.
     */
    hasAttendees: Swift.Bool
    /**
     * A Boolean value that indicates whether the calendar item has notes.
     */
    hasNotes: Swift.Bool
    /**
     * The attendees associated with the calendar item, as an array of 
 objects.
     */
    attendees: EventKit.EKParticipant[]
    /**
     * The alarms associated with the calendar item, as an array of 
 objects.
     */
    alarms: EventKit.EKAlarm[]
    /**
     * Adds an alarm to the receiver.
     * @paramLabel _
     */
    addAlarm(param1: EventKit.EKAlarm): void;
    /**
     * Removes an alarm from the calendar item.
     * @paramLabel _
     */
    removeAlarm(param1: EventKit.EKAlarm): void;
    /**
     * The recurrence rules for the calendar item.
     */
    recurrenceRules: EventKit.EKRecurrenceRule[]
    /**
     * Adds a recurrence rule to the recurrence rule array.
     * @paramLabel _
     */
    addRecurrenceRule(param1: EventKit.EKRecurrenceRule): void;
    /**
     * Removes a recurrence rule from the recurrence rule array.
     * @paramLabel _
     */
    removeRecurrenceRule(param1: EventKit.EKRecurrenceRule): void;
    constructor();
}