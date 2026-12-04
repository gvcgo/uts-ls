import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods you implement to provide selectable dates and handle changes to the selection of a single date.
 */
export interface UICalendarSelectionSingleDateDelegate<UICalendarSelectionSingleDateDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate that a user selected a date represented by date components.
     * @paramLabel _
     * @paramLabel didSelectDate
     */
    dateSelection<UICalendarSelectionSingleDateDelegate>(param1: UIKit.UICalendarSelectionSingleDate, didSelectDate: Foundation.DateComponents): void;
    /**
     * Informs the delegate that a user selected a date represented by date components.
     * @paramLabel _
     * @paramLabel canSelectDate
     */
    dateSelection<UICalendarSelectionSingleDateDelegate>(param1: UIKit.UICalendarSelectionSingleDate, canSelectDate: Foundation.DateComponents): Swift.Bool;
}