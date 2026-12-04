import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A custom action to perform on an accessible object.
 */
export class UIAccessibilityCustomAction extends ObjectiveC.NSObject{
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel name
     * @paramLabel target
     * @paramLabel selector
     */
    constructor(name: Swift.String, target: any, selector: ObjectiveC.Selector);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel attributedName
     * @paramLabel target
     * @paramLabel selector
     */
    constructor(attributedName: Foundation.NSAttributedString, target: any, selector: ObjectiveC.Selector);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel name
     * @paramLabel image
     * @paramLabel target
     * @paramLabel selector
     */
    constructor(name: Swift.String, image: UIKit.UIImage, target: any, selector: ObjectiveC.Selector);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel attributedName
     * @paramLabel image
     * @paramLabel target
     * @paramLabel selector
     */
    constructor(attributedName: Foundation.NSAttributedString, image: UIKit.UIImage, target: any, selector: ObjectiveC.Selector);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel name
     * @paramLabel actionHandler
     */
    constructor(name: Swift.String, actionHandler: (param0: (UIKit.UIAccessibilityCustomAction))=> Swift.Bool);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel attributedName
     * @paramLabel actionHandler
     */
    constructor(attributedName: Foundation.NSAttributedString, actionHandler: (param0: (UIKit.UIAccessibilityCustomAction))=> Swift.Bool);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel name
     * @paramLabel image
     * @paramLabel actionHandler
     */
    constructor(name: Swift.String, image: UIKit.UIImage, actionHandler: (param0: (UIKit.UIAccessibilityCustomAction))=> Swift.Bool);
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     * @paramLabel attributedName
     * @paramLabel image
     * @paramLabel actionHandler
     */
    constructor(attributedName: Foundation.NSAttributedString, image: UIKit.UIImage, actionHandler: (param0: (UIKit.UIAccessibilityCustomAction))=> Swift.Bool);
    /**
     * The localized name of the action.
     */
    name: Swift.String
    /**
     * An image that represents the action in assistive apps.
     */
    image: UIKit.UIImage
    /**
     * The localized name of the action as an attributed string.
     */
    attributedName: Foundation.NSAttributedString
    /**
     * The object that performs the action.
     */
    target: AnyObject
    /**
     * The method that performs the action. 
     */
    selector: ObjectiveC.Selector
    /**
     * A handler to perform for the action.
     */
    actionHandler: (param0: (UIKit.UIAccessibilityCustomAction))=> Swift.Bool
    /**
     * Creates a custom action object with the specified attributed name, image, target, and selector.  
     */
    constructor();
}