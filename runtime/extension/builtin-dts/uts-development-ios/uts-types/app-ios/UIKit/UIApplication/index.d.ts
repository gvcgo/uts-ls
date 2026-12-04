export * from "./OpenExternalURLOptionsKey"
export * from "./State"
export * from "./ExtensionPointIdentifier"
export * from "./OpenURLOptionsKey"
export * from "./LaunchOptionsKey"

import * as CoreFoundation from 'CoreFoundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The centralized point of control and coordination for apps running in iOS. 
 */
export class UIApplication extends UIKit.UIResponder{
    /**
     * The singleton app instance.
     */
    static shared: UIKit.UIApplication
    /**
     * The delegate of the app object.
     */
    delegate: UIKit.UIApplicationDelegate
    /**
     * Tells the receiver to suspend the handling of touch-related events.
     */
    beginIgnoringInteractionEvents(): void;
    /**
     * Tells the receiver to resume the handling of touch-related events.
     */
    endIgnoringInteractionEvents(): void;
    /**
     * A Boolean value that indicates whether the receiver is ignoring events initiated by touches on the screen.
     */
    isIgnoringInteractionEvents: Swift.Bool
    /**
     * A Boolean value that controls whether the idle timer is disabled for the app.
     */
    isIdleTimerDisabled: Swift.Bool
    /**
     * Attempts to open the resource at the specified URL.
     * @paramLabel _
     */
    openURL(param1: Foundation.URL): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether an app is available to handle a URL scheme.
     * @paramLabel _
     */
    canOpenURL(param1: Foundation.URL): Swift.Bool;
    /**
     * Attempts to asynchronously open the resource at the specified URL.
     * @paramLabel _
     * @paramLabel options
     * @paramLabel completionHandler
     */
    open(param1: Foundation.URL, options: , completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Attempts to asynchronously open the resource at the specified URL.
     * @paramLabel _
     * @paramLabel options
     */
    open(param1: Foundation.URL, options: ): Swift.Bool;
    /**
     * Dispatches an event to the appropriate responder objects in the app. 
     * @paramLabel _
     */
    sendEvent(param1: UIKit.UIEvent): void;
    /**
     * The app's key window.
     */
    keyWindow: UIKit.UIWindow
    /**
     * The app’s visible and hidden windows.
     */
    windows: UIKit.UIWindow[]
    /**
     * Sends an action message identified by the selector to a specified target.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel from
     * @paramLabel for
     */
    sendAction(param1: ObjectiveC.Selector, to: any, from: any, _for: UIKit.UIEvent): Swift.Bool;
    /**
     * A Boolean value that turns an indicator of network activity on or off.
     */
    isNetworkActivityIndicatorVisible: Swift.Bool
    /**
     * The current style of the status bar.
     */
    statusBarStyle: UIKit.UIStatusBarStyle
    /**
     * A Boolean value that determines whether the status bar is hidden.
     */
    isStatusBarHidden: Swift.Bool
    /**
     * The current orientation of the app's status bar.
     */
    statusBarOrientation: UIKit.UIInterfaceOrientation
    /**
     * Returns the default set of interface orientations to use for the view controllers in the specified window.
     * @paramLabel for
     */
    supportedInterfaceOrientations(_for: UIKit.UIWindow): UIKit.UIInterfaceOrientationMask;
    /**
     * The animation duration in seconds for the status bar during a 90 degree orientation change. 
     */
    statusBarOrientationAnimationDuration: Swift.Double
    /**
     * The frame rectangle defining the area of the status bar.
     */
    statusBarFrame: CoreFoundation.CGRect
    /**
     * The number currently set as the badge of the app icon on the Home screen.
     */
    applicationIconBadgeNumber: Swift.Int
    /**
     * A Boolean value that determines whether shaking the device displays the undo-redo user interface.
     */
    applicationSupportsShakeToEdit: Swift.Bool
    /**
     * The app’s current state, or that of its most active scene.
     */
    applicationState: UIKit.UIApplication.State
    /**
     * The maximum amount of time remaining for the app to run in the background.
     */
    backgroundTimeRemaining: Swift.Double
    /**
     * Marks the start of a task that should continue if the app enters the background.
     * @paramLabel expirationHandler
     */
    beginBackgroundTask(expirationHandler: (param0: void)=> void): UIKit.UIBackgroundTaskIdentifier;
    /**
     * Marks the start of a task that should continue if the app enters the background.
     * @paramLabel withName
     * @paramLabel expirationHandler
     */
    beginBackgroundTask(withName: Swift.String, expirationHandler: (param0: void)=> void): UIKit.UIBackgroundTaskIdentifier;
    /**
     * Marks the end of a specific long-running background task.
     * @paramLabel _
     */
    endBackgroundTask(param1: UIKit.UIBackgroundTaskIdentifier): void;
    /**
     * Specifies the minimum amount of time that must elapse between background fetch operations.
     * @paramLabel _
     */
    setMinimumBackgroundFetchInterval(param1: Swift.Double): void;
    /**
     * Indicates whether the app can refresh content when running in the background.
     */
    backgroundRefreshStatus: UIKit.UIBackgroundRefreshStatus
    /**
     * A Boolean value that indicates whether content protection is active.
     */
    isProtectedDataAvailable: Swift.Bool
    /**
     * The layout direction of the user interface.
     */
    userInterfaceLayoutDirection: UIKit.UIUserInterfaceLayoutDirection
    /**
     * The font sizing option preferred by the user.
     */
    preferredContentSizeCategory: UIKit.UIContentSizeCategory
    /**
     * The app’s currently connected scenes.
     */
    connectedScenes: Swift.Set<UIKit.UIScene>
    /**
     * The sessions whose scenes are either currently active or archived by the system.
     */
    openSessions: Swift.Set<UIKit.UISceneSession>
    /**
     * A Boolean value that indicates whether the app may display multiple scenes simultaneously.
     */
    supportsMultipleScenes: Swift.Bool
    /**
     * Asks the system to activate an existing scene, or create a new scene and associate it with your app.
     * @paramLabel _
     * @paramLabel userActivity
     * @paramLabel options
     * @paramLabel errorHandler
     */
    requestSceneSessionActivation(param1: UIKit.UISceneSession, userActivity: Foundation.NSUserActivity, options: UIKit.UIScene.ActivationRequestOptions, errorHandler: (param0: (Error))=> void): void;
    /**
     * Asks the system to dismiss an existing scene and remove it from the app switcher.   
     * @paramLabel _
     * @paramLabel options
     * @paramLabel errorHandler
     */
    requestSceneSessionDestruction(param1: UIKit.UISceneSession, options: UIKit.UISceneDestructionRequestOptions, errorHandler: (param0: (Error))=> void): void;
    /**
     * Asks the system to update any system UI associated with the specified scene. 
     * @paramLabel _
     */
    requestSceneSessionRefresh(param1: UIKit.UISceneSession): void;
    constructor();
    /**
     * A notification that posts when the app enters the background.
     */
    static didEnterBackgroundNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts shortly before an app leaves the background state on its way to becoming the active app.
     */
    static willEnterForegroundNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts immediately after the app finishes launching.
     */
    static didFinishLaunchingNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the app becomes active. 
     */
    static didBecomeActiveNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the app is no longer active and loses focus.
     */
    static willResignActiveNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the app receives a warning from the operating system about low memory availability.
     */
    static didReceiveMemoryWarningNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the app is about to terminate.
     */
    static willTerminateNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when there’s a significant change in time.
     */
    static significantTimeChangeNotification: Foundation.NSNotification.Name
    /**
     * Posted when the app is about to change the orientation of its interface.
     */
    static willChangeStatusBarOrientationNotification: Foundation.NSNotification.Name
    /**
     * Posted when the orientation of the app’s user interface changes.
     */
    static didChangeStatusBarOrientationNotification: Foundation.NSNotification.Name
    /**
     * A key whose value is an 
 object that encapsulates a 
 value indicating the current orientation (see 
).  This key is used with 
 and 
 notifications.
     */
    static statusBarOrientationUserInfoKey: Swift.String
    /**
     * Posted when the app is about to change the frame of the status bar.
     */
    static willChangeStatusBarFrameNotification: Foundation.NSNotification.Name
    /**
     * Posted when the frame of the status bar changes.
     */
    static didChangeStatusBarFrameNotification: Foundation.NSNotification.Name
    /**
     * A key whose value is an 
 object that encapsulates a 
 structure expressing the location and size of the new status bar frame. This key is used with 
 and 
 notifications.
     */
    static statusBarFrameUserInfoKey: Swift.String
    /**
     * A notification that posts when the app’s status for downloading content in the background changes.
     */
    static backgroundRefreshStatusDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts shortly before protected files are locked down and become inaccessible.
     */
    static protectedDataWillBecomeUnavailableNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the protected files become available for your code to access.
     */
    static protectedDataDidBecomeAvailableNotification: Foundation.NSNotification.Name
    /**
     * The URL string you use to deep link to your app’s custom settings in the Settings app.
     */
    static openSettingsURLString: Swift.String
    /**
     * A notification that posts when the user presses the Home and Lock buttons to take a screenshot. 
     */
    static userDidTakeScreenshotNotification: Foundation.NSNotification.Name
    /**
     * An exception that’s thrown if a view controller or the app returns an invalid set of supported interface orientations. 
     */
    static invalidInterfaceOrientationException: Foundation.NSExceptionName
    /**
     * The smallest fetch interval supported by the system.
     */
    static backgroundFetchIntervalMinimum: Swift.Double
    /**
     * A fetch interval large enough to prevent fetch operations from occurring.
     */
    static backgroundFetchIntervalNever: Swift.Double
    /**
     * A reference to the storyboard that contains the view controller.
     */
    static stateRestorationViewControllerStoryboardKey: Swift.String
    /**
     * The version of your app responsible for creating the restoration archive.
     */
    static stateRestorationBundleVersionKey: Swift.String
    /**
     * The user interface idiom that was in effect when your app created the restoration archive.
     */
    static stateRestorationUserInterfaceIdiomKey: Swift.String
    /**
     * The time your app created the restoration archive.
     */
    static stateRestorationTimestampKey: Swift.String
    /**
     * The version of the system on which your app created the restoration archive.
     */
    static stateRestorationSystemVersionKey: Swift.String
    /**
     * Register to receive remote notifications of the specified types via Apple Push Notification service.
     */
    registerForRemoteNotifications(): void;
    /**
     * Unregisters for all remote notifications received through Apple Push Notification service.
     */
    unregisterForRemoteNotifications(): void;
    /**
     * A Boolean value that indicates whether the app is currently registered for remote notifications.
     */
    isRegisteredForRemoteNotifications: Swift.Bool
    /**
     * Register to receive remote notifications of the specified types via Apple Push Notification service.
     * @paramLabel matching
     */
    registerForRemoteNotifications(matching: UIKit.UIRemoteNotificationType): void;
    /**
     * Returns the types of notifications the app accepts. 
     */
    enabledRemoteNotificationTypes(): UIKit.UIRemoteNotificationType;
    /**
     * Presents a local notification immediately.
     * @paramLabel _
     */
    presentLocalNotificationNow(param1: UIKit.UILocalNotification): void;
    /**
     * Schedules a local notification for delivery at its encapsulated date and time.
     * @paramLabel _
     */
    scheduleLocalNotification(param1: UIKit.UILocalNotification): void;
    /**
     * Cancels the delivery of the specified scheduled local notification.
     * @paramLabel _
     */
    cancelLocalNotification(param1: UIKit.UILocalNotification): void;
    /**
     * Cancels the delivery of all scheduled local notifications.
     */
    cancelAllLocalNotifications(): void;
    /**
     * All currently scheduled local notifications.
     */
    scheduledLocalNotifications: UIKit.UILocalNotification[]
    /**
     * Registers your preferred options for notifying the user. 
     * @paramLabel _
     */
    registerUserNotificationSettings(param1: UIKit.UIUserNotificationSettings): void;
    /**
     * Returns the user notification settings for the app. 
     */
    currentUserNotificationSettings: UIKit.UIUserNotificationSettings
    /**
     * Tells the app to begin receiving remote-control events.
     */
    beginReceivingRemoteControlEvents(): void;
    /**
     * Tells the app to stop receiving remote-control events.
     */
    endReceivingRemoteControlEvents(): void;
    /**
     * Sets the icon of a Newsstand app to an image depicting the current issue of a publication.
     * @paramLabel _
     */
    setNewsstandIconImage(param1: UIKit.UIImage): void;
    /**
     * The Home screen dynamic quick actions for your app; available on devices that support 3D Touch.
     */
    shortcutItems: UIKit.UIApplicationShortcutItem[]
    /**
     * A Boolean value that indicates whether the app is allowed to change its icon.
     */
    supportsAlternateIcons: Swift.Bool
    /**
     * Changes the icon the system displays for the app.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    setAlternateIconName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Changes the icon the system displays for the app.
     * @paramLabel _
     */
    setAlternateIconName(param1: Swift.String): void;
    /**
     * The name of the icon the system displays for the app.
     */
    alternateIconName: Swift.String
    /**
     * Tells the app that your code is restoring state asynchronously.
     */
    extendStateRestoration(): void;
    /**
     * Tells the app that your code has finished any asynchronous state restoration.
     */
    completeStateRestoration(): void;
    /**
     * Prevents the app from using the recent snapshot image during the next launch cycle.
     */
    ignoreSnapshotOnNextApplicationLaunch(): void;
    /**
     * Registers a custom object for use with the state restoration system. 
     * @paramLabel forStateRestoration
     * @paramLabel restorationIdentifier
     */
    static registerObject(forStateRestoration: UIKit.UIStateRestoring, restorationIdentifier: Swift.String): void;
    /**
     * Sets the app's status bar to the specified orientation, optionally animating the transition.
     * @paramLabel _
     * @paramLabel animated
     */
    setStatusBarOrientation(param1: UIKit.UIInterfaceOrientation, animated: Swift.Bool): void;
    /**
     * Sets the style of the status bar, optionally animating the transition to the new style.
     * @paramLabel _
     * @paramLabel animated
     */
    setStatusBarStyle(param1: UIKit.UIStatusBarStyle, animated: Swift.Bool): void;
    /**
     * Hides or shows the status bar, optionally animating the transition.
     * @paramLabel _
     * @paramLabel with
     */
    setStatusBarHidden(param1: Swift.Bool, _with: UIKit.UIStatusBarAnimation): void;
    /**
     * Configures a periodic handler for VoIP apps in older versions of iOS. 
     * @paramLabel _
     * @paramLabel handler
     */
    setKeepAliveTimeout(param1: Swift.Double, handler: (param0: void)=> void): Swift.Bool;
    /**
     * Removes a previously installed periodic handler block. 
     */
    clearKeepAliveTimeout(): void;
    /**
     * The URL string you use to deep link to your app’s notification settings in the Settings app.
     */
    static openNotificationSettingsURLString: Swift.String
}