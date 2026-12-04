import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that contains information to use when removing a window scene from your app.
 */
export class UIWindowSceneDestructionRequestOptions extends UIKit.UISceneDestructionRequestOptions{
    /**
     * The animations to use when dismissing the scene's windows.
     */
    windowDismissalAnimation: UIKit.UIWindowScene.DismissalAnimation
    constructor();
}