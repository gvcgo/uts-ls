import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as EventKit from 'EventKit';

/**
 * A class that represents a reminder in a calendar.
 */
export class EKReminder extends EventKit.EKCalendarItem{
    /**
     * Creates and returns a new reminder in the given event store.
     * @paramLabel eventStore
     */
    constructor(eventStore: EventKit.EKEventStore);
    /**
     * The start date of the task.
     */
    startDateComponents: Foundation.DateComponents
    /**
     * The date by which the reminder should be completed.
     */
    dueDateComponents: Foundation.DateComponents
    /**
     * A Boolean value determining whether or not the reminder is marked completed.
     */
    isCompleted: Swift.Bool
    /**
     * The date on which the reminder was completed.
     */
    completionDate: Foundation.Date
    /**
     * The reminder's priority.
     */
    priority: Swift.Int
    /**
     * Creates and returns a new reminder in the given event store.
     */
    constructor();
}