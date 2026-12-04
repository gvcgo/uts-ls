import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods you implement to provide selectable dates and handle changes to the selection of multiple dates.
 */
export interface UICalendarSelectionMultiDateDelegate<UICalendarSelectionMultiDateDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that a user deselected a date represented by date components.
     * @paramLabel _
     * @paramLabel didSelectDate
     */
    multiDateSelection<UICalendarSelectionMultiDateDelegate>(param1: UIKit.UICalendarSelectionMultiDate, didSelectDate: Foundation.DateComponents): void;
    /**
     * Informs the delegate that a user deselected a date represented by date components.
     * @paramLabel _
     * @paramLabel didDeselectDate
     */
    multiDateSelection<UICalendarSelectionMultiDateDelegate>(param1: UIKit.UICalendarSelectionMultiDate, didDeselectDate: Foundation.DateComponents): void;
    /**
     * Informs the delegate that a user deselected a date represented by date components.
     * @paramLabel _
     * @paramLabel canSelectDate
     */
    multiDateSelection<UICalendarSelectionMultiDateDelegate>(param1: UIKit.UICalendarSelectionMultiDate, canSelectDate: Foundation.DateComponents): Swift.Bool;
    /**
     * Informs the delegate that a user deselected a date represented by date components.
     * @paramLabel _
     * @paramLabel canDeselectDate
     */
    multiDateSelection<UICalendarSelectionMultiDateDelegate>(param1: UIKit.UICalendarSelectionMultiDate, canDeselectDate: Foundation.DateComponents): Swift.Bool;
}