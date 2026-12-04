import * as EventKit from 'EventKit';
import * as EventKitUI from 'EventKitUI';

/**
 * A notification sent to the delegate when the user finishes editing an event.
 */
export interface EKEventEditViewDelegate<EKEventEditViewDelegate> extends NSObjectProtocol{
    /**
     * Invoked when the user finishes editing an event.
     * @paramLabel _
     * @paramLabel didCompleteWith
     */
    eventEditViewController<EKEventEditViewDelegate>(param1: EventKitUI.EKEventEditViewController, didCompleteWith: EventKitUI.EKEventEditViewAction): void;
    /**
     * The default calendar to use when creating new events.
     * @paramLabel forNewEvents
     */
    eventEditViewControllerDefaultCalendar<EKEventEditViewDelegate>(forNewEvents: EventKitUI.EKEventEditViewController): EventKit.EKCalendar;
}