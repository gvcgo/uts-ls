export * from "./Level"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The backdrop for your app’s user interface and the object that dispatches events to your views.
 */
export class UIWindow extends UIKit.UIView{
    /**
     * Creates a window and associates it with the specified scene object.
     * @paramLabel windowScene
     */
    constructor(windowScene: UIKit.UIWindowScene);
    /**
     * The scene containing the window.
     */
    windowScene: UIKit.UIWindowScene
    /**
     * A Boolean value that indicates whether the window's constraint-based content determines its size.
     */
    canResizeToFitContent: Swift.Bool
    /**
     * The screen to display the window on.
     */
    screen: UIKit.UIScreen
    /**
     * The position of the window in the z-axis.
     */
    windowLevel: UIKit.UIWindow.Level
    /**
     * A Boolean value that indicates whether the window is the key window.
     */
    isKeyWindow: Swift.Bool
    /**
     * A Boolean value that indicates whether the window can become the key window.
     */
    canBecomeKey: Swift.Bool
    /**
     * Tells the window that it’s the key window.
     */
    becomeKey(): void;
    /**
     * Tells the window that it’s no longer the key window.
     */
    resignKey(): void;
    /**
     * Makes the window the key window.
     */
    makeKey(): void;
    /**
     * Shows the window and makes it the key window.
     */
    makeKeyAndVisible(): void;
    /**
     * The root view controller for the window.
     */
    rootViewController: UIKit.UIViewController
    /**
     * Dispatches the specified event to its views.
     * @paramLabel _
     */
    sendEvent(param1: UIKit.UIEvent): void;
    /**
     * Converts a rectangle from the coordinate system of another window to coordinate system of the current window.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGPoint, to: UIKit.UIWindow): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from the coordinate system of another window to coordinate system of the current window.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGPoint, from: UIKit.UIWindow): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from the coordinate system of another window to coordinate system of the current window.
     * @paramLabel _
     * @paramLabel to
     */
    convert(param1: CoreFoundation.CGRect, to: UIKit.UIWindow): CoreFoundation.CGRect;
    /**
     * Converts a rectangle from the coordinate system of another window to coordinate system of the current window.
     * @paramLabel _
     * @paramLabel from
     */
    convert(param1: CoreFoundation.CGRect, from: UIKit.UIWindow): CoreFoundation.CGRect;
    /**
     * Creates a window and associates it with the specified scene object.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a window and associates it with the specified scene object.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a window and associates it with the specified scene object.
     */
    constructor();
    /**
     * A notification that posts when a window becomes visible.
     */
    static didBecomeVisibleNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when a window becomes hidden.
     */
    static didBecomeHiddenNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts whenever a window becomes the key window.
     */
    static didBecomeKeyNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts whenever a window resigns its status as main window.
     */
    static didResignKeyNotification: Foundation.NSNotification.Name
    /**
     * A layout guide for placing content of a particular aspect ratio.
     */
    safeAreaAspectFitLayoutGuide: UIKit.UILayoutGuide
}