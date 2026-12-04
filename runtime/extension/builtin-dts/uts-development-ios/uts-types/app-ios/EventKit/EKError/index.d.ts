export * from "./Code"

import * as Swift from 'Swift';
import * as EventKit from 'EventKit';
import * as Foundation from 'Foundation';

/**
 * An EventKit error.
 */
export class EKError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain that identifies an error as an EventKit error.
     */
    static errorDomain: Swift.String
    /**
     * The event isn't mutable and you can't save or delete it.
     */
    static eventNotMutable: EventKit.EKError.Code
    /**
     * The event isn't associated with a calendar.
     */
    static noCalendar: EventKit.EKError.Code
    /**
     * The event has no end date set.
     */
    static noStartDate: EventKit.EKError.Code
    /**
     * The event has no start date set.
     */
    static noEndDate: EventKit.EKError.Code
    /**
     * The event’s end date occurs before its start date.
     */
    static datesInverted: EventKit.EKError.Code
    /**
     * An internal error occurred.
     */
    static internalFailure: EventKit.EKError.Code
    /**
     * The calendar is read-only and you can't add events to it.
     */
    static calendarReadOnly: EventKit.EKError.Code
    /**
     * The duration of an event is greater than its recurrence interval.
     */
    static durationGreaterThanRecurrence: EventKit.EKError.Code
    /**
     * The alarm interval is greater than the recurrence interval.
     */
    static alarmGreaterThanRecurrence: EventKit.EKError.Code
    /**
     * The start date is further into the future than the calendar can display.
     */
    static startDateTooFarInFuture: EventKit.EKError.Code
    /**
     * The event’s start date collides with another occurrence of the event.
     */
    static startDateCollidesWithOtherOccurrence: EventKit.EKError.Code
    /**
     * The object belongs to a different calendar store.
     */
    static objectBelongsToDifferentStore: EventKit.EKError.Code
    /**
     * You can't move the event because it's an invitation.
     */
    static invitesCannotBeMoved: EventKit.EKError.Code
    /**
     * The system encountered an invalid span during a save or deletion. 
     */
    static invalidSpan: EventKit.EKError.Code
    /**
     * You can't save the calendar without setting a source first.
     */
    static calendarHasNoSource: EventKit.EKError.Code
    /**
     * You can't move the calendar to another source.
     */
    static calendarSourceCannotBeModified: EventKit.EKError.Code
    /**
     * The calendar is immutable and you can't modify or delete it.
     */
    static calendarIsImmutable: EventKit.EKError.Code
    /**
     * The source doesn’t allow you to add or delete calendars.
     */
    static sourceDoesNotAllowCalendarAddDelete: EventKit.EKError.Code
    /**
     * The recurring reminder requires a due date.
     */
    static recurringReminderRequiresDueDate: EventKit.EKError.Code
    /**
     * The source to which this calendar belongs doesn't support structured locations.
     */
    static structuredLocationsNotSupported: EventKit.EKError.Code
    /**
     * The source doesn't support locations on reminders.
     */
    static reminderLocationsNotSupported: EventKit.EKError.Code
    /**
     * The source doesn't allow geofences on alarms.
     */
    static alarmProximityNotSupported: EventKit.EKError.Code
    /**
     * The calendar doesn't allow you to add events.
     */
    static calendarDoesNotAllowEvents: EventKit.EKError.Code
    /**
     * The calendar doesn’t allow you to add reminders. 
     */
    static calendarDoesNotAllowReminders: EventKit.EKError.Code
    /**
     * The source doesn't allow calendars supporting reminder entity types.
     */
    static sourceDoesNotAllowReminders: EventKit.EKError.Code
    /**
     * The source doesn't allow calendars supporting event entity types.
     */
    static sourceDoesNotAllowEvents: EventKit.EKError.Code
    /**
     * The priority number for the reminder is invalid.
     */
    static priorityIsInvalid: EventKit.EKError.Code
    /**
     * The entity type is invalid.
     */
    static invalidEntityType: EventKit.EKError.Code
    /**
     * You can't create or modify procedure alarms.
     */
    static procedureAlarmsNotMutable: EventKit.EKError.Code
    /**
     * The user hasn't authorized your app to access events or reminders.
     */
    static eventStoreNotAuthorized: EventKit.EKError.Code
    /**
     * The action isn't supported on the current operating system.
     */
    static osNotSupported: EventKit.EKError.Code
    /**
     * The calendar is invalid or nil.
     */
    static invalidInviteReplyCalendar: EventKit.EKError.Code
    /**
     * The notification collection doesn't have the notifications collection flag.
     */
    static notificationsCollectionFlagNotSet: EventKit.EKError.Code
    /**
     *  The object's source doesn't match its container's source.
     */
    static sourceMismatch: EventKit.EKError.Code
    /**
     * The notification collection that contains this notification doesn't match the collection the system is trying to save.
     */
    static notificationCollectionMismatch: EventKit.EKError.Code
    /**
     * The notification can't save because you haven't added it to a notification collection and saved the collection first.
     */
    static notificationSavedWithoutCollection: EventKit.EKError.Code
    static reminderAlarmContainsEmailOrUrl: EventKit.EKError.Code
    /**
     * This error is for internal use.
     */
    static last: EventKit.EKError.Code
}