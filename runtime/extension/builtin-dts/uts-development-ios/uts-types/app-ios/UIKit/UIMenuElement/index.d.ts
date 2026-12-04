export * from "./Attributes"
export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object representing a menu, action, or command.
 */
export class UIMenuElement extends ObjectiveC.NSObject{
    /**
     * The title of the menu element.
     */
    title: Swift.String
    /**
     * The subtitle to display alongside the menu element’s title.
     */
    subtitle: Swift.String
    /**
     * The image to display alongside the menu element’s title.
     */
    image: UIKit.UIImage
    /**
     * Creates a menu element from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}