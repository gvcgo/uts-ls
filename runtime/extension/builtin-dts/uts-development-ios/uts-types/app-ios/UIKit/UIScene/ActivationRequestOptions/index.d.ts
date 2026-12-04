import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

export namespace UIScene{
    /**
     * An object that contains information you want the system to use when activating the session associated with a scene.
     */
    export class ActivationRequestOptions extends ObjectiveC.NSObject{
        /**
         * The scene object that requested the activation of a different scene.
         */
        requestingScene: UIKit.UIScene
        constructor();
    }
}