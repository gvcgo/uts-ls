import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A button that activates Siri and initiates the compose message flow.
 */
export class CPContactMessageButton extends CarPlay.CPButton{
    /**
     * Creates a contact message button with the provided contact information.
     * @paramLabel phoneOrEmail
     */
    constructor(phoneOrEmail: Swift.String);
    /**
     * The contact’s phone number or email address.
     */
    phoneOrEmail: Swift.String
    /**
     * Creates a contact message button with the provided contact information.
     * @paramLabel image
     * @paramLabel handler
     */
    constructor(image: UIKit.UIImage, handler: (param0: (CarPlay.CPButton))=> void);
}