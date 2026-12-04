import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Billing or shipping address fields.
 */
export class PKAddressField{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The buyer’s full street address, including name, street, city, state or province, postal code, and country or region.
     */
    static postalAddress: PassKit.PKAddressField
    /**
     * The buyer’s telephone number.
     */
    static phone: PassKit.PKAddressField
    /**
     * The buyer’s email address.
     */
    static email: PassKit.PKAddressField
    /**
     * The buyer’s first and last name.
     */
    static name: PassKit.PKAddressField
    /**
     * All fields.
     */
    static all: PassKit.PKAddressField
}