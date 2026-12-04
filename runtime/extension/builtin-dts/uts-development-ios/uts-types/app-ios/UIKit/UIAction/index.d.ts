export * from "./Identifier"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A menu element that performs its action in a closure.
 */
export class UIAction extends UIKit.UIMenuElement{
    /**
     * The action’s title.
     */
    title: Swift.String
    /**
     * The action’s image.
     */
    image: UIKit.UIImage
    /**
     * An elaborated title that explains the purpose of the action.
     */
    discoverabilityTitle: Swift.String
    /**
     * The unique identifier for the action.
     */
    identifier: UIKit.UIAction.Identifier
    /**
     * The attributes indicating the style of the action.
     */
    attributes: UIKit.UIMenuElement.Attributes
    /**
     * The state of the action.
     */
    state: UIKit.UIMenuElement.State
    /**
     * The object responsible for the action handler.
     */
    sender: any
    /**
     * Creates an action with the specified title, image, identifier, discoverability title, attributes, state, and handler.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates an action for capturing text using the device’s camera.
     * @paramLabel responder
     * @paramLabel identifier
     */
    static captureTextFromCamera(responder: UIKit.UIResponder, identifier: UIKit.UIAction.Identifier): UIAction;
    /**
     * Creates an action with the specified title, image, identifier, discoverability title, attributes, state, and handler.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel identifier
     * @paramLabel discoverabilityTitle
     * @paramLabel attributes
     * @paramLabel state
     * @paramLabel handler
     */
    constructor(title: Swift.String, image: UIKit.UIImage, identifier: UIKit.UIAction.Identifier, discoverabilityTitle: Swift.String, attributes: UIKit.UIMenuElement.Attributes, state: UIKit.UIMenuElement.State, handler: (param0: (UIKit.UIAction))=> void);
    /**
     * Creates an action with the specified title, image, identifier, discoverability title, attributes, state, and handler.
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel image
     * @paramLabel identifier
     * @paramLabel discoverabilityTitle
     * @paramLabel attributes
     * @paramLabel state
     * @paramLabel handler
     */
    constructor(title: Swift.String, subtitle: Swift.String, image: UIKit.UIImage, identifier: UIKit.UIAction.Identifier, discoverabilityTitle: Swift.String, attributes: UIKit.UIMenuElement.Attributes, state: UIKit.UIMenuElement.State, handler: (param0: (UIKit.UIAction))=> void);
}