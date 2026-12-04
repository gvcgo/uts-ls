import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';
import * as EventKitUI from 'EventKitUI';

/**
 * A view controller for creating, editing, and deleting calendar events.
 */
export class EKEventEditViewController extends UIKit.UINavigationController{
    /**
     * The delegate to notify when editing an event.
     */
    editViewDelegate: EventKitUI.EKEventEditViewDelegate
    /**
     * The event store used to save the event.
     */
    eventStore: EventKit.EKEventStore
    /**
     * The event the user creates or edits using this view controller.
     */
    event: EventKit.EKEvent
    /**
     * Ends the editing session and discards any changes that were made to the event.
     */
    cancelEditing(): void;
    /**
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}