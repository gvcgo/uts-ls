import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that tracks multiple dates the user selects from a calendar view.
 */
export class UICalendarSelectionMultiDate extends UIKit.UICalendarSelection{
    /**
     * An array of date component objects that represent selected dates in a calendar view.
     */
    selectedDates: Foundation.DateComponents[]
    /**
     * Updates the array of date component objects that represent selected dates in a calendar view, with an option to animate the change.
     * @paramLabel _
     * @paramLabel animated
     */
    setSelectedDates(param1: Foundation.DateComponents[], animated: Swift.Bool): void;
    /**
     * A delegate object that a calendar view asks for selectable dates and informs of changes to the selection of multiple dates.
     */
    delegate: UIKit.UICalendarSelectionMultiDateDelegate
    /**
     * Creates an object that tracks multiple dates a user selects from a calendar view, with an optional delegate to manage selectable dates and selection changes.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UICalendarSelectionMultiDateDelegate);
}