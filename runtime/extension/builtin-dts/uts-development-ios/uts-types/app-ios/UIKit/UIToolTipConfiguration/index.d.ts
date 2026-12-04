import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that a tooltip interaction delegate uses to describe the tooltip settings.
 */
export class UIToolTipConfiguration extends ObjectiveC.NSObject{
    /**
     * The text to display in the tooltip.
     */
    toolTip: Swift.String
    /**
     * Creates a tooltip configuration, and sets the tooltip text and hover region within the view or control.
     * @paramLabel toolTip
     */
    constructor(toolTip: Swift.String);
    /**
     * Creates a tooltip configuration, and sets the tooltip text and hover region within the view or control.
     * @paramLabel toolTip
     * @paramLabel in
     */
    constructor(toolTip: Swift.String, _in: CoreFoundation.CGRect);
    /**
     * The region of the view or control where the pointer must hover to trigger the appearance of the tooltip.
     */
    sourceRect: CoreFoundation.CGRect
}