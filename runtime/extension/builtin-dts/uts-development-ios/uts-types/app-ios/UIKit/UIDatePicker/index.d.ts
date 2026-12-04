export * from "./Mode"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A control for inputting date and time values.
 */
export class UIDatePicker extends UIKit.UIControl{
    /**
     * The mode of the date picker.
     */
    datePickerMode: UIKit.UIDatePicker.Mode
    /**
     * The locale used by the date picker.
     */
    locale: Foundation.Locale
    /**
     * The calendar to use for the date picker.
     */
    calendar: Foundation.Calendar
    /**
     * The time zone reflected in the date displayed by the date picker.
     */
    timeZone: Foundation.TimeZone
    /**
     * The date displayed by the date picker.
     */
    date: Foundation.Date
    /**
     * The minimum date that a date picker can show.
     */
    minimumDate: Foundation.Date
    /**
     * The maximum date that a date picker can show.
     */
    maximumDate: Foundation.Date
    /**
     * The value displayed by the date picker when the mode property is set to show a countdown time.
     */
    countDownDuration: Swift.Double
    /**
     * The interval at which the date picker should display minutes.
     */
    minuteInterval: Swift.Int
    /**
     * Sets the date to display in the date picker, with an option to animate the setting.
     * @paramLabel _
     * @paramLabel animated
     */
    setDate(param1: Foundation.Date, animated: Swift.Bool): void;
    /**
     * The preferred style of the date picker.
     */
    preferredDatePickerStyle: UIKit.UIDatePickerStyle
    /**
     * The current style of the date picker.
     */
    datePickerStyle: UIKit.UIDatePickerStyle
    /**
     * A Boolean value that determines whether the date rounds to a specific minute interval.
     */
    roundsToMinuteInterval: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    constructor();
}