import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

export namespace UIWindowScene{
    /**
     * An object that provides configuration options for a window scene request.
     */
    export class ActivationConfiguration extends ObjectiveC.NSObject{
        /**
         * The user activity used to request a scene.
         */
        userActivity: Foundation.NSUserActivity
        /**
         * Options for customizing the scene request.
         */
        options: UIKit.UIWindowScene.ActivationRequestOptions
        /**
         * An optional targeted preview that the system uses to animate the transition to the new scene.
         */
        preview: UIKit.UITargetedPreview
        /**
         * Creates an activation configuration.
         * @paramLabel userActivity
         * @paramLabel options
         * @paramLabel preview
         */
        constructor(userActivity: Foundation.NSUserActivity, options: UIKit.UIWindowScene.ActivationRequestOptions, preview: UIKit.UITargetedPreview);
    }
}