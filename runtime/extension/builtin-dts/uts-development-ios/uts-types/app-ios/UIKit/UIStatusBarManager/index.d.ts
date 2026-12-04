import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that describes the configuration of the status bar.
 */
export class UIStatusBarManager extends ObjectiveC.NSObject{
    /**
     * The current appearance of the status bar.
     */
    statusBarStyle: UIKit.UIStatusBarStyle
    /**
     * A Boolean value that indicates whether the status bar is currently hidden.
     */
    isStatusBarHidden: Swift.Bool
    /**
     * The frame rectangle of the status bar.
     */
    statusBarFrame: CoreFoundation.CGRect
}