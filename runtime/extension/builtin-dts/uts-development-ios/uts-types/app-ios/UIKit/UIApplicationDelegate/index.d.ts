import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods to manage shared behaviors for your app.
 */
export interface UIApplicationDelegate<UIApplicationDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the app has finished launching. 
     * @paramLabel _
     */
    applicationDidFinishLaunching<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel willFinishLaunchingWithOptions
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, willFinishLaunchingWithOptions: ): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didFinishLaunchingWithOptions
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didFinishLaunchingWithOptions: ): Swift.Bool;
    /**
     * Tells the delegate that the app has become active.
     * @paramLabel _
     */
    applicationDidBecomeActive<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate that the app is about to become inactive.
     * @paramLabel _
     */
    applicationWillResignActive<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleOpen
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleOpen: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel open
     * @paramLabel sourceApplication
     * @paramLabel annotation
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, open: Foundation.URL, sourceApplication: Swift.String, annotation: any): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel open
     * @paramLabel options
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, open: Foundation.URL, options: ): Swift.Bool;
    /**
     * Tells the delegate when the app receives a memory warning from the system.
     * @paramLabel _
     */
    applicationDidReceiveMemoryWarning<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate when the app is about to terminate.
     * @paramLabel _
     */
    applicationWillTerminate<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate when there is a significant change in the time.
     * @paramLabel _
     */
    applicationSignificantTimeChange<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel willChangeStatusBarOrientation
     * @paramLabel duration
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, willChangeStatusBarOrientation: UIKit.UIInterfaceOrientation, duration: Swift.Double): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didChangeStatusBarOrientation
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didChangeStatusBarOrientation: UIKit.UIInterfaceOrientation): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel willChangeStatusBarFrame
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, willChangeStatusBarFrame: CoreFoundation.CGRect): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didChangeStatusBarFrame
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didChangeStatusBarFrame: CoreFoundation.CGRect): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didRegister
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didRegister: UIKit.UIUserNotificationSettings): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didRegisterForRemoteNotificationsWithDeviceToken
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didRegisterForRemoteNotificationsWithDeviceToken: Foundation.Data): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didFailToRegisterForRemoteNotificationsWithError
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didFailToRegisterForRemoteNotificationsWithError: Error): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didReceiveRemoteNotification
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didReceiveRemoteNotification: ): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didReceive
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didReceive: UIKit.UILocalNotification): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleActionWithIdentifier
     * @paramLabel for
     * @paramLabel completionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleActionWithIdentifier: Swift.String, _for: UIKit.UILocalNotification, completionHandler: (param0: void)=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleActionWithIdentifier
     * @paramLabel forRemoteNotification
     * @paramLabel withResponseInfo
     * @paramLabel completionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleActionWithIdentifier: Swift.String, forRemoteNotification: , withResponseInfo: , completionHandler: (param0: void)=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleActionWithIdentifier
     * @paramLabel forRemoteNotification
     * @paramLabel completionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleActionWithIdentifier: Swift.String, forRemoteNotification: , completionHandler: (param0: void)=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleActionWithIdentifier
     * @paramLabel for
     * @paramLabel withResponseInfo
     * @paramLabel completionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleActionWithIdentifier: Swift.String, _for: UIKit.UILocalNotification, withResponseInfo: , completionHandler: (param0: void)=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didReceiveRemoteNotification
     * @paramLabel fetchCompletionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didReceiveRemoteNotification: , fetchCompletionHandler: (param0: (UIKit.UIBackgroundFetchResult))=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didReceiveRemoteNotification
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didReceiveRemoteNotification: ): UIKit.UIBackgroundFetchResult;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel performFetchWithCompletionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, performFetchWithCompletionHandler: (param0: (UIKit.UIBackgroundFetchResult))=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel performActionFor
     * @paramLabel completionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, performActionFor: UIKit.UIApplicationShortcutItem, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel performActionFor
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, performActionFor: UIKit.UIApplicationShortcutItem): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleEventsForBackgroundURLSession
     * @paramLabel completionHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleEventsForBackgroundURLSession: Swift.String, completionHandler: (param0: void)=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleEventsForBackgroundURLSession
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleEventsForBackgroundURLSession: Swift.String): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleWatchKitExtensionRequest
     * @paramLabel reply
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleWatchKitExtensionRequest: , reply: (param0: ())=> void): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel handleWatchKitExtensionRequest
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, handleWatchKitExtensionRequest: ): ;
    /**
     * Tells the delegate when your app should ask the user for access to his or her HealthKit data.
     * @paramLabel _
     */
    applicationShouldRequestHealthAuthorization<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate that the app is now in the background.
     * @paramLabel _
     */
    applicationDidEnterBackground<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate that the app is about to enter the foreground.
     * @paramLabel _
     */
    applicationWillEnterForeground<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate that the protected files are about to become unavailable.
     * @paramLabel _
     */
    applicationProtectedDataWillBecomeUnavailable<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * Tells the delegate that protected files are available now.
     * @paramLabel _
     */
    applicationProtectedDataDidBecomeAvailable<UIApplicationDelegate>(param1: UIKit.UIApplication): void;
    /**
     * The window to use when presenting a storyboard.
     */
    window: UIKit.UIWindow
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel supportedInterfaceOrientationsFor
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, supportedInterfaceOrientationsFor: UIKit.UIWindow): UIKit.UIInterfaceOrientationMask;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel shouldAllowExtensionPointIdentifier
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, shouldAllowExtensionPointIdentifier: UIKit.UIApplication.ExtensionPointIdentifier): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel viewControllerWithRestorationIdentifierPath
     * @paramLabel coder
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, viewControllerWithRestorationIdentifierPath: Swift.String[], coder: Foundation.NSCoder): UIKit.UIViewController;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel shouldSaveSecureApplicationState
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, shouldSaveSecureApplicationState: Foundation.NSCoder): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel shouldRestoreSecureApplicationState
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, shouldRestoreSecureApplicationState: Foundation.NSCoder): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel willEncodeRestorableStateWith
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, willEncodeRestorableStateWith: Foundation.NSCoder): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didDecodeRestorableStateWith
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didDecodeRestorableStateWith: Foundation.NSCoder): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel shouldSaveApplicationState
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, shouldSaveApplicationState: Foundation.NSCoder): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel shouldRestoreApplicationState
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, shouldRestoreApplicationState: Foundation.NSCoder): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel willContinueUserActivityWithType
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, willContinueUserActivityWithType: Swift.String): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel continue
     * @paramLabel restorationHandler
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, _continue: Foundation.NSUserActivity, restorationHandler: (param0: (UIKit.UIUserActivityRestoring[]))=> void): Swift.Bool;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didFailToContinueUserActivityWithType
     * @paramLabel error
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didFailToContinueUserActivityWithType: Swift.String, error: Error): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didUpdate: Foundation.NSUserActivity): void;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel configurationForConnecting
     * @paramLabel options
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, configurationForConnecting: UIKit.UISceneSession, options: UIKit.UIScene.ConnectionOptions): UIKit.UISceneConfiguration;
    /**
     * Asks the delegate for the interface orientations to use for the view controllers in the specified window.
     * @paramLabel _
     * @paramLabel didDiscardSceneSessions
     */
    application<UIApplicationDelegate>(param1: UIKit.UIApplication, didDiscardSceneSessions: Swift.Set<UIKit.UISceneSession>): void;
    /**
     * Returns a Boolean value that tells the system whether to remap menu shortcuts to support localized keyboards.
     * @paramLabel _
     */
    applicationShouldAutomaticallyLocalizeKeyCommands<UIApplicationDelegate>(param1: UIKit.UIApplication): Swift.Bool;
    /**
     * Provides the top-level entry point for the app.
     */
}

export namespace UIApplicationDelegate{
    export function main<UIApplicationDelegate>(): void;
}