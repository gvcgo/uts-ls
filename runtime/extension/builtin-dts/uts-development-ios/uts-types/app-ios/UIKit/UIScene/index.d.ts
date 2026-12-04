export * from "./ActivationState"
export * from "./OpenURLOptions"
export * from "./OpenExternalURLOptions"
export * from "./ActivationRequestOptions"
export * from "./ConnectionOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object that represents one instance of your app’s user interface.
 */
export class UIScene extends UIKit.UIResponder{
    /**
     * Creates a scene object using the specified session and connection information.
     * @paramLabel session
     * @paramLabel connectionOptions
     */
    constructor(session: UIKit.UISceneSession, connectionOptions: UIKit.UIScene.ConnectionOptions);
    /**
     * The session associated with the scene.
     */
    session: UIKit.UISceneSession
    /**
     * The object you use to receive life-cycle events associated with the scene.
     */
    delegate: UIKit.UISceneDelegate
    /**
     * The current execution state of the scene.
     */
    activationState: UIKit.UIScene.ActivationState
    /**
     * Attempts to open the resource at the specified URL asynchronously. 
     * @paramLabel _
     * @paramLabel options
     * @paramLabel completionHandler
     */
    open(param1: Foundation.URL, options: UIKit.UIScene.OpenExternalURLOptions, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Attempts to open the resource at the specified URL asynchronously. 
     * @paramLabel _
     * @paramLabel options
     */
    open(param1: Foundation.URL, options: UIKit.UIScene.OpenExternalURLOptions): Swift.Bool;
    /**
     * A user-visible string you supply to help users differentiate among your app’s scenes.
     */
    title: Swift.String
    /**
     * A string that the app displays in the title bar of a window when running in macOS.
     */
    subtitle: Swift.String
    /**
     * The conditions that define when UIKit activates the scene object. 
     */
    activationConditions: UIKit.UISceneActivationConditions
    /**
     * A notification that indicates that UIKit added a scene to your app. 
     */
    static willConnectNotification: Foundation.NSNotification.Name
    /**
     * A notification that indicates that UIKit removed a scene from your app. 
     */
    static didDisconnectNotification: Foundation.NSNotification.Name
    /**
     * A notification that indicates that the scene is now onscreen and responding to user events. 
     */
    static didActivateNotification: Foundation.NSNotification.Name
    /**
     * A notification that indicates that the scene is about to resign the active state and stop responding to user events.
     */
    static willDeactivateNotification: Foundation.NSNotification.Name
    /**
     * A notification that indicates that a scene is about to begin running in the foreground and become visible to the user.
     */
    static willEnterForegroundNotification: Foundation.NSNotification.Name
    /**
     * A notification that indicates that the scene is running in the background and is no longer onscreen.  
     */
    static didEnterBackgroundNotification: Foundation.NSNotification.Name
    /**
     * The pointer lock state for the scene.
     */
    pointerLockState: UIKit.UIPointerLockState
    extendStateRestoration(): void;
    completeStateRestoration(): void;
}