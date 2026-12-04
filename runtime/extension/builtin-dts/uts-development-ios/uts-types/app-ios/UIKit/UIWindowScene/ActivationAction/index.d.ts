import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

export namespace UIWindowScene{
    /**
     * A menu element that requests a window scene.
     */
    export class ActivationAction extends UIKit.UIAction{
        /**
         * The action’s title.
         */
        title: Swift.String
        /**
         * Creates an activation action using the specified parameters.
         * @paramLabel coder
         */
        constructor(coder: Foundation.NSCoder);
        /**
         * Creates an activation action using the specified parameters.
         * @paramLabel title
         * @paramLabel subtitle
         * @paramLabel image
         * @paramLabel identifier
         * @paramLabel discoverabilityTitle
         * @paramLabel attributes
         * @paramLabel alternate
         * @paramLabel _
         */
        constructor(title: Swift.String, subtitle: Swift.String, image: UIKit.UIImage, identifier: UIKit.UIAction.Identifier, discoverabilityTitle: Swift.String, attributes: UIKit.UIMenuElement.Attributes, alternate: UIKit.UIAction, param8: (param0: (UIKit.UIWindowScene.ActivationAction))=> UIKit.UIWindowScene.ActivationConfiguration);
    }
}