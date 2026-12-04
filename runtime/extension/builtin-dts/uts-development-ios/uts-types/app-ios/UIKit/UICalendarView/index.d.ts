export * from "./Decoration"
export * from "./DecorationSize"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A view that displays a calendar with date-specific decorations, and provides for user selection of a single date or multiple dates.
 */
export class UICalendarView extends UIKit.UIView{
    /**
     * A delegate object the calendar view calls for decoration views.
     */
    delegate: UIKit.UICalendarViewDelegate
    /**
     * The current date selection method of the calendar view.
     */
    selectionBehavior: UIKit.UICalendarSelection
    /**
     * The locale the calendar view uses for calendar conventions.
     */
    locale: Foundation.Locale
    /**
     * The calendar that the calendar view illustrates.
     */
    calendar: Foundation.Calendar
    /**
     * The time zone from the date the calendar view displays.
     */
    timeZone: Foundation.TimeZone
    /**
     * A font design that the calendar view uses for displaying calendar text.
     */
    fontDesign: UIKit.UIFontDescriptor.SystemDesign
    /**
     * The range of dates that the calendar view displays.
     */
    availableDateRange: Foundation.DateInterval
    /**
     * The date components that represent the visible date in the calendar view.
     */
    visibleDateComponents: Foundation.DateComponents
    /**
     * Sets the date components that represent the date for the calendar view to make visible, with an option to animate the date change.
     * @paramLabel _
     * @paramLabel animated
     */
    setVisibleDateComponents(param1: Foundation.DateComponents, animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the calendar view displays date decorations.
     */
    wantsDateDecorations: Swift.Bool
    /**
     * Reloads the decorations for the dates you provide, with an option to animate the decoration reload.
     * @paramLabel forDateComponents
     * @paramLabel animated
     */
    reloadDecorations(forDateComponents: Foundation.DateComponents[], animated: Swift.Bool): void;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}