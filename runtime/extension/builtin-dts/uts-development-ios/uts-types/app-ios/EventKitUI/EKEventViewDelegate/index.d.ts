import * as EventKitUI from 'EventKitUI';

/**
 * Delegates used to display details for calendar events.
 */
export interface EKEventViewDelegate<EKEventViewDelegate> extends NSObjectProtocol{
    /**
     * Invoked when closing the event view controller.
     * @paramLabel _
     * @paramLabel didCompleteWith
     */
    eventViewController<EKEventViewDelegate>(param1: EventKitUI.EKEventViewController, didCompleteWith: EventKitUI.EKEventViewAction): void;
}