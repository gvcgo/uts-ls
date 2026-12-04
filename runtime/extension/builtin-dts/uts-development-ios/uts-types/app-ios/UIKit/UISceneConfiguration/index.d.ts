import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Information about the objects and storyboard for UKit to use when creating a particular scene.
 */
export class UISceneConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a scene-configuration object with the specified role and app-specific name.
     * @paramLabel name
     * @paramLabel sessionRole
     */
    constructor(name: Swift.String, sessionRole: UIKit.UISceneSession.Role);
    /**
     * The app-specific name assigned to the scene configuration.
     */
    name: Swift.String
    /**
     * The role assigned to the scene configuration.
     */
    role: UIKit.UISceneSession.Role
    /**
     * The class of the scene object that you want UIKit to create.
     */
    sceneClass: Swift.AnyObject.Type
    /**
     * The class of the custom delegate object that you want UIKit to create.
     */
    delegateClass: Swift.AnyObject.Type
    /**
     * The storyboard object that contains your scene’s initial view controller.
     */
    storyboard: UIKit.UIStoryboard
    /**
     * Creates a scene-configuration object with the specified role and app-specific name.
     */
    constructor();
}