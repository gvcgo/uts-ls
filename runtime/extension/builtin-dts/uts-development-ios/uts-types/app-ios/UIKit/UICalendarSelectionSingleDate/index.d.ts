import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that tracks a date the user selects from a calendar view.
 */
export class UICalendarSelectionSingleDate extends UIKit.UICalendarSelection{
    /**
     * A delegate object that a calendar view asks about selectable dates and informs of changes to the selection of a single date.
     */
    delegate: UIKit.UICalendarSelectionSingleDateDelegate
    /**
     * A date component object that represents a selected date in a calendar view.
     */
    selectedDate: Foundation.DateComponents
    /**
     * Updates the date component object that represents a selected date in a calendar view, with an option to animate the change.
     * @paramLabel _
     * @paramLabel animated
     */
    setSelected(param1: Foundation.DateComponents, animated: Swift.Bool): void;
    /**
     * Creates an object that tracks a date a user selects from a calendar view, with an optional delegate to manage selectable dates and selection changes.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UICalendarSelectionSingleDateDelegate);
}