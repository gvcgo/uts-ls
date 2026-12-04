export * from "./Role"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that contains information about one of your app’s scenes.
 */
export class UISceneSession extends ObjectiveC.NSObject{
    /**
     * The scene associated with the current session.
     */
    scene: UIKit.UIScene
    /**
     * The role played by the scene’s content.
     */
    role: UIKit.UISceneSession.Role
    /**
     * The configuration data for creating the scene.
     */
    configuration: UIKit.UISceneConfiguration
    /**
     * A unique identifier that persists for the lifetime of the session.
     */
    persistentIdentifier: Swift.String
    /**
     * An activity object you can use to restore the previous contents of your scene’s interface.
     */
    stateRestorationActivity: Foundation.NSUserActivity
    /**
     * Custom attributes that you can associate with the scene.
     */
    userInfo: 
}