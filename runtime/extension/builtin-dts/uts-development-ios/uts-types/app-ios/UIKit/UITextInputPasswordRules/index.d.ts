import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A class that represents password rules for a text input field.
 */
export class UITextInputPasswordRules extends ObjectiveC.NSObject{
    /**
     * A string representing a set of password rules.
     */
    passwordRulesDescriptor: Swift.String
    /**
     * Initializes a password rules object with a descriptor.
     * @paramLabel descriptor
     */
    constructor(descriptor: Swift.String);
}