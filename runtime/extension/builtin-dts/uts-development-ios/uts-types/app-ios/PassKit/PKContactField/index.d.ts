import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * The fields that describe a contact.
 */
export class PKContactField{
    /**
     * Create a contact field given the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A constant that indicates a contact's postal address.
     */
    static postalAddress: PassKit.PKContactField
    /**
     * A constant that indicates a contact's email address.
     */
    static emailAddress: PassKit.PKContactField
    /**
     * A constant that indicates a contact's telephone number.
     */
    static phoneNumber: PassKit.PKContactField
    /**
     * A constant that indicates a contact's name.
     */
    static name: PassKit.PKContactField
    /**
     * A constant that indicates a contact's phonetic name.
     */
    static phoneticName: PassKit.PKContactField
}