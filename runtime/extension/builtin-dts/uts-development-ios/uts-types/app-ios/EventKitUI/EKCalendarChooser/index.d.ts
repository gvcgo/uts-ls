import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';
import * as EventKitUI from 'EventKitUI';

/**
 * A view controller for determining whether a user may select one or more calendars.
 */
export class EKCalendarChooser extends UIKit.UIViewController{
    /**
     * Initializes a newly created calendar chooser for a specific entity type.
     * @paramLabel selectionStyle
     * @paramLabel displayStyle
     * @paramLabel eventStore
     */
    constructor(selectionStyle: EventKitUI.EKCalendarChooserSelectionStyle, displayStyle: EventKitUI.EKCalendarChooserDisplayStyle, eventStore: EventKit.EKEventStore);
    /**
     * Initializes a newly created calendar chooser for a specific entity type.
     * @paramLabel selectionStyle
     * @paramLabel displayStyle
     * @paramLabel entityType
     * @paramLabel eventStore
     */
    constructor(selectionStyle: EventKitUI.EKCalendarChooserSelectionStyle, displayStyle: EventKitUI.EKCalendarChooserDisplayStyle, entityType: EventKit.EKEntityType, eventStore: EventKit.EKEventStore);
    /**
     * Determines whether to allow selection of multiple calendars.
     */
    selectionStyle: EventKitUI.EKCalendarChooserSelectionStyle
    /**
     * The calendar chooser’s delegate.
     */
    delegate: EventKitUI.EKCalendarChooserDelegate
    /**
     * A Boolean that determines whether to display a Done button.
     */
    showsDoneButton: Swift.Bool
    /**
     * A Boolean that determines whether to display a Cancel button.
     */
    showsCancelButton: Swift.Bool
    /**
     * The calendars selected by the user.
     */
    selectedCalendars: Swift.Set<EventKit.EKCalendar>
    /**
     * Initializes a newly created calendar chooser for a specific entity type.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes a newly created calendar chooser for a specific entity type.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a newly created calendar chooser for a specific entity type.
     */
    constructor();
}