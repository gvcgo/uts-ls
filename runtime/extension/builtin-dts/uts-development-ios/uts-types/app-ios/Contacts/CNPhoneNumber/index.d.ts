import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Contacts from 'Contacts';

/**
 * An immutable object representing a phone number for a contact.
 */
export class CNPhoneNumber extends ObjectiveC.NSObject{
    /**
     * Returns a new phone number object initialized with the specified phone number string.
     * @paramLabel stringValue
     */
    constructor(stringValue: Swift.String);
    /**
     * Returns a new phone number object initialized with the specified phone number string.
     */
    constructor();
    static new(): Self;
    /**
     * The string value of the phone number.
     */
    stringValue: Swift.String
}