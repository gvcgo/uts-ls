import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';
import * as EventKitUI from 'EventKitUI';

/**
 * A view controller for displaying existing calendar and reminder events, and for optionally editing those events.
 */
export class EKEventViewController extends UIKit.UIViewController{
    /**
     * The event view controller’s delegate.
     */
    delegate: EventKitUI.EKEventViewDelegate
    /**
     * The event this view controller displays to the user.
     */
    event: EventKit.EKEvent
    /**
     * A Boolean that determines whether the user may edit the event.
     */
    allowsEditing: Swift.Bool
    /**
     * A Boolean that determines whether the user can preview the event in a calendar day.
     */
    allowsCalendarPreview: Swift.Bool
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