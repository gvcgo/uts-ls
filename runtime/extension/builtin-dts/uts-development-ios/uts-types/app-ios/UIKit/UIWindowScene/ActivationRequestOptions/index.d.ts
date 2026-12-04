import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

export namespace UIWindowScene{
    /**
     * An object that contains information you want the system to use when activating a new window scene.
     */
    export class ActivationRequestOptions extends UIKit.UIScene.ActivationRequestOptions{
        /**
         * The presentation style of the window scene.
         */
        preferredPresentationStyle: UIKit.UIWindowScene.PresentationStyle
        constructor();
    }
}