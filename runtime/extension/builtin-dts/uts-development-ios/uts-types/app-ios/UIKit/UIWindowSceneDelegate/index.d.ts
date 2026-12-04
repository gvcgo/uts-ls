import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Additional methods that you use to manage app-specific tasks occurring in a scene.
 */
export interface UIWindowSceneDelegate<UIWindowSceneDelegate> extends UISceneDelegate, NSObjectProtocol{
    /**
     * The main window associated with the scene.
     */
    window: UIKit.UIWindow
    /**
     * Tells the delegate that the window scene now has access to shared information in CloudKit.
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel interfaceOrientation
     * @paramLabel traitCollection
     */
    windowScene<UIWindowSceneDelegate>(param1: UIKit.UIWindowScene, didUpdate: UIKit.UICoordinateSpace, interfaceOrientation: UIKit.UIInterfaceOrientation, traitCollection: UIKit.UITraitCollection): void;
    /**
     * Tells the delegate that the window scene now has access to shared information in CloudKit.
     * @paramLabel _
     * @paramLabel performActionFor
     * @paramLabel completionHandler
     */
    windowScene<UIWindowSceneDelegate>(param1: UIKit.UIWindowScene, performActionFor: UIKit.UIApplicationShortcutItem, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Tells the delegate that the window scene now has access to shared information in CloudKit.
     * @paramLabel _
     * @paramLabel performActionFor
     */
    windowScene<UIWindowSceneDelegate>(param1: UIKit.UIWindowScene, performActionFor: UIKit.UIApplicationShortcutItem): Swift.Bool;
}