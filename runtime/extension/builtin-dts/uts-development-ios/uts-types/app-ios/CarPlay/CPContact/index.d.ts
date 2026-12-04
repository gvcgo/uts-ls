import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A data object that contains information about a contact.
 */
export class CPContact extends ObjectiveC.NSObject{
    /**
     * Creates a contact with a name and an image.
     * @paramLabel name
     * @paramLabel image
     */
    constructor(name: Swift.String, image: UIKit.UIImage);
    /**
     * The contact’s name.
     */
    name: Swift.String
    /**
     * The contact’s image.
     */
    image: UIKit.UIImage
    /**
     * The actions that the template displays for this contact.
     */
    actions: CarPlay.CPButton[]
    /**
     * A subtitle that the template displays in addition to the contact’s name.
     */
    subtitle: Swift.String
    /**
     * Additional text that the template displays.
     */
    informativeText: Swift.String
    /**
     * Creates a contact with a name and an image.
     */
    constructor();
}