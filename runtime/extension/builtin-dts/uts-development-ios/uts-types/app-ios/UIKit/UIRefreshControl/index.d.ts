import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A standard control that can initiate the refreshing of a scroll view’s contents.
 */
export class UIRefreshControl extends UIKit.UIControl{
    /**
     * Initializes and returns a standard refresh control.
     */
    constructor();
    /**
     * A Boolean value indicating whether a refresh operation has been triggered and is in progress.
     */
    isRefreshing: Swift.Bool
    /**
     * The tint color for the refresh control.
     */
    tintColor: UIKit.UIColor
    /**
     * The styled title text to display in the refresh control.
     */
    attributedTitle: Foundation.NSAttributedString
    /**
     * Tells the control that a refresh operation was started programmatically.
     */
    beginRefreshing(): void;
    /**
     * Tells the control that a refresh operation has ended. 
     */
    endRefreshing(): void;
    /**
     * Initializes and returns a standard refresh control.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes and returns a standard refresh control.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes and returns a standard refresh control.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
}