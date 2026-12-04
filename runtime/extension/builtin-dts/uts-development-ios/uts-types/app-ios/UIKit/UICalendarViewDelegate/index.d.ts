import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that a calendar view uses to display decorations for dates.
 */
export interface UICalendarViewDelegate<UICalendarViewDelegate> extends NSObjectProtocol{
    /**
     * Creates a calendar view decoration for the date represented by the date components you provide.
     * @paramLabel _
     * @paramLabel decorationFor
     */
    calendarView<UICalendarViewDelegate>(param1: UIKit.UICalendarView, decorationFor: Foundation.DateComponents): UIKit.UICalendarView.Decoration;
}