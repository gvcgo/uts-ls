import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An object that specifies the minimum and maximum sizes for resizable windows.
 */
export class UISceneSizeRestrictions extends ObjectiveC.NSObject{
    /**
     * The minimum width and height supported by your app’s windows.
     */
    minimumSize: CoreFoundation.CGSize
    /**
     * The maximum width and height supported by your app’s windows.
     */
    maximumSize: CoreFoundation.CGSize
    /**
     * A Boolean value that indicates whether the scene can appear full screen.
     */
    allowsFullScreen: Swift.Bool
}