import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The core methods you use to respond to life-cycle events occurring within a scene.
 */
export interface UISceneDelegate<UISceneDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel willConnectTo
     * @paramLabel options
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, willConnectTo: UIKit.UISceneSession, options: UIKit.UIScene.ConnectionOptions): void;
    /**
     * Tells the delegate that UIKit removed a scene from your app. 
     * @paramLabel _
     */
    sceneDidDisconnect<UISceneDelegate>(param1: UIKit.UIScene): void;
    /**
     * Tells the delegate that the scene became active and is now responding to user events. 
     * @paramLabel _
     */
    sceneDidBecomeActive<UISceneDelegate>(param1: UIKit.UIScene): void;
    /**
     * Tells the delegate that the scene is about to resign the active state and stop responding to user events.
     * @paramLabel _
     */
    sceneWillResignActive<UISceneDelegate>(param1: UIKit.UIScene): void;
    /**
     * Tells the delegate that the scene is about to begin running in the foreground and become visible to the user.
     * @paramLabel _
     */
    sceneWillEnterForeground<UISceneDelegate>(param1: UIKit.UIScene): void;
    /**
     * Tells the delegate that the scene is running in the background and is no longer onscreen.  
     * @paramLabel _
     */
    sceneDidEnterBackground<UISceneDelegate>(param1: UIKit.UIScene): void;
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel openURLContexts
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, openURLContexts: Swift.Set<UIKit.UIOpenURLContext>): void;
    /**
     * Returns a user activity object encapsulating the current state of the specified scene.
     * @paramLabel for
     */
    stateRestorationActivity<UISceneDelegate>(_for: UIKit.UIScene): Foundation.NSUserActivity;
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel restoreInteractionStateWith
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, restoreInteractionStateWith: Foundation.NSUserActivity): void;
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel willContinueUserActivityWithType
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, willContinueUserActivityWithType: Swift.String): void;
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel continue
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, _continue: Foundation.NSUserActivity): void;
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel didFailToContinueUserActivityWithType
     * @paramLabel error
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, didFailToContinueUserActivityWithType: Swift.String, error: Error): void;
    /**
     * Tells the delegate that the specified activity object was updated.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    scene<UISceneDelegate>(param1: UIKit.UIScene, didUpdate: Foundation.NSUserActivity): void;
}