import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * An object that accesses the user’s calendar events and reminders and supports the scheduling of new events.
 */
export class EKEventStore extends ObjectiveC.NSObject{
    /**
     * Determines the authorization status for the given entity type.
     * @paramLabel for
     */
    static authorizationStatus(_for: EventKit.EKEntityType): EventKit.EKAuthorizationStatus;
    /**
     * Creates an event store that contains data for the specified sources.
     */
    constructor();
    /**
     * Creates an event store that contains data for the specified sources.
     * @paramLabel sources
     */
    constructor(sources: EventKit.EKSource[]);
    /**
     * Prompts the user to grant or deny access to event or reminder data.
     * @paramLabel to
     * @paramLabel completion
     */
    requestAccess(to: EventKit.EKEntityType, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Prompts the user to grant or deny access to event or reminder data.
     * @paramLabel to
     */
    requestAccess(to: EventKit.EKEntityType): Swift.Bool;
    /**
     * The unique identifier for the event store.
     */
    eventStoreIdentifier: Swift.String
    /**
     * The event sources delegated to the user.
     */
    delegateSources: EventKit.EKSource[]
    /**
     * An unordered array of objects that represent accounts containing calendars.
     */
    sources: EventKit.EKSource[]
    /**
     * Locates an event source with the specified identifier.
     * @paramLabel withIdentifier
     */
    source(withIdentifier: Swift.String): EventKit.EKSource;
    /**
     * Identifies the calendars that support a given entity type, such as reminders or events.
     * @paramLabel for
     */
    calendars(_for: EventKit.EKEntityType): EventKit.EKCalendar[];
    /**
     * The calendar that events are added to by default, as specified by user settings.
     */
    defaultCalendarForNewEvents: EventKit.EKCalendar
    /**
     * Identifies the calendar that reminders are added to by default, as specified by user settings.
     */
    defaultCalendarForNewReminders(): EventKit.EKCalendar;
    /**
     * Locates a calendar with the specified identifier.
     * @paramLabel withIdentifier
     */
    calendar(withIdentifier: Swift.String): EventKit.EKCalendar;
    /**
     * Saves a calendar to the event store by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel commit
     */
    saveCalendar(param1: EventKit.EKCalendar, commit: Swift.Bool): void;
    /**
     * Removes a calendar from the event store by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel commit
     */
    removeCalendar(param1: EventKit.EKCalendar, commit: Swift.Bool): void;
    /**
     * Locates an event’s first occurrence or a reminder with the specified identifier.
     * @paramLabel withIdentifier
     */
    calendarItem(withIdentifier: Swift.String): EventKit.EKCalendarItem;
    /**
     * Locates all reminders or the first occurrences of all events with the specified external identifier.
     * @paramLabel withExternalIdentifier
     */
    calendarItems(withExternalIdentifier: Swift.String): EventKit.EKCalendarItem[];
    /**
     * Saves changes to a reminder by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel span
     */
    save(param1: EventKit.EKEvent, span: EventKit.EKSpan): void;
    /**
     * Removes a reminder from the event store by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel span
     */
    remove(param1: EventKit.EKEvent, span: EventKit.EKSpan): void;
    /**
     * Saves changes to a reminder by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel span
     * @paramLabel commit
     */
    save(param1: EventKit.EKEvent, span: EventKit.EKSpan, commit: Swift.Bool): void;
    /**
     * Removes a reminder from the event store by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel span
     * @paramLabel commit
     */
    remove(param1: EventKit.EKEvent, span: EventKit.EKSpan, commit: Swift.Bool): void;
    /**
     * Locates the first occurrence of an event with a given identifier.
     * @paramLabel withIdentifier
     */
    event(withIdentifier: Swift.String): EventKit.EKEvent;
    /**
     * Finds all events that match a given predicate. 
     * @paramLabel matching
     */
    events(matching: Foundation.NSPredicate): EventKit.EKEvent[];
    /**
     * Finds all events that match a given predicate and calls a given callback for each event found.
     * @paramLabel matching
     * @paramLabel using
     */
    enumerateEvents(matching: Foundation.NSPredicate, using: (param0: [EventKit.EKEvent, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Creates a predicate to identify events that fall within a given date range.
     * @paramLabel withStart
     * @paramLabel end
     * @paramLabel calendars
     */
    predicateForEvents(withStart: Foundation.Date, end: Foundation.Date, calendars: EventKit.EKCalendar[]): Foundation.NSPredicate;
    /**
     * Saves changes to a reminder by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel commit
     */
    save(param1: EventKit.EKReminder, commit: Swift.Bool): void;
    /**
     * Removes a reminder from the event store by either committing or batching the changes.
     * @paramLabel _
     * @paramLabel commit
     */
    remove(param1: EventKit.EKReminder, commit: Swift.Bool): void;
    /**
     * Fetches reminders matching a given predicate.
     * @paramLabel matching
     * @paramLabel completion
     */
    fetchReminders(matching: Foundation.NSPredicate, completion: (param0: (EventKit.EKReminder[]))=> void): any;
    /**
     * Cancels the request to fetch reminders.
     * @paramLabel _
     */
    cancelFetchRequest(param1: any): void;
    /**
     * Creates a predicate to identify all reminders in a collection of calendars.
     * @paramLabel in
     */
    predicateForReminders(_in: EventKit.EKCalendar[]): Foundation.NSPredicate;
    /**
     * Creates a predicate to identify all incomplete reminders that fall within a given date range. 
     * @paramLabel withDueDateStarting
     * @paramLabel ending
     * @paramLabel calendars
     */
    predicateForIncompleteReminders(withDueDateStarting: Foundation.Date, ending: Foundation.Date, calendars: EventKit.EKCalendar[]): Foundation.NSPredicate;
    /**
     * Creates a predicate to identify all completed reminders that fall within a given date range.
     * @paramLabel withCompletionDateStarting
     * @paramLabel ending
     * @paramLabel calendars
     */
    predicateForCompletedReminders(withCompletionDateStarting: Foundation.Date, ending: Foundation.Date, calendars: EventKit.EKCalendar[]): Foundation.NSPredicate;
    /**
     * Commits all unsaved changes to the event store.
     */
    commit(): void;
    /**
     * Reverts the event store to its saved state.
     */
    reset(): void;
    /**
     * Pulls new data from remote sources, if necessary.
     */
    refreshSourcesIfNecessary(): void;
}