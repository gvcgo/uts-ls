import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A menu element that performs its action in a selector.
 */
export class UICommand extends UIKit.UIMenuElement{
    /**
     * The command’s title.
     */
    title: Swift.String
    /**
     * The command’s image.
     */
    image: UIKit.UIImage
    /**
     * An elaborated title that explains the purpose of the command.
     */
    discoverabilityTitle: Swift.String
    /**
     * The selector identifying the action method called after the user selects the command.
     */
    action: ObjectiveC.Selector
    /**
     * An object that contains data to associate with the command.
     */
    propertyList: any
    /**
     * The attributes indicating the style of the command.
     */
    attributes: UIKit.UIMenuElement.Attributes
    /**
     * The state of the command.
     */
    state: UIKit.UIMenuElement.State
    /**
     * An array of alternative actions to take for the command.
     */
    alternates: UIKit.UICommandAlternate[]
    /**
     * Creates a command from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a command from data in an unarchiver.
     * @paramLabel title
     * @paramLabel image
     * @paramLabel action
     * @paramLabel propertyList
     * @paramLabel alternates
     * @paramLabel discoverabilityTitle
     * @paramLabel attributes
     * @paramLabel state
     */
    constructor(title: Swift.String, image: UIKit.UIImage, action: ObjectiveC.Selector, propertyList: any, alternates: UIKit.UICommandAlternate[], discoverabilityTitle: Swift.String, attributes: UIKit.UIMenuElement.Attributes, state: UIKit.UIMenuElement.State);
    /**
     * Creates a command from data in an unarchiver.
     * @paramLabel title
     * @paramLabel subtitle
     * @paramLabel image
     * @paramLabel action
     * @paramLabel propertyList
     * @paramLabel alternates
     * @paramLabel discoverabilityTitle
     * @paramLabel attributes
     * @paramLabel state
     */
    constructor(title: Swift.String, subtitle: Swift.String, image: UIKit.UIImage, action: ObjectiveC.Selector, propertyList: any, alternates: UIKit.UICommandAlternate[], discoverabilityTitle: Swift.String, attributes: UIKit.UIMenuElement.Attributes, state: UIKit.UIMenuElement.State);
}